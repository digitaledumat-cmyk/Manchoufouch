import Image from "next/image";
import Link from "next/link";

import type { NavItem } from "@/components/layout/nav";
import { SITE_CONFIG } from "@/lib/seo/site";
import { SERVICE_LINKS } from "@/lib/tools";

export function SiteFooter({ nav }: { nav: NavItem[] }) {
  return (
    <footer className="mt-8 border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <Link href="/" className="inline-flex shrink-0">
            <Image
              src="/logo.png"
              alt={SITE_CONFIG.name}
              width={684}
              height={568}
              className="h-auto w-40"
            />
          </Link>
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-sm text-zinc-500">Rubriques</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                {nav.map((category) => (
                  <li key={category.slug}>
                    <Link href={`/categorie/${category.slug}`} className="hover:text-white">
                      {category.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm text-zinc-500">Services</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm text-zinc-500">Rédaction</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                <li>
                  <Link href="/soumettre" className="hover:text-white">
                    Soumettre une annonce
                  </Link>
                </li>
                <li>
                  <Link href="/a-propos" className="hover:text-white">
                    Ligne éditoriale
                  </Link>
                </li>
                <li>
                  <Link href="/mentions-legales" className="hover:text-white">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link href="/politique-confidentialite" className="hover:text-white">
                    Confidentialité
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="border-t border-white/10 pt-6 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. Les liens sortants des fiches sont en nofollow.
        </p>
      </div>
    </footer>
  );
}
