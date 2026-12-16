import {
  ANNONCES,
  type Annonce,
  type CategorySlug,
  categoryName,
} from "@/data/annonces";

export type AnnonceCardModel = Pick<
  Annonce,
  | "slug"
  | "title"
  | "headline"
  | "excerpt"
  | "category"
  | "tags"
  | "publishedAt"
  | "launchDate"
  | "market"
  | "niche"
  | "status"
  | "featured"
  | "isNew"
  | "icon"
>;

export function toCard(annonce: Annonce): AnnonceCardModel {
  return {
    slug: annonce.slug,
    title: annonce.title,
    headline: annonce.headline,
    excerpt: annonce.excerpt,
    category: annonce.category,
    tags: annonce.tags,
    publishedAt: annonce.publishedAt,
    launchDate: annonce.launchDate,
    market: annonce.market,
    niche: annonce.niche,
    status: annonce.status,
    featured: annonce.featured,
    isNew: annonce.isNew,
    icon: annonce.icon,
  };
}

export function annonceMatchesQuery(
  annonce: Pick<
    AnnonceCardModel,
    "title" | "headline" | "excerpt" | "tags" | "niche" | "status" | "market" | "category"
  >,
  query: string,
) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const haystack = [
    annonce.title,
    annonce.headline,
    annonce.excerpt,
    annonce.niche,
    annonce.status,
    annonce.market,
    categoryName(annonce.category),
    ...annonce.tags,
  ]
    .join(" ")
    .toLowerCase();

  return normalized.split(/\s+/).every((word) => haystack.includes(word));
}

export function getRelatedAnnonces(annonce: Annonce, limit = 3) {
  const sameCategory = ANNONCES.filter(
    (item) => item.category === annonce.category && item.slug !== annonce.slug,
  );
  const others = ANNONCES.filter(
    (item) => item.category !== annonce.category && item.slug !== annonce.slug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function latestUpdatedAt(items: { updatedAt: string }[]) {
  return items.reduce((latest, item) => {
    return item.updatedAt > latest ? item.updatedAt : latest;
  }, items[0]?.updatedAt ?? "2026-12-16T08:00:00+01:00");
}

export function plainBlocks(
  blocks: { kind: string; text?: string; items?: string[] }[],
) {
  return blocks
    .map((block) => {
      if (block.kind === "list") return (block.items ?? []).join(" ");
      return block.text ?? "";
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isCategorySlug(value: string): value is CategorySlug {
  return (
    value === "nouveaux-sites-web" ||
    value === "comptes-instagram-marques" ||
    value === "nouveautes-seo-digital" ||
    value === "outils-ressources"
  );
}
