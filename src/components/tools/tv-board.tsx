"use client";

import { useMemo, useState } from "react";

import { formatCasablancaTime } from "@/lib/format";
import type { TvProgram } from "@/lib/providers/tv";

const SLOTS = ["Tous", "En ce moment", "Matin", "Après-midi", "Soirée"] as const;

function isOnAir(program: TvProgram, now: number) {
  const start = new Date(program.start).getTime();
  const end = new Date(program.end).getTime();
  return start <= now && now < end;
}

export function TvBoard({ programs, now }: { programs: TvProgram[]; now: number }) {
  const channels = useMemo(
    () => ["Toutes", ...new Set(programs.map((program) => program.channel))],
    [programs],
  );
  const [channel, setChannel] = useState("Toutes");
  const [slot, setSlot] = useState<(typeof SLOTS)[number]>("Tous");
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const visible = programs.filter((program) => {
    if (channel !== "Toutes" && program.channel !== channel) return false;
    if (slot === "En ce moment" && !isOnAir(program, now)) return false;
    if (slot !== "Tous" && slot !== "En ce moment" && program.slot !== slot) return false;
    if (!needle) return true;
    return `${program.title} ${program.channel} ${program.description}`.toLowerCase().includes(needle);
  });

  return (
    <section aria-labelledby="grille-tv">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="grille-tv" className="text-2xl font-semibold text-white">
          Grille du jour
        </h2>
        <p className="text-sm text-zinc-500">{visible.length} émission{visible.length > 1 ? "s" : ""}</p>
      </div>
      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Créneau">
          {SLOTS.map((item) => (
            <Filter key={item} active={slot === item} onClick={() => setSlot(item)}>
              {item}
            </Filter>
          ))}
        </div>
        <label className="block">
          <span className="sr-only">Rechercher une émission</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher une émission"
            className="h-11 w-full rounded-xl border border-white/10 bg-[#111114] px-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#7C3AED]"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Chaîne">
          {channels.map((item) => (
            <Filter key={item} active={channel === item} onClick={() => setChannel(item)}>
              {item}
            </Filter>
          ))}
        </div>
      </div>
      {visible.length ? (
        <ul className="mt-6 space-y-3">
          {visible.map((program) => (
            <li key={program.id} className="rounded-2xl border border-white/10 bg-[#111114] p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <time dateTime={program.start} className="font-semibold text-white">
                  {formatCasablancaTime(program.start)}
                </time>
                <span className="text-zinc-600">·</span>
                <span className="text-[#C4B5FD]">{program.channel}</span>
                <span className="rounded-full border border-[#F59E0B]/30 px-2 py-0.5 text-[#F59E0B]">
                  {program.slot}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-white">{program.title}</h3>
              <p className="mt-1 text-sm leading-6 text-zinc-400">{program.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-white/15 px-5 py-10 text-center text-sm text-zinc-400">
          Aucune émission sur ce créneau pour la chaîne choisie.
        </p>
      )}
    </section>
  );
}

function Filter({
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
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-sm ${
        active
          ? "border-[#7C3AED] bg-[#7C3AED] text-white"
          : "border-white/10 bg-[#111114] text-zinc-300"
      }`}
    >
      {children}
    </button>
  );
}
