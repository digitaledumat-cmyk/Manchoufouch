import { casablancaDateKey, casablancaHour, isoAtCasablancaClock } from "@/lib/format";
import { asRecord, extractList, fetchProviderJson, pickString } from "@/lib/providers/remote";

export type TvSlot = "Matin" | "Après-midi" | "Soirée / Prime Time";
export type DataSource = "api" | "fallback";

export type TvProgram = {
  id: string;
  channel: string;
  title: string;
  description: string;
  start: string;
  slot: TvSlot;
};

export type TvFeed = {
  programs: TvProgram[];
  source: DataSource;
};

const SAMPLE: Array<Omit<TvProgram, "id" | "start"> & { hour: number; minute: number }> = [
  { channel: "Al Aoula", title: "Journal du matin", description: "L'actualité nationale et internationale, suivie de la météo des villes.", slot: "Matin", hour: 7, minute: 30 },
  { channel: "2M", title: "Sabahiyat", description: "Magazine de début de journée : société, culture et invités.", slot: "Matin", hour: 8, minute: 15 },
  { channel: "Arryadia", title: "Réveil sport", description: "Résultats de la nuit, calendrier du jour et brief Botola.", slot: "Matin", hour: 9, minute: 0 },
  { channel: "Tamazight TV", title: "Infos tamazight", description: "Journal en langue amazighe et reportage de région.", slot: "Matin", hour: 10, minute: 0 },
  { channel: "Al Aoula", title: "Documentaire du Maroc", description: "Un film documentaire sur une ville ou un métier du Royaume.", slot: "Après-midi", hour: 14, minute: 0 },
  { channel: "2M", title: "Série de l'après-midi", description: "Épisode inédit, rediffusé en soirée sur la même chaîne.", slot: "Après-midi", hour: 15, minute: 30 },
  { channel: "Arryadia", title: "Avant-match", description: "Plateau avant une rencontre de Botola ou une compétition africaine.", slot: "Après-midi", hour: 16, minute: 30 },
  { channel: "Athaqafia", title: "Lecture et scène", description: "Entretien avec un auteur ou une troupe de théâtre.", slot: "Après-midi", hour: 17, minute: 0 },
  { channel: "Al Aoula", title: "Journal de 20 heures", description: "Le grand journal, puis le débat de la rédaction.", slot: "Soirée / Prime Time", hour: 20, minute: 0 },
  { channel: "2M", title: "Prime : film du mardi", description: "Long métrage en première partie de soirée, version française.", slot: "Soirée / Prime Time", hour: 21, minute: 5 },
  { channel: "Arryadia", title: "Soirée des terrains", description: "Match ou magazine de synthèse selon le calendrier sportif.", slot: "Soirée / Prime Time", hour: 20, minute: 45 },
  { channel: "beIN Sports", title: "Multiplex européen", description: "Résumés et directs des championnats européens de la journée.", slot: "Soirée / Prime Time", hour: 19, minute: 0 },
  { channel: "Canal+ Cinéma", title: "Séance cinéma", description: "Film récent, précédé d'une bande-annonce de la semaine.", slot: "Soirée / Prime Time", hour: 21, minute: 30 },
  { channel: "TV5MONDE", title: "Le journal de l'Afrique", description: "L'actualité du continent et un reportage culturel.", slot: "Soirée / Prime Time", hour: 18, minute: 30 },
];

function slotFromHour(hour: number): TvSlot {
  if (hour < 12) return "Matin";
  if (hour < 18) return "Après-midi";
  return "Soirée / Prime Time";
}

function fallbackPrograms(): TvProgram[] {
  return SAMPLE.map((item) => ({
    id: `${item.channel}-${item.hour}-${item.minute}`.toLowerCase().replace(/\s+/g, "-"),
    channel: item.channel,
    title: item.title,
    description: item.description,
    slot: item.slot,
    start: isoAtCasablancaClock(item.hour, item.minute),
  }));
}

function hourInCasablanca(iso: string) {
  return casablancaHour(new Date(iso));
}

export function parsePrograms(payload: unknown): TvProgram[] {
  const today = casablancaDateKey();
  return extractList(payload, ["programs", "programme", "data", "items", "schedule"]).flatMap(
    (item, index) => {
      const record = asRecord(item);
      if (!record) return [];
      const channel = pickString(record, ["channel", "chaine", "chaîne", "network"]);
      const title = pickString(record, ["title", "titre", "emission", "émission", "name"]);
      const description = pickString(record, ["description", "synopsis", "resume", "résumé"]);
      const start = pickString(record, ["start", "debut", "début", "date", "datetime"]);
      if (!channel || !title || !start || Number.isNaN(new Date(start).getTime())) return [];
      if (casablancaDateKey(new Date(start)) !== today) return [];
      const declared = pickString(record, ["slot", "creneau", "créneau"]);
      const slot = declared === "Matin" || declared === "Après-midi" || declared === "Soirée / Prime Time"
        ? declared
        : slotFromHour(hourInCasablanca(start));
      return [{
        id: pickString(record, ["id"]) || `${channel}-${index}`,
        channel,
        title,
        description: description || "Émission au programme de la chaîne.",
        start: new Date(start).toISOString(),
        slot,
      }];
    },
  );
}

export async function getTvPrograms(): Promise<TvFeed> {
  const url = process.env.TV_API_URL?.trim();
  if (!url) return { programs: fallbackPrograms(), source: "fallback" };

  try {
    const payload = await fetchProviderJson(url, process.env.TV_API_KEY?.trim(), 21600);
    const programs = parsePrograms(payload).sort((a, b) => a.start.localeCompare(b.start));
    if (!programs.length) return { programs: fallbackPrograms(), source: "fallback" };
    return { programs, source: "api" };
  } catch {
    return { programs: fallbackPrograms(), source: "fallback" };
  }
}
