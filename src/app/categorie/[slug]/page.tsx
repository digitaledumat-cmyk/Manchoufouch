import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AnnonceExplorer } from "@/components/annonces/annonce-explorer";
import { CoverImage } from "@/components/media/cover-image";
import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { JsonLd } from "@/components/seo/json-ld";
import { CATEGORIES, getAnnoncesByCategory, getCategory } from "@/data/annonces";
import { toCard } from "@/lib/annonces";
import { coverForCategory } from "@/lib/covers";
import { collectionPageJsonLd } from "@/lib/seo/editorial-jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const revalidate = 86400;
export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) {
    return { title: "Rubrique introuvable", robots: { index: false, follow: false } };
  }

  return buildMetadata({
    title: category.metaTitle,
    description: category.metaDescription,
    path: `/categorie/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const cards = getAnnoncesByCategory(category.slug).map(toCard);
  const navCategories = CATEGORIES.map((item) => ({
    slug: item.slug,
    name: item.name,
    shortName: item.shortName,
  }));

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <JsonLd data={collectionPageJsonLd(category)} />
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          { name: category.shortName },
        ]}
      />
      <h1 className="mt-6 max-w-3xl text-4xl font-semibold text-white">
        {category.h1}
      </h1>
      <div className="relative mt-8 aspect-[16/7] overflow-hidden rounded-lg border border-white/10">
        <CoverImage
          src={coverForCategory(category.slug).src}
          alt={coverForCategory(category.slug).alt}
          sizes="(min-width: 1280px) 1100px, 100vw"
          priority
        />
      </div>
      <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-7 text-zinc-300">
        {category.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-12">
        <AnnonceExplorer
          annonces={cards}
          categories={navCategories}
          lockedCategory={category.slug}
          heading={`Fiches : ${category.shortName}`}
          intro="La recherche du bandeau et le champ ci-dessous filtrent cette rubrique par titre, tag ou marché."
        />
      </div>
    </div>
  );
}
