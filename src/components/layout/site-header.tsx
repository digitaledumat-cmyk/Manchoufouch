"use client";

import { useState } from "react";
import Image from "next/image";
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
    <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#09090B]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo-mark.png"
            alt=""
            width={512}
            height={512}
            priority
            className="size-9"
          />
          <span className="text-lg font-semibold tracking-tight text-white">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          <details className="relative">
            <summary className="cursor-pointer list-none rounded-md px-3 py-2 text-sm text-zinc-300 marker:content-none hover:bg-white/5 hover:text-white [&::-webkit-details-marker]:hidden">
              Rubriques
            </summary>
            <div className="absolute left-0 z-50 mt-2 w-64 rounded-lg border border-white/10 bg-[#111114] p-1.5">
              {nav.map((category) => (
                <Link
                  key={category.slug}
                  href={`/categorie/${category.slug}`}
                  className="block rounded-md px-3 py-2 text-sm text-zinc-200 hover:bg-white/5"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </details>
          {SERVICE_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/a-propos"
            className="rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
          >
            À propos
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <label className="relative hidden w-52 xl:block">
            <span className="sr-only">Rechercher une annonce</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" aria-hidden />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher"
              className="h-9 w-full rounded-md border border-white/10 bg-[#111114] pr-3 pl-9 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#7C3AED]"
            />
          </label>
          <Link
            href="/soumettre"
            className="hidden rounded-md border border-white/15 px-3 py-2 text-sm font-medium text-white hover:border-white/30 sm:inline-flex"
          >
            Soumettre
          </Link>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-md border border-white/15 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Ouvrir le menu</span>
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          className="absolute inset-x-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-white/10 bg-[#09090B] px-4 py-3 lg:hidden"
          aria-label="Menu mobile"
        >
          <label className="relative mb-3 block">
            <span className="sr-only">Rechercher une annonce</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" aria-hidden />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher"
              className="h-10 w-full rounded-md border border-white/10 bg-[#111114] pr-3 pl-9 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#7C3AED]"
            />
          </label>
          <p className="px-3 pt-2 pb-1 text-xs text-zinc-500">Rubriques</p>
          <ul className="space-y-0.5">
            {nav.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/categorie/${category.slug}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm text-zinc-200 hover:bg-white/5"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="px-3 pt-4 pb-1 text-xs text-zinc-500">Services</p>
          <ul className="space-y-0.5">
            {SERVICE_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm text-zinc-200 hover:bg-white/5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/a-propos"
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm text-zinc-200 hover:bg-white/5"
              >
                À propos
              </Link>
            </li>
            <li className="pt-2 sm:hidden">
              <Link
                href="/soumettre"
                onClick={() => setOpen(false)}
                className="inline-flex rounded-md border border-white/15 px-3 py-2 text-sm text-white"
              >
                Soumettre
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
