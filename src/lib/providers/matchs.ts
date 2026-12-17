import { casablancaDateKey, isoAtCasablancaClock } from "@/lib/format";
import { asRecord, extractList, pickString } from "@/lib/providers/remote";

export type MatchStatus = "À venir" | "En direct" | "Terminé" | "Reporté";
export type DataSource = "api" | "fallback";

export type Match = {
  id: string;
  competition: string;
  home: string;
  away: string;
  kickoff: string;
  status: MatchStatus;
};

export type MatchFeed = {
  matches: Match[];
  source: DataSource;
};

const LIVE = new Set(["1H", "2H", "HT", "ET", "BT", "P", "LIVE", "INT", "SUSP"]);
const FINISHED = new Set(["FT", "AET", "PEN", "AWD", "WO"]);
const POSTPONED = new Set(["PST", "CANC", "ABD"]);

export function statusFromKickoff(kickoff: string, now = Date.now()): MatchStatus {
  const start = new Date(kickoff).getTime();
  if (Number.isNaN(start) || now < start) return "À venir";
  if (now < start + 2 * 60 * 60 * 1000) return "En direct";
  return "Terminé";
}

function statusFromCode(code: string, kickoff: string): MatchStatus {
  const short = code.trim().toUpperCase();
  if (LIVE.has(short)) return "En direct";
  if (FINISHED.has(short)) return "Terminé";
  if (POSTPONED.has(short)) return "Reporté";
  if (short === "NS" || short === "TBD" || short === "") return "À venir";
  return statusFromKickoff(kickoff);
}

function normalizePlace(value: string) {
  return value.trim().toLowerCase().replace(/[\s_.-]+/g, "");
}

