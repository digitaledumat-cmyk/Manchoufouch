"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import type { Category, CategorySlug } from "@/data/annonces";
import { annonceMatchesQuery, type AnnonceCardModel } from "@/lib/annonces";
import { useSiteSearch } from "@/components/search/search-provider";

import { AnnonceCard } from "./annonce-card";

type ExplorerProps = {
  annonces: AnnonceCardModel[];
  categories: Pick<Category, "slug" | "name" | "shortName">[];
  lockedCategory?: CategorySlug;
  heading: string;
  intro?: string;
};

export function AnnonceExplorer({
  annonces,
  categories,
  lockedCategory,
  heading,
  intro,
}: ExplorerProps) {
  const { query, setQuery } = useSiteSearch();
  const [category, setCategory] = useState<CategorySlug | "toutes">(
    lockedCategory ?? "toutes",
  );

  const filtered = useMemo(() => {
    return annonces.filter((annonce) => {
      if (category !== "toutes" && annonce.category !== category) return false;
      return annonceMatchesQuery(annonce, query);
    });
  }, [annonces, category, query]);

  return (
    <section id="annonces" className="scroll-mt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold text-white md:text-3xl lg:text-4xl">
            {heading}
          </h2>
          {intro ? (
            <p className="mt-2 text-sm leading-6 text-zinc-400">{intro}</p>
          ) : null}
        </div>
        <p className="text-sm text-zinc-500" aria-live="polite">
          {filtered.length} fiche{filtered.length > 1 ? "s" : ""}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <label className="relative block">
          <span className="sr-only">Filtrer les annonces</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500"
            aria-hidden
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Mot-clé, activité ou ville"
            className="h-11 w-full rounded-lg border border-white/10 bg-[#111114] pr-4 pl-10 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#7C3AED]"
          />
        </label>

        {lockedCategory ? null : (
          <div className="flex gap-1 overflow-x-auto rounded-lg bg-[#18181b] p-1" role="group" aria-label="Catégories">
            <FilterChip
              active={category === "toutes"}
              onClick={() => setCategory("toutes")}
            >
              Toutes
            </FilterChip>
            {categories.map((item) => (
              <FilterChip
                key={item.slug}
                active={category === item.slug}
                onClick={() => setCategory(item.slug)}
              >
                {item.shortName}
              </FilterChip>
            ))}
          </div>
        )}
      </div>

      {filtered.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((annonce) => (
            <AnnonceCard key={annonce.slug} annonce={annonce} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-white/15 px-5 py-10 text-center text-sm text-zinc-400">
          Aucune annonce ne correspond à cette recherche. Essayez un tag comme
          « seo », « instagram » ou « casablanca ».
        </p>
      )}
    </section>
  );
}

function FilterChip({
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
      className={`shrink-0 rounded-md px-4 py-2 text-sm transition ${
        active
          ? "bg-[#111114] text-white"
          : "text-zinc-400 hover:bg-[#7C3AED]/10 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}
