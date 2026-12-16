"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";

import type { NavItem } from "@/components/layout/nav";
import { useSiteSearch } from "@/components/search/search-provider";
import { SITE_CONFIG } from "@/lib/seo/site";
import { SERVICE_LINKS } from "@/lib/tools";

export function SiteHeader({ nav }: { nav: NavItem[] }) {
  const { query, setQuery } = useSiteSearch();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#7C3AED] text-sm font-semibold text-white">
            M
          </span>
          <span className="font-heading text-base font-semibold tracking-tight text-white">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Rubriques">
          {nav.map((category) => (
            <Link
              key={category.slug}
              href={`/categorie/${category.slug}`}
              className="rounded-full px-3 py-1.5 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              {category.navLabel}
            </Link>
          ))}
          <Link
            href="/a-propos"
            className="rounded-full px-3 py-1.5 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
          >
            À propos
          </Link>
          <details className="relative">
            <summary className="cursor-pointer list-none rounded-full px-3 py-1.5 text-sm text-zinc-300 marker:content-none hover:bg-white/5 hover:text-white [&::-webkit-details-marker]:hidden">
              Services & Outils
            </summary>
            <div className="absolute left-0 z-50 mt-2 w-72 rounded-2xl border border-white/10 bg-[#111114] p-2 shadow-2xl">
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-3 py-2 hover:bg-white/5"
                >
                  <span className="block text-sm font-medium text-white">{item.label}</span>
                  <span className="mt-0.5 block text-xs leading-5 text-zinc-400">{item.description}</span>
                </Link>
              ))}
            </div>
          </details>
        </nav>

        <label className="relative ml-auto hidden min-w-0 flex-1 md:block md:max-w-xs">
          <span className="sr-only">Rechercher une annonce</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500"
            aria-hidden
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Titre, catégorie, tag…"
            className="h-10 w-full rounded-full border border-white/10 bg-[#111114] pr-4 pl-9 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#7C3AED]"
          />
        </label>

        <Link
          href="/soumettre"
          className="hidden rounded-full bg-[#7C3AED] px-4 py-2 text-sm font-medium text-white hover:bg-[#6D28D9] sm:inline-flex"
        >
          Soumettre une annonce
        </Link>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Ouvrir le menu</span>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-3 md:hidden sm:px-6">
        <label className="relative block">
          <span className="sr-only">Rechercher une annonce</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500"
            aria-hidden
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Titre, catégorie, tag…"
            className="h-10 w-full rounded-full border border-white/10 bg-[#111114] pr-4 pl-9 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#7C3AED]"
          />
        </label>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          className="border-t border-white/10 px-4 py-3 lg:hidden"
          aria-label="Menu mobile"
        >
          <ul className="space-y-1">
            {nav.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/categorie/${category.slug}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-200 hover:bg-white/5"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/a-propos"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm text-zinc-200 hover:bg-white/5"
              >
                À propos
              </Link>
            </li>
            <li className="px-3 pt-3 text-xs font-medium tracking-wide text-[#F59E0B]">
              Services & Outils
            </li>
            {SERVICE_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-200 hover:bg-white/5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <Link
                href="/soumettre"
                onClick={() => setOpen(false)}
                className="inline-flex rounded-full bg-[#7C3AED] px-4 py-2 text-sm font-medium text-white"
              >
                Soumettre une annonce
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
