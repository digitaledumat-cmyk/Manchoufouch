export type Cover = {
  src: string;
  alt: string;
};

const ANNONCE_COVERS: Record<string, Cover> = {
  onesim: {
    src: "/images/covers/onesim.jpg",
    alt: "Capture de la page d'accueil de onesim.vip, eSIM voyage mondiale",
  },
  nextech: {
    src: "/images/covers/nextech.jpg",
    alt: "Capture de la page d'accueil de nextech.ma, abonnement IPTV Maroc",
  },
  "kenza-pay": {
    src: "/images/covers/kenza-pay.jpg",
    alt: "Téléphone posé sur un bureau, écran de paiement visible",
  },
  "riad-atlas-direct": {
    src: "/images/covers/riad-atlas.jpg",
    alt: "Patio d'un riad, bassin et colonnes",
  },
  "nina-marche": {
    src: "/images/covers/nina-marche.jpg",
    alt: "Rayons d'une boutique de vêtements",
  },
  "atelier-zellige-casa": {
    src: "/images/covers/zellige.jpg",
    alt: "Fontaine en zellige et plâtre sculpté",
  },
  "nomad-coffee-gueliz": {
    src: "/images/covers/coffee.jpg",
    alt: "Tasse de café sur une table en bois",
  },
  "lina-argan-lab": {
    src: "/images/covers/argan.jpg",
    alt: "Flacons de soin alignés sur une table",
  },
  "ai-overviews-maroc": {
    src: "/images/covers/seo.png",
    alt: "Graphiques affichés sur un écran d'ordinateur",
  },
  "contenu-local-eeat": {
    src: "/images/covers/writing.jpg",
    alt: "Main qui écrit dans un carnet ouvert",
  },
  "qalam-briefs": {
    src: "/images/covers/notebook.jpg",
    alt: "Carnet, stylo et notes sur une table",
  },
  "radar-index": {
    src: "/images/covers/dashboard.jpg",
    alt: "Tableau de chiffres sur un écran",
  },
  "table-ain-diab": {
    src: "/images/covers/restaurant.jpg",
    alt: "Salle de restaurant dressée, tables et chaises",
  },
  "atelier-nord-conseil": {
    src: "/images/covers/office.jpg",
    alt: "Open space avec bureaux et lumière du jour",
  },
  "souk-radial-distribution": {
    src: "/images/covers/warehouse.jpg",
    alt: "Allée d'un entrepôt, cartons sur des rayonnages",
  },
  "ligne-atlas-emballage": {
    src: "/images/covers/factory.jpg",
    alt: "Atelier industriel, soudure sur une pièce métallique",
  },
};

const CATEGORY_COVERS: Record<string, Cover> = {
  "nouveaux-sites-web": ANNONCE_COVERS["kenza-pay"],
  "comptes-instagram-marques": ANNONCE_COVERS["nina-marche"],
  "nouveautes-seo-digital": ANNONCE_COVERS["ai-overviews-maroc"],
  restaurant: ANNONCE_COVERS["table-ain-diab"],
  entreprise: ANNONCE_COVERS["atelier-nord-conseil"],
  distribution: ANNONCE_COVERS["souk-radial-distribution"],
  fabrication: ANNONCE_COVERS["ligne-atlas-emballage"],
};

export const SERVICE_COVERS = {
  pharmacie: {
    src: "/images/covers/pharmacy.jpg",
    alt: "Gélules et flacon de médicament sur un plan de travail",
  },
  matchs: {
    src: "/images/covers/stadium.jpg",
    alt: "Stade de football plein, pelouse et tribunes",
  },
  tv: {
    src: "/images/covers/tv.jpg",
    alt: "Téléviseur allumé dans un salon",
  },
} as const;

export function coverForAnnonce(slug: string, category: string): Cover {
  return (
    ANNONCE_COVERS[slug] ??
    CATEGORY_COVERS[category] ?? {
      src: "/images/covers/office.jpg",
      alt: "Bureau de travail",
    }
  );
}

export function coverForCategory(slug: string): Cover {
  return (
    CATEGORY_COVERS[slug] ?? {
      src: "/images/covers/office.jpg",
      alt: "Bureau de travail",
    }
  );
}
