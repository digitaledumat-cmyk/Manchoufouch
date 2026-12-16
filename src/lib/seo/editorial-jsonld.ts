import {
  categoryName,
  getAnnoncesByCategory,
  type Annonce,
  type Category,
} from "@/data/annonces";
import { plainBlocks } from "@/lib/annonces";
import { absoluteUrl } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    inLanguage: "fr-MA",
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_CONFIG.url}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function collectionPageJsonLd(category: Category) {
  const items = getAnnoncesByCategory(category.slug);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.h1,
    description: category.metaDescription,
    url: absoluteUrl(`/categorie/${category.slug}`),
    inLanguage: "fr-MA",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((annonce, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: annonce.title,
        url: absoluteUrl(`/annonce/${annonce.slug}`),
      })),
    },
  };
}

export function annonceJsonLd(annonce: Annonce) {
  const url = absoluteUrl(`/annonce/${annonce.slug}`);
  const logo = absoluteUrl(SITE_CONFIG.logoPath);
  const analyse = plainBlocks(annonce.analyse);
  const primaryLink = annonce.links[0];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: annonce.title,
        description: annonce.metaDescription,
        inLanguage: "fr-MA",
        datePublished: annonce.publishedAt,
        dateModified: annonce.updatedAt,
        articleSection: categoryName(annonce.category),
        keywords: annonce.tags.join(", "),
        url,
        mainEntityOfPage: url,
        image: absoluteUrl("/og-default.png"),
        author: {
          "@type": "Organization",
          name: "Rédaction Manchoufouch",
          url: SITE_CONFIG.url,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: {
            "@type": "ImageObject",
            url: logo,
          },
        },
      },
      {
        "@type": "Review",
        "@id": `${url}#review`,
        name: `Lecture éditoriale : ${annonce.subjectName}`,
        reviewBody: analyse,
        datePublished: annonce.publishedAt,
        inLanguage: "fr-MA",
        url,
        author: {
          "@type": "Organization",
          name: "Rédaction Manchoufouch",
          url: SITE_CONFIG.url,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        itemReviewed: {
          "@type": annonce.subjectType,
          name: annonce.subjectName,
          ...(primaryLink ? { url: primaryLink.href } : {}),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Accueil",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: categoryName(annonce.category),
            item: absoluteUrl(`/categorie/${annonce.category}`),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: annonce.headline,
            item: url,
          },
        ],
      },
    ],
  };
}
