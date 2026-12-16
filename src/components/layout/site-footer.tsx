import Link from "next/link";

import type { NavItem } from "@/components/layout/nav";
import { SITE_CONFIG } from "@/lib/seo/site";
import { SERVICE_LINKS } from "@/lib/tools";

export function SiteFooter({ nav }: { nav: NavItem[] }) {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#09090B]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading text-lg font-semibold text-white">
            {SITE_CONFIG.name}
          </p>
          <p className="mt-3 max-w-md text-sm leading-6 text-zinc-400">
            Plateforme éditoriale d’annonces digitales. Nous repérons des sites,
            des marques et des nouveautés SEO. Nous ne vendons pas de liens et
            nous ne publions pas de texte masqué.
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="mt-4 inline-block text-sm text-zinc-300 hover:text-white"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
        <div>
          <p className="text-sm font-medium text-white">Rubriques</p>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            {nav.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/categorie/${category.slug}`}
                  className="hover:text-white"
                >
                  {category.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-white">Services & outils</p>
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
          <p className="text-sm font-medium text-white">La rédaction</p>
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
                Politique de confidentialité
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto w-full max-w-6xl px-4 py-4 text-xs text-zinc-500 sm:px-6">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. Les liens sortants des
          fiches sont en nofollow.
        </p>
      </div>
    </footer>
  );
}