const MAJOR_LEAGUES: Record<string, RegExp[]> = {
  england: [
    /^premier league$/,
    /^championship$/,
    /fa cup/,
    /league cup/,
    /efl cup/,
    /carabao/,
    /community shield/,
  ],
  scotland: [/premiership/, /scottish cup/],
  spain: [/^la ?liga$/, /^primera division$/, /copa del rey/, /supercopa/],
  italy: [/^serie a$/, /coppa italia/, /supercoppa/],
  germany: [/^bundesliga$/, /dfb[- ]pokal/],
  france: [/^ligue 1$/, /coupe de france/, /trophee des champions/],
  portugal: [/^primeira liga$/, /^liga portugal$/, /taca de portugal/],
  netherlands: [/^eredivisie$/, /knvb beker/],
  turkey: [/super lig/, /turkish cup/],
  belgium: [/jupiler/, /^pro league$/, /first division a/],
  morocco: [/botola/, /coupe du trone/],
  algeria: [/^ligue 1$/, /ligue professionnelle 1/],
  tunisia: [/^ligue 1$/, /ligue professionnelle 1/],
  egypt: [/^premier league$/, /egypt cup/],
  saudiarabia: [/^pro league$/, /king'?s cup/, /super cup/],
  qatar: [/stars league/],
  unitedarabemirates: [/pro league/, /arabian gulf/, /adnoc/],
};

function stripMarks(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function isYouthOrWomen(name: string) {
  return /women|woman|femenin|feminin|wsl|u-?\d{2}|youth|primavera|junior|amateur|reserve/.test(name);
}

function isMajorInternational(name: string) {
  return /uefa|europa league|conference league|caf champions|caf confederat|africa cup|african cup|afcon|\bchan\b|arab/.test(
    name,
  );
}

function isFollowedCompetition(country: string, leagueName: string) {
  const name = stripMarks(leagueName);
  if (isYouthOrWomen(name)) return false;
  if (isMajorInternational(name)) return true;
  const patterns = MAJOR_LEAGUES[normalizePlace(country)];
  return patterns?.some((pattern) => pattern.test(name)) ?? false;
}

function isToday(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return false;
  return casablancaDateKey(date) === casablancaDateKey();
}

export function parseMatches(payload: unknown): Match[] {
  return extractList(payload, ["matches", "matchs", "response", "data", "fixtures", "items"]).flatMap(
    (item, index) => {
      const record = asRecord(item);
      if (!record) return [];
      const teams = asRecord(record.teams);
      const fixture = asRecord(record.fixture);
      const league = asRecord(record.league);
      const home = pickString(record, ["home", "homeTeam", "equipeDomicile"]) ||
        pickString(teams ?? {}, ["home"]) ||
        pickString(asRecord(teams?.home) ?? {}, ["name"]);
      const away = pickString(record, ["away", "awayTeam", "equipeExterieur"]) ||
        pickString(teams ?? {}, ["away"]) ||
        pickString(asRecord(teams?.away) ?? {}, ["name"]);
      const leagueName = pickString(record, ["competition", "league", "championnat"]) ||
        pickString(league ?? {}, ["name"]);
      const country = pickString(league ?? {}, ["country"]);
      const competition = country && country !== "World" ? `${country} · ${leagueName}` : leagueName;
      const kickoff = pickString(record, ["kickoff", "date", "utcDate", "horaire"]) ||
        pickString(fixture ?? {}, ["date"]);
      if (!home || !away || !competition || !kickoff || Number.isNaN(new Date(kickoff).getTime())) {
        return [];
      }
      if (!isToday(kickoff) || !isFollowedCompetition(country, leagueName)) return [];
      const id = pickString(record, ["id"]) || pickString(fixture ?? {}, ["id"]) || `${competition}-${index}`;
      return [{
        id,
        competition,
        home,
        away,
        kickoff: new Date(kickoff).toISOString(),
        status: statusFromCode(
          pickString(asRecord(fixture?.status) ?? {}, ["short"]) ||
            pickString(record, ["status", "statut"]),
          kickoff,
        ),
      }];
    },
  );
}

function fixturesUrl() {
  const date = casablancaDateKey();
  const base = process.env.FOOTBALL_API_URL?.trim() || "https://v3.football.api-sports.io/fixtures";
  const url = new URL(base);
  if (!url.searchParams.has("date")) url.searchParams.set("date", date);
  if (!url.searchParams.has("timezone")) url.searchParams.set("timezone", "Africa/Casablanca");
  return url;
}

const LOCAL_FIXTURES = [
  { competition: "England · Premier League", home: "Arsenal", away: "Liverpool", hour: 17, minute: 30 },
  { competition: "Spain · La Liga", home: "Real Madrid", away: "FC Barcelone", hour: 21, minute: 0 },
  { competition: "Saudi-Arabia · Pro League", home: "Al Hilal", away: "Al Nassr", hour: 18, minute: 0 },
  { competition: "Morocco · Botola Pro", home: "Wydad AC", away: "Raja CA", hour: 20, minute: 0 },
] as const;

function fallbackMatches(): Match[] {
  return LOCAL_FIXTURES.map((fixture) => {
    const kickoff = isoAtCasablancaClock(fixture.hour, fixture.minute);
    return {
      id: `local-${fixture.home}-${fixture.away}`.toLowerCase().replace(/\s+/g, "-"),
      competition: fixture.competition,
      home: fixture.home,
      away: fixture.away,
      kickoff,
      status: statusFromKickoff(kickoff),
    };
  });
}

export async function getMatches(): Promise<MatchFeed> {
  const key = process.env.FOOTBALL_API_KEY?.trim();
  if (!key) return { matches: fallbackMatches(), source: "fallback" };

  try {
    const response = await fetch(fixturesUrl(), {
      headers: {
        Accept: "application/json",
        "x-apisports-key": key,
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return { matches: [], source: "fallback" };
    const payload = (await response.json()) as unknown;
    const record = asRecord(payload);
    const errors = record?.errors;
    if (Array.isArray(errors) ? errors.length > 0 : errors && typeof errors === "object" && Object.keys(errors).length > 0) {
      return { matches: [], source: "fallback" };
    }
    const listKeys = ["matches", "matchs", "response", "data", "fixtures", "items"];
    const hasList = Array.isArray(payload) || listKeys.some((item) => Array.isArray(record?.[item]));
    if (!hasList) return { matches: [], source: "fallback" };
    const matches = parseMatches(payload).sort((a, b) => a.kickoff.localeCompare(b.kickoff));
    return { matches, source: "api" };
  } catch {
    return { matches: [], source: "fallback" };
  }
}
