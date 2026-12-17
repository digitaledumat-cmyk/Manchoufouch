import { XMLParser } from "fast-xml-parser";

import { casablancaDateKey, casablancaHour, isoAtCasablancaClock } from "@/lib/format";

export type TvSlot = "Matin" | "Après-midi" | "Soirée";
export type DataSource = "xmltv" | "tvmaze" | "fallback";

export type TvProgram = {
  id: string;
  channel: string;
  title: string;
  description: string;
  start: string;
  end: string;
  slot: TvSlot;
};

export type TvFeed = {
  programs: TvProgram[];
  source: DataSource;
  now: number;
};

const DEFAULT_XMLTV_URL = "https://xmltv.fr/xmltv/xmltv.xml";
const TVMAZE_URL = "https://api.tvmaze.com/schedule?country=FR";

const CHANNEL_PATTERN =
  /al aoula|2m|arryadia|medi\s?1|tamazight|athaqafia|tv5|france 2|france 24|arte|m6/i;

const SAMPLE: Array<Omit<TvProgram, "id" | "start" | "end" | "slot"> & { hour: number; minute: number; duration: number }> = [
  { channel: "Al Aoula", title: "Journal du matin", description: "L'actualité nationale et la météo des villes.", hour: 7, minute: 30, duration: 50 },
  { channel: "2M", title: "Sabahiyat", description: "Magazine de début de journée.", hour: 8, minute: 15, duration: 90 },
  { channel: "Arryadia", title: "Réveil sport", description: "Résultats et calendrier du jour.", hour: 9, minute: 0, duration: 60 },
  { channel: "Medi1 TV", title: "Journal Medi1", description: "L'actualité du Maghreb et de l'international.", hour: 12, minute: 0, duration: 30 },
  { channel: "Al Aoula", title: "Documentaire du Maroc", description: "Un film sur une ville ou un métier du Royaume.", hour: 14, minute: 0, duration: 55 },
  { channel: "2M", title: "Série de l'après-midi", description: "Épisode de la série du jour.", hour: 15, minute: 30, duration: 50 },
  { channel: "Arryadia", title: "Avant-match", description: "Plateau avant une rencontre sportive.", hour: 16, minute: 30, duration: 40 },
  { channel: "TV5MONDE", title: "Le journal de l'Afrique", description: "L'actualité du continent.", hour: 18, minute: 30, duration: 30 },
  { channel: "Al Aoula", title: "Journal de 20 heures", description: "Le grand journal, puis le débat.", hour: 20, minute: 0, duration: 50 },
  { channel: "2M", title: "Prime : film", description: "Long métrage en première partie de soirée.", hour: 21, minute: 5, duration: 110 },
];

export function slotFromHour(hour: number): TvSlot {
  if (hour < 12) return "Matin";
  if (hour < 18) return "Après-midi";
  return "Soirée";
}

function fallbackPrograms(): TvProgram[] {
  return SAMPLE.map((item) => {
    const start = isoAtCasablancaClock(item.hour, item.minute);
    return {
      id: `${item.channel}-${item.hour}-${item.minute}`.toLowerCase().replace(/\s+/g, "-"),
      channel: item.channel,
      title: item.title,
      description: item.description,
      start,
      end: new Date(new Date(start).getTime() + item.duration * 60 * 1000).toISOString(),
      slot: slotFromHour(item.hour),
    };
  });
}

function asList<T>(value: T | T[] | undefined | null): T[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function textOf(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) return textOf(value[0]);
  if (value && typeof value === "object" && "text" in value) {
    return textOf((value as { text?: unknown }).text);
  }
  return "";
}

