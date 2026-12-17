import type { Metadata } from "next";
import Link from "next/link";

import { ApiSportsWidget } from "@/components/ApiSportsWidget";
import { AnnonceCard } from "@/components/annonces/annonce-card";
import { AnnonceExplorer } from "@/components/annonces/annonce-explorer";
import { CoverImage } from "@/components/media/cover-image";
import { JsonLd } from "@/components/seo/json-ld";
import { ANNONCES, CATEGORIES } from "@/data/annonces";
import { toCard } from "@/lib/annonces";
import { SERVICE_COVERS } from "@/lib/covers";
import { websiteJsonLd } from "@/lib/seo/editorial-jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { SERVICE_LINKS } from "@/lib/tools";

export const revalidate = 86400;

const SERVICE_IMAGES = {
  "/pharmacie-de-garde-maroc": SERVICE_COVERS.pharmacie,
  "/les-matchs-d-aujourdhui": SERVICE_COVERS.matchs,
  "/programme-tv-maroc": SERVICE_COVERS.tv,
} as const;

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: SITE_CONFIG.seoTitle,
    description: SITE_CONFIG.description,
    path: "/",
  });
}

export default function HomePage() {
  const featured = [...ANNONCES]
    .filter((annonce) => annonce.featured)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
    .slice(0, 2);

  const featuredSlugs = new Set(featured.map((annonce) => annonce.slug));
  const cards = [...ANNONCES]
    .filter((annonce) => !featuredSlugs.has(annonce.slug))
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
    .map(toCard);

  const navCategories = CATEGORIES.map((category) => ({
    slug: category.slug,
    name: category.name,
    shortName: category.shortName,
  }));

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <section className="border-b border-white/10 bg-[#111114] pt-16 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:gap-16 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm text-zinc-400">manchoufouch.ma</p>
            <h1 className="mt-4 text-3xl font-semibold text-balance text-white sm:text-4xl lg:text-5xl">
              Annonces et services du quotidien, au Maroc.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              Des fiches lisibles sur les sites, les marques, les tables et les
              entreprises, plus trois pages pratiques : pharmacies de garde,
              matchs du jour et programme TV.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#annonces"
                className="rounded-md bg-[#7C3AED] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6D28D9]"
              >
                Lire les annonces
              </a>
              <Link
                href="/soumettre"
                className="rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-white hover:border-white/30"
              >
                Proposer un sujet
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featured.map((annonce) => (
              <AnnonceCard key={annonce.slug} annonce={toCard(annonce)} featured />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8" aria-labelledby="services-outils">
        <h2 id="services-outils" className="text-2xl font-semibold text-white md:text-3xl">
          À consulter aujourd&apos;hui
        </h2>
        <p className="mt-2 max-w-2xl text-base text-zinc-400">
          Trois pages à part, mises à jour toutes seules. Elles ne remplacent
          pas un appel, un score officiel ou le conducteur d&apos;une chaîne.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {SERVICE_LINKS.map((item) => {
            const cover = SERVICE_IMAGES[item.href];
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#111114]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <CoverImage
                    src={cover.src}
                    alt={cover.alt}
                    sizes="(min-width: 768px) 24rem, 100vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-medium text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnnonceExplorer
          annonces={cards}
          categories={navCategories}
          heading="Toutes les annonces"
          intro="Choisissez une rubrique, ou cherchez un mot, une activité, une ville."
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <ApiSportsWidget />
      </div>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-3xl space-y-4 px-4 py-16 text-[15px] leading-7 text-zinc-300 sm:px-6">
          <h2 className="text-2xl font-semibold text-white">Ce qui est publié, et ce qui ne l&apos;est pas</h2>
          <p>
            Une fiche part d&apos;un sujet que l&apos;on peut vérifier : une URL,
            un lieu, un métier. Elle dit à qui ça s&apos;adresse et ce que le
            projet ne fait pas. Les liens vers l&apos;extérieur sont en nofollow.
            Il n&apos;y a pas de note sur cinq, parce qu&apos;une étoile inventée
            n&apos;aide personne.
          </p>
          <p>
            Les propositions arrivent par le formulaire. Rien n&apos;est mis en
            ligne tout seul. Un texte trop vague, une demande de lien payant ou
            une copie déjà publiée ailleurs restent dehors. Quand un fait change,
            la date de la fiche change avec lui.
          </p>
          <p>
            <Link href="/a-propos" className="text-[#C4B5FD] hover:text-white">
              Lire la ligne éditoriale
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
