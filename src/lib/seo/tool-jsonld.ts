import { absoluteUrl } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";

export function toolPageJsonLd(input: {
  path: string;
  name: string;
  description: string;
  faqs?: { question: string; answer: string }[];
}) {
  const url = absoluteUrl(input.path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: input.name,
      description: input.description,
      inLanguage: "fr-MA",
      isPartOf: {
        "@type": "WebSite",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      },
    },
    {
      "@type": "BreadcrumbList",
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
          name: input.name,
          item: url,
        },
      ],
    },
  ];

  if (input.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: input.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