function parseXmltvDate(value: string) {
  const match = value.trim().match(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})\s*([+-]\d{4})?$/);
  if (!match) return null;
  const [, year, month, day, hour, minute, second, zone] = match;
  const offset = zone ? `${zone.slice(0, 3)}:${zone.slice(3)}` : "Z";
  const date = new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}${offset === "Z" ? "Z" : offset}`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function parseXmltv(xml: string): TvProgram[] {
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "",
    textNodeName: "text",
  });
  const doc = parser.parse(xml) as { tv?: { channel?: unknown; programme?: unknown } };
  const names = new Map<string, string>();
  for (const channel of asList(doc.tv?.channel as { id?: string; "display-name"?: unknown })) {
    const id = channel.id ?? "";
    const label = textOf(channel["display-name"]);
    if (id && label) names.set(id, label);
  }

  const today = casablancaDateKey();
  return asList(doc.tv?.programme as { start?: string; stop?: string; channel?: string; title?: unknown; desc?: unknown }).flatMap((programme, index) => {
    const channel = names.get(programme.channel ?? "") || programme.channel || "";
    if (!CHANNEL_PATTERN.test(channel)) return [];
    const start = programme.start ? parseXmltvDate(programme.start) : null;
    const end = programme.stop ? parseXmltvDate(programme.stop) : null;
    if (!start || !end) return [];
    if (casablancaDateKey(start) !== today) return [];
    const title = textOf(programme.title);
    if (!title) return [];
    return [{
      id: `${channel}-${start.toISOString()}-${index}`,
      channel,
      title,
      description: textOf(programme.desc) || "Émission au programme de la chaîne.",
      start: start.toISOString(),
      end: end.toISOString(),
      slot: slotFromHour(casablancaHour(start)),
    }];
  });
}

async function fetchText(url: string, revalidate: number) {
  const response = await fetch(url, {
    headers: { Accept: "application/xml, text/xml, application/json" },
    next: { revalidate },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.text();
}

function parseTvMaze(payload: unknown): TvProgram[] {
  if (!Array.isArray(payload)) return [];
  const today = casablancaDateKey();
  return payload.flatMap((item, index) => {
    if (!item || typeof item !== "object") return [];
    const row = item as {
      airdate?: string;
      airtime?: string;
      name?: string;
      show?: { name?: string; network?: { name?: string } | null };
    };
    const channel = row.show?.network?.name ?? "";
    const title = row.name || row.show?.name || "";
    if (!channel || !title || !row.airdate) return [];
    if (!CHANNEL_PATTERN.test(channel) && !CHANNEL_PATTERN.test("france")) {
      if (!/france|tv5|arte|m6|tf1/i.test(channel)) return [];
    }
    const time = row.airtime && /^\d{2}:\d{2}$/.test(row.airtime) ? row.airtime : "20:00";
    const start = new Date(`${row.airdate}T${time}:00+01:00`);
    if (Number.isNaN(start.getTime()) || casablancaDateKey(start) !== today) return [];
    const end = new Date(start.getTime() + 50 * 60 * 1000);
    return [{
      id: `tvmaze-${channel}-${index}`,
      channel,
      title,
      description: row.show?.name ? `Épisode de ${row.show.name}.` : "Émission au programme.",
      start: start.toISOString(),
      end: end.toISOString(),
      slot: slotFromHour(casablancaHour(start)),
    }];
  });
}

export async function getTvPrograms(): Promise<TvFeed> {
  const xmlUrl = process.env.TV_XMLTV_URL?.trim() || DEFAULT_XMLTV_URL;

  try {
    const xml = await fetchText(xmlUrl, 21600);
    const programs = parseXmltv(xml).sort((a, b) => a.start.localeCompare(b.start));
    if (programs.length >= 4) return { programs, source: "xmltv", now: Date.now() };
  } catch {
    // Le flux XMLTV est facultatif : on enchaîne sur TVMaze.
  }

  try {
    const raw = await fetchText(TVMAZE_URL, 21600);
    const programs = parseTvMaze(JSON.parse(raw) as unknown).sort((a, b) => a.start.localeCompare(b.start));
    if (programs.length) return { programs, source: "tvmaze", now: Date.now() };
  } catch {
    // TVMaze indisponible : repli local.
  }

  return { programs: fallbackPrograms(), source: "fallback", now: Date.now() };
}
