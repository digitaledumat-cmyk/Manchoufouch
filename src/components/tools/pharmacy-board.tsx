"use client";

import { useMemo, useState } from "react";
import { Phone, Search } from "lucide-react";

import type { GardeType, Pharmacy } from "@/lib/providers/pharmacies";

const CITIES = ["Casablanca", "Rabat", "Marrakech", "Tanger", "Fès", "Agadir", "Meknès", "Oujda"];

function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) {
    return digits.replace(/(\d{4})(\d{2})(\d{2})(\d{2})/, "$1 $2 $3 $4");
  }
  return phone;
}

export function PharmacyBoard({ pharmacies }: { pharmacies: Pharmacy[] }) {
  const [city, setCity] = useState("Toutes");
  const [shift, setShift] = useState<GardeType | "Toutes">("Toutes");
  const [district, setDistrict] = useState("");

  const cities = useMemo(() => {
    const present = new Set(pharmacies.map((item) => item.city));
    const ordered = CITIES.filter((item) => present.has(item));
    const extras = [...present].filter((item) => !CITIES.includes(item)).sort();
    return ["Toutes", ...ordered, ...extras];
  }, [pharmacies]);

  const visible = pharmacies.filter((pharmacy) => {
    if (city !== "Toutes" && pharmacy.city !== city) return false;
    if (shift !== "Toutes" && pharmacy.shift !== shift) return false;
    const query = district.trim().toLowerCase();
    if (!query) return true;
    return [pharmacy.district, pharmacy.address, pharmacy.name, pharmacy.city]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  return (
    <section aria-labelledby="liste-pharmacies">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="liste-pharmacies" className="text-2xl font-semibold text-white">
          Liste par ville
        </h2>
        <p className="text-sm text-zinc-500" aria-live="polite">
          {visible.length} pharmacie{visible.length > 1 ? "s" : ""}
        </p>
      </div>

      <div className="mt-5 space-y-3">
        <label className="relative block">
          <span className="sr-only">Rechercher un quartier</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" aria-hidden />
          <input
            value={district}
            onChange={(event) => setDistrict(event.target.value)}
            placeholder="Rechercher un quartier, une adresse, un nom"
            className="h-11 w-full rounded-xl border border-white/10 bg-[#111114] pr-4 pl-10 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#7C3AED]"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Ville">
          {cities.map((item) => (
            <Chip key={item} active={city === item} onClick={() => setCity(item)}>
              {item}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Type de garde">
          {(["Toutes", "Jour", "Nuit"] as const).map((item) => (
            <Chip key={item} active={shift === item} onClick={() => setShift(item)}>
              {item === "Toutes" ? "Jour et nuit" : `Garde de ${item.toLowerCase()}`}
            </Chip>
          ))}
        </div>
      </div>

      {visible.length ? (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {visible.map((pharmacy) => (
            <li key={pharmacy.id} className="rounded-2xl border border-white/10 bg-[#111114] p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-zinc-500">{pharmacy.city}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{pharmacy.name}</h3>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    pharmacy.shift === "Nuit"
                      ? "bg-[#7C3AED] text-white"
                      : "bg-[#F59E0B] text-black"
                  }`}
                >
                  {pharmacy.shift}
                </span>
              </div>
              <p className="mt-3 text-sm text-zinc-300">{pharmacy.district}</p>
              <p className="mt-1 text-sm text-zinc-400">{pharmacy.address}</p>
              <a
                href={`tel:+212${pharmacy.phone.replace(/^0/, "")}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#C4B5FD] hover:text-white"
              >
                <Phone className="size-4" aria-hidden />
                {formatPhone(pharmacy.phone)}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-white/15 px-5 py-10 text-center text-sm text-zinc-400">
          Aucune pharmacie ne correspond à ces filtres. Élargissez la ville ou le type de garde.
        </p>
      )}
    </section>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1.5 text-sm transition ${
        active
          ? "border-[#7C3AED] bg-[#7C3AED] text-white"
          : "border-white/10 bg-[#111114] text-zinc-300 hover:border-white/25"
      }`}
    >
      {children}
    </button>
  );
}
