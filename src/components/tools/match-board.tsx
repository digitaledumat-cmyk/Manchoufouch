"use client";

import { useState } from "react";

import type { Match } from "@/lib/providers/matchs";
import { formatCasablancaTime } from "@/lib/format";

export function MatchBoard({ matches }: { matches: Match[] }) {
  const competitions = ["Toutes", ...new Set(matches.map((match) => match.competition))].sort(
    (a, b) => (a === "Toutes" ? -1 : b === "Toutes" ? 1 : a.localeCompare(b, "fr")),
  );
  const [competition, setCompetition] = useState("Toutes");
  const [status, setStatus] = useState<"Tous" | Match["status"]>("Tous");
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = matches.filter((match) => {
    if (competition !== "Toutes" && match.competition !== competition) return false;
    if (status !== "Tous" && match.status !== status) return false;
    if (!needle) return true;
    return `${match.home} ${match.away} ${match.competition}`.toLowerCase().includes(needle);
  });

  if (!matches.length) {
    return (
      <section className="rounded-2xl border border-dashed border-white/15 px-5 py-12 text-center">
        <h2 className="text-2xl font-semibold text-white">Aucun match au calendrier</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-400">
          L’API ne renvoie aucune rencontre pour aujourd’hui à l’heure de
          Casablanca. Aucune affiche n’est inventée à la place.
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
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="block sm:w-72">
          <span className="sr-only">Compétition</span>
          <select
            value={competition}
            onChange={(event) => setCompetition(event.target.value)}
            className="h-11 w-full rounded-xl border border-white/10 bg-[#111114] px-3 text-sm text-white outline-none focus:border-[#7C3AED]"
          >
            {competitions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:w-44">
          <span className="sr-only">Statut</span>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as "Tous" | Match["status"])}
            className="h-11 w-full rounded-xl border border-white/10 bg-[#111114] px-3 text-sm text-white outline-none focus:border-[#7C3AED]"
          >
            {["Tous", "À venir", "En direct", "Terminé", "Reporté"].map((item) => (
              <option key={item} value={item}>
                {item === "Tous" ? "Tous les statuts" : item}
              </option>
            ))}
          </select>
        </label>
        <label className="block flex-1">
          <span className="sr-only">Rechercher une équipe</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Équipe ou compétition"
            className="h-11 w-full rounded-xl border border-white/10 bg-[#111114] px-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#7C3AED]"
          />
        </label>
      </div>
      {visible.length ? null : (
        <p className="mt-6 text-sm text-zinc-400">Aucun match ne correspond à ce filtre.</p>
      )}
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
