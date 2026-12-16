import { casablancaDateKey, isoAtCasablancaClock } from "@/lib/format";
import { asRecord, extractList, fetchProviderJson, pickString } from "@/lib/providers/remote";

export type MatchStatus = "À venir" | "En direct" | "Terminé";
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

const SAMPLE_FIXTURES = [
  { competition: "Botola Pro", home: "Wydad AC", away: "Raja CA", hour: 18, minute: 0 },
  { competition: "Botola Pro", home: "FAR Rabat", away: "Maghreb de Fès", hour: 16, minute: 0 },
  { competition: "Champions League", home: "Real Madrid", away: "Manchester City", hour: 21, minute: 0 },
  { competition: "La Liga", home: "FC Barcelone", away: "Atlético Madrid", hour: 19, minute: 15 },
  { competition: "Premier League", home: "Arsenal", away: "Liverpool", hour: 15, minute: 0 },
  { competition: "Match international", home: "Maroc", away: "Sénégal", hour: 20, minute: 0 },
] as const;

export function statusFromKickoff(kickoff: string, now = Date.now()): MatchStatus {
  const start = new Date(kickoff).getTime();
  if (Number.isNaN(start)) return "À venir";
  if (now < start) return "À venir";
  if (now < start + 2 * 60 * 60 * 1000) return "En direct";
  return "Terminé";
}

function fallbackMatches(): Match[] {
  return SAMPLE_FIXTURES.map((fixture) => {
    const kickoff = isoAtCasablancaClock(fixture.hour, fixture.minute);
    return {
      id: `${fixture.competition}-${fixture.home}-${fixture.away}`.toLowerCase().replace(/\s+/g, "-"),
      competition: fixture.competition,
      home: fixture.home,
      away: fixture.away,
      kickoff,
      status: statusFromKickoff(kickoff),
    };
  });
}

function isToday(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return false;
  return casablancaDateKey(date) === casablancaDateKey();
}

function normalizeStatus(value: string, kickoff: string): MatchStatus {
  const normalized = value.trim().toLowerCase();
  if (normalized.includes("live") || normalized.includes("direct") || normalized.includes("cours")) {
    return "En direct";
  }
  if (normalized.includes("termin") || normalized.includes("finished") || normalized.includes("ft")) {
    return "Terminé";
  }
  if (normalized.includes("venir") || normalized.includes("scheduled") || normalized.includes("ns")) {
    return "À venir";
  }
  return statusFromKickoff(kickoff);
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
      const competition = pickString(record, ["competition", "league", "championnat"]) ||
        pickString(league ?? {}, ["name"]);
      const kickoff = pickString(record, ["kickoff", "date", "utcDate", "horaire"]) ||
        pickString(fixture ?? {}, ["date"]);
      if (!home || !away || !competition || !kickoff || Number.isNaN(new Date(kickoff).getTime())) {
        return [];
      }
      if (!isToday(kickoff)) return [];
      const id = pickString(record, ["id"]) || pickString(fixture ?? {}, ["id"]) || `${competition}-${index}`;
      return [{
        id,
        competition,
        home,
        away,
        kickoff: new Date(kickoff).toISOString(),
        status: normalizeStatus(pickString(record, ["status", "statut"]) || pickString(asRecord(fixture?.status) ?? {}, ["short", "long"]), kickoff),
      }];
    },
  );
}

export async function getMatches(): Promise<MatchFeed> {
  const url = process.env.FOOTBALL_API_URL?.trim();
  if (!url) return { matches: fallbackMatches(), source: "fallback" };

  try {
    const payload = await fetchProviderJson(url, process.env.FOOTBALL_API_KEY?.trim(), 3600);
    const listKeys = ["matches", "matchs", "response", "data", "fixtures", "items"];
    const record = asRecord(payload);
    const hasList = Array.isArray(payload) || listKeys.some((key) => Array.isArray(record?.[key]));
    if (!hasList) return { matches: fallbackMatches(), source: "fallback" };
    const matches = parseMatches(payload).sort((a, b) => a.kickoff.localeCompare(b.kickoff));
    return { matches, source: "api" };
  } catch {
    return { matches: fallbackMatches(), source: "fallback" };
  }
}
