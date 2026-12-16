type UnknownRecord = Record<string, unknown>;

export function asRecord(value: unknown): UnknownRecord | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as UnknownRecord;
}

export function pickString(record: UnknownRecord, keys: string[]) {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return "";
}

export function extractList(payload: unknown, keys: string[]) {
  if (Array.isArray(payload)) return payload;
  const record = asRecord(payload);
  if (!record) return [];
  for (const key of keys) {
    if (Array.isArray(record[key])) return record[key];
  }
  return [];
}

export async function fetchProviderJson(url: string, apiKey: string | undefined, revalidate: number) {
  const headers = new Headers({ Accept: "application/json" });
  if (apiKey) {
    headers.set("Authorization", `Bearer ${apiKey}`);
    headers.set("x-api-key", apiKey);
  }

  const response = await fetch(url, {
    headers,
    next: { revalidate },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Source indisponible (${response.status})`);
  }

  return (await response.json()) as unknown;
}
