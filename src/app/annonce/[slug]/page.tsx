import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AnnonceCard } from "@/components/annonces/annonce-card";
import { CoverImage } from "@/components/media/cover-image";
import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { RichContent } from "@/components/annonces/rich-content";
import { JsonLd } from "@/components/seo/json-ld";
import { ANNONCES, categoryName, getAnnonce, getCategory } from "@/data/annonces";
import { getRelatedAnnonces, toCard } from "@/lib/annonces";
import { coverForAnnonce } from "@/lib/covers";
import { formatDate } from "@/lib/format";
import { annonceJsonLd } from "@/lib/seo/editorial-jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const revalidate = 86400;
export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ANNONCES.map((annonce) => ({ slug: annonce.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const annonce = getAnnonce(slug);
  if (!annonce) {
    return { title: "Annonce introuvable", robots: { index: false, follow: false } };
  }

  return buildMetadata({
    title: annonce.headline,
    description: annonce.metaDescription,
    path: `/annonce/${annonce.slug}`,
    type: "article",
    publishedTime: annonce.publishedAt,
    modifiedTime: annonce.updatedAt,
    authors: ["Rédaction Manchoufouch"],
    keywords: annonce.tags,
  });
}

export default async function AnnoncePage({ params }: PageProps) {
  const { slug } = await params;
  const annonce = getAnnonce(slug);
  if (!annonce) notFound();

  const category = getCategory(annonce.category);
  const related = getRelatedAnnonces(annonce).map(toCard);
  const cover = coverForAnnonce(annonce.slug, annonce.category);

  const sections = [
    { id: "presentation", title: "Présentation du projet", blocks: annonce.presentation },
    { id: "points-forts", title: "Points forts", blocks: annonce.pointsForts },
    { id: "cible", title: "Cible et niche", blocks: annonce.cible },
    { id: "analyse", title: "Analyse SEO et digitale", blocks: annonce.analyse },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <JsonLd data={annonceJsonLd(annonce)} />
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          {
            name: category?.shortName ?? categoryName(annonce.category),
            href: `/categorie/${annonce.category}`,
          },
          { name: annonce.headline },
        ]}
      />

      <header className="mt-8 max-w-3xl space-y-4">
        <h1 className="text-4xl font-semibold text-white">{annonce.title}</h1>
        <p className="text-lg leading-8 text-zinc-300 sm:text-xl">{annonce.excerpt}</p>
        <div className="flex flex-wrap gap-x-8 gap-y-3 border-y border-white/10 py-4 text-sm">
          <p>
            <span className="block text-zinc-500">Rubrique</span>
            <Link href={`/categorie/${annonce.category}`} className="text-white hover:text-[#DDD6FE]">
              {categoryName(annonce.category)}
            </Link>
          </p>
          <p>
            <span className="block text-zinc-500">Publié</span>
            <time dateTime={annonce.publishedAt} className="text-white">
              {formatDate(annonce.publishedAt)}
            </time>
          </p>
          <p>
            <span className="block text-zinc-500">Mis à jour</span>
            <time dateTime={annonce.updatedAt} className="text-white">
              {formatDate(annonce.updatedAt)}
            </time>
          </p>
          <p>
            <span className="block text-zinc-500">Lieu</span>
            <span className="text-white">{annonce.city || annonce.market}</span>
          </p>
        </div>
      </header>

      <div className="relative mt-8 aspect-video overflow-hidden rounded-lg border border-white/10">
        <CoverImage
          src={cover.src}
          alt={cover.alt}
          sizes="(min-width: 1280px) 1100px, 100vw"
          priority
        />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="space-y-10">
          {sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2 id={section.id} className="text-2xl font-semibold text-white">
                {section.title}
              </h2>
              <div className="mt-4">
                <RichContent blocks={section.blocks} />
              </div>
            </section>
          ))}

          <section aria-labelledby="liens">
            <h2 id="liens" className="text-2xl font-semibold text-white">
              Liens externes
            </h2>
            <ul className="mt-4 space-y-2">
              {annonce.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel={
                      link.follow
                        ? "noopener noreferrer"
                        : "nofollow noopener noreferrer"
                    }
                    className="text-[#C4B5FD] underline decoration-white/20 underline-offset-4 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-zinc-500">
              {annonce.links.some((link) => link.follow)
                ? "Certains liens de cette fiche sont en dofollow, sur décision éditoriale. Les autres restent en nofollow."
                : "Ces liens sont en nofollow. Ils servent au lecteur, ils ne sont pas un échange de popularité."}
            </p>
          </section>
        </article>

        <aside className="h-fit rounded-2xl border border-white/10 bg-[#111114] p-5 lg:sticky lg:top-28">
          <h2 className="text-base font-semibold text-white">Informations clés</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <Info label="Catégorie">
              <Link href={`/categorie/${annonce.category}`} className="hover:text-white">
                {categoryName(annonce.category)}
              </Link>
            </Info>
            <Info label="Date de lancement">
              <time dateTime={annonce.launchDate}>{formatDate(annonce.launchDate)}</time>
            </Info>
            <Info label="Marché cible">{annonce.market}</Info>
            <Info label="Statut">{annonce.status}</Info>
            <Info label="Niche">{annonce.niche}</Info>
          </dl>
        </aside>
      </div>

      <section className="mt-16 border-t border-white/10 pt-12">
        <h2 className="text-2xl font-semibold text-white">Annonces similaires</h2>
        <p className="mt-2 text-sm text-zinc-400">
          D&apos;abord les autres fiches de la même rubrique, pour continuer la
          lecture sans quitter le sujet.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <AnnonceCard key={item.slug} annonce={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Info({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-zinc-500">{label}</dt>
      <dd className="mt-1 font-medium text-zinc-100">{children}</dd>
    </div>
  );
}
