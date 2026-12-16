import { fetchProviderJson, asRecord, extractList, pickString } from "@/lib/providers/remote";

export type GardeType = "Jour" | "Nuit";
export type DataSource = "api" | "fallback";

export type Pharmacy = {
  id: string;
  name: string;
  city: string;
  district: string;
  address: string;
  phone: string;
  shift: GardeType;
};

export type PharmacyFeed = {
  pharmacies: Pharmacy[];
  source: DataSource;
};

const FALLBACK: Pharmacy[] = [
  { id: "casa-maarif-jour", name: "Pharmacie Al Massira", city: "Casablanca", district: "Maarif", address: "12 boulevard Massira, Maarif", phone: "0522251010", shift: "Jour" },
  { id: "casa-aindiab-nuit", name: "Pharmacie de la Corniche", city: "Casablanca", district: "Aïn Diab", address: "88 boulevard de la Corniche", phone: "0522392020", shift: "Nuit" },
  { id: "casa-habous-jour", name: "Pharmacie des Habous", city: "Casablanca", district: "Habous", address: "6 rue Najib Mahfoud", phone: "0522303030", shift: "Jour" },
  { id: "rabat-agdal-jour", name: "Pharmacie de l'Agdal", city: "Rabat", district: "Agdal", address: "45 avenue de France", phone: "0537673030", shift: "Jour" },
  { id: "rabat-hassan-nuit", name: "Pharmacie Hassan", city: "Rabat", district: "Hassan", address: "8 avenue Mohammed V", phone: "0537724040", shift: "Nuit" },
  { id: "marrakech-gueliz-jour", name: "Pharmacie Guéliz", city: "Marrakech", district: "Guéliz", address: "22 avenue Mohammed V", phone: "0524431010", shift: "Jour" },
  { id: "marrakech-medina-nuit", name: "Pharmacie Riad Zitoun", city: "Marrakech", district: "Médina", address: "14 rue Riad Zitoun Jdid", phone: "0524392020", shift: "Nuit" },
  { id: "tanger-malabata-jour", name: "Pharmacie Malabata", city: "Tanger", district: "Malabata", address: "5 boulevard Mohammed VI", phone: "0539341010", shift: "Jour" },
  { id: "tanger-centre-nuit", name: "Pharmacie Iberia", city: "Tanger", district: "Centre-ville", address: "18 rue de Fès", phone: "0539932020", shift: "Nuit" },
  { id: "fes-ville-nouvelle-jour", name: "Pharmacie Atlas", city: "Fès", district: "Ville nouvelle", address: "9 avenue Hassan II", phone: "0535621010", shift: "Jour" },
  { id: "fes-jdid-nuit", name: "Pharmacie Fès Jdid", city: "Fès", district: "Fès Jdid", address: "3 derb Sidi Ahmed Tijani", phone: "0535632020", shift: "Nuit" },
  { id: "agadir-talborjt-jour", name: "Pharmacie Talborjt", city: "Agadir", district: "Talborjt", address: "27 avenue Hassan II", phone: "0528841010", shift: "Jour" },
  { id: "agadir-marina-nuit", name: "Pharmacie de la Marina", city: "Agadir", district: "Marina", address: "4 boulevard de la Marina", phone: "0528842020", shift: "Nuit" },
];

function normalizeShift(value: string): GardeType | null {
  const normalized = value.trim().toLowerCase();
  if (normalized.includes("nuit") || normalized === "night") return "Nuit";
  if (normalized.includes("jour") || normalized === "day") return "Jour";
  return null;
}

export function parsePharmacies(payload: unknown): Pharmacy[] {
  return extractList(payload, ["pharmacies", "data", "results", "items"]).flatMap(
    (item, index) => {
      const record = asRecord(item);
      if (!record) return [];
      const shift = normalizeShift(pickString(record, ["shift", "garde", "type", "duty"]));
      const name = pickString(record, ["name", "nom", "pharmacy"]);
      const city = pickString(record, ["city", "ville"]);
      const district = pickString(record, ["district", "quartier", "neighborhood"]);
      const address = pickString(record, ["address", "adresse"]);
      const phone = pickString(record, ["phone", "telephone", "tel"]).replace(/[^\d+]/g, "");
      if (!shift || !name || !city || !district || !address || phone.length < 8) return [];
      const id = pickString(record, ["id", "slug"]) || `${city}-${district}-${shift}-${index}`;
      return [{ id, name, city, district, address, phone, shift }];
    },
  );
}

export async function getPharmacies(): Promise<PharmacyFeed> {
  const url = process.env.PHARMACIES_API_URL?.trim();
  if (!url) return { pharmacies: FALLBACK, source: "fallback" };

  try {
    const payload = await fetchProviderJson(url, process.env.PHARMACIES_API_KEY?.trim(), 86400);
    const pharmacies = parsePharmacies(payload);
    if (!pharmacies.length) return { pharmacies: FALLBACK, source: "fallback" };
    return { pharmacies, source: "api" };
  } catch {
    return { pharmacies: FALLBACK, source: "fallback" };
  }
}
