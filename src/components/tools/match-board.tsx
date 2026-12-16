"use client";

import { useState } from "react";

import type { Match } from "@/lib/providers/matchs";
import { formatCasablancaTime } from "@/lib/format";

export function MatchBoard({ matches }: { matches: Match[] }) {
  const competitions = ["Toutes", ...new Set(matches.map((match) => match.competition))];
  const [competition, setCompetition] = useState("Toutes");
  const visible = matches.filter(
    (match) => competition === "Toutes" || match.competition === competition,
  );

  if (!matches.length) {
    return (
      <section className="rounded-2xl border border-dashed border-white/15 px-5 py-12 text-center">
        <h2 className="text-2xl font-semibold text-white">Aucun match prévu aujourd’hui</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-400">
          Les compétitions suivies n’ont pas de rencontre datée d’aujourd’hui à
          l’heure de Casablanca. Le programme est revu toutes les heures.
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="programme-matchs">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="programme-matchs" className="text-2xl font-semibold text-white">
          Programme du jour
        </h2>
        <p className="text-sm text-zinc-500">
          Horaires : Africa/Casablanca · {visible.length} match{visible.length > 1 ? "s" : ""}
        </p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Compétition">
        {competitions.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={competition === item}
            onClick={() => setCompetition(item)}
            className={`rounded-full border px-3 py-1.5 text-sm ${
              competition === item
                ? "border-[#7C3AED] bg-[#7C3AED] text-white"
                : "border-white/10 bg-[#111114] text-zinc-300"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <ul className="mt-6 space-y-3">
        {visible.map((match) => (
          <li
            key={match.id}
            className="grid gap-3 rounded-2xl border border-white/10 bg-[#111114] p-4 sm:grid-cols-[88px_1fr_auto] sm:items-center"
          >
            <time dateTime={match.kickoff} className="text-lg font-semibold text-white">
              {formatCasablancaTime(match.kickoff)}
            </time>
            <div>
              <p className="text-xs text-[#C4B5FD]">{match.competition}</p>
              <p className="mt-1 text-base font-medium text-white">
                {match.home} <span className="text-zinc-500">–</span> {match.away}
              </p>
            </div>
            <Status status={match.status} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Status({ status }: { status: Match["status"] }) {
  const className =
    status === "En direct"
      ? "bg-[#F59E0B] text-black"
      : status === "À venir"
        ? "border border-[#7C3AED]/40 text-[#DDD6FE]"
        : "border border-white/10 text-zinc-400";
  return (
    <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${className}`}>
      {status}
    </span>
  );
}
