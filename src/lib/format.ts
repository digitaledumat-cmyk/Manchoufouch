const ZONE = "Africa/Casablanca";

const DATE_FORMAT = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: ZONE,
});

const TIME_FORMAT = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: ZONE,
});

export function formatDate(value: string) {
  return DATE_FORMAT.format(new Date(value));
}

export function formatCasablancaTime(value: string) {
  return TIME_FORMAT.format(new Date(value));
}

/** Jour calendaire à Casablanca, au format AAAA-MM-JJ. */
export function casablancaDateKey(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function casablancaHour(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: ZONE,
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  return Number(parts.find((part) => part.type === "hour")?.value ?? "0");
}

function casablancaMinutes(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? "0");
  return hour * 60 + minute;
}

/** Instant UTC dont l'horloge de Casablanca affiche l'heure demandée, aujourd'hui. */
export function isoAtCasablancaClock(hour: number, minute: number) {
  const day = casablancaDateKey();
  const start = new Date(`${day}T00:00:00Z`).getTime();
  const target = hour * 60 + minute;

  for (let delta = -12 * 60; delta <= 36 * 60; delta += 1) {
    const candidate = new Date(start + delta * 60 * 1000);
    if (
      casablancaDateKey(candidate) === day &&
      casablancaMinutes(candidate) === target
    ) {
      return candidate.toISOString();
    }
  }

  const hh = String(hour).padStart(2, "0");
  const mm = String(minute).padStart(2, "0");
  return new Date(`${day}T${hh}:${mm}:00+01:00`).toISOString();
}
