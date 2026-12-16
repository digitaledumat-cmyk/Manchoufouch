const DATE_FORMAT = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Casablanca",
});

export function formatDate(value: string) {
  return DATE_FORMAT.format(new Date(value));
}
