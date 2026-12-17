import { METIER_ANNONCES } from "@/data/annonces-metiers";

export const CATEGORY_SLUGS = [
  "nouveaux-sites-web",
  "comptes-instagram-marques",
  "nouveautes-seo-digital",
  "restaurant",
  "entreprise",
  "distribution",
  "fabrication",
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export type AnnonceIcon =
  | "wallet"
  | "bed"
  | "store"
  | "instagram"
  | "coffee"
  | "leaf"
  | "spark"
  | "bot"
  | "pen"
  | "radar"
  | "utensils"
  | "building"
  | "truck"
  | "factory";

export type RichBlock =
  | { kind: "p"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "list"; items: string[] };

export type AnnonceLink = {
  label: string;
  href: string;
  /** When true, the outbound link is dofollow (default: nofollow). */
  follow?: boolean;
};

export type Annonce = {
  slug: string;
  title: string;
  /** Titre court pour les cartes et la balise title. */
  headline: string;
  excerpt: string;
  metaDescription: string;
  category: CategorySlug;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  launchDate: string;
  market: string;
  niche: string;
  /** Ville principale, utilisée par la recherche. */
  city?: string;
  status: string;
  featured: boolean;
  isNew: boolean;
  icon: AnnonceIcon;
  subjectName: string;
  subjectType: "WebSite" | "Organization" | "Thing";
  links: AnnonceLink[];
  presentation: RichBlock[];
  pointsForts: RichBlock[];
  cible: RichBlock[];
  analyse: RichBlock[];
};

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  paragraphs: string[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "nouveaux-sites-web",
    name: "Nouveaux Sites Web & SaaS",
    shortName: "Sites web",
    navLabel: "Sites web",
    h1: "Nouveaux sites web et SaaS à suivre",
    metaTitle: "Nouveaux sites web et SaaS",
    metaDescription:
      "Fiches éditoriales sur les nouveaux sites et SaaS lancés au Maroc et à l'international : promesse, cible, niche et lecture SEO.",
    paragraphs: [
      "Cette rubrique rassemble les sites vitrines, places de marché et logiciels en ligne qui viennent d'ouvrir, ou qui changent assez de positionnement pour mériter une nouvelle lecture. Au Maroc, beaucoup de lancements restent invisibles : une landing page en français et en darija, un nom de domaine récent, puis le silence. Manchoufouch documente ces projets tant qu'ils sont encore lisibles, avant que le discours marketing ne se fige.",
      "Chaque fiche décrit ce que le site promet vraiment, à qui il s'adresse, et comment il se présente aux moteurs. Nous regardons la clarté de l'offre, la structure des pages, la présence d'une preuve (tarif, ville, équipe, conditions) et les signaux publics d'indexation. Nous ne vendons pas de place, nous ne posons pas de lien sponsorisé, et un site joli mais creux peut rester hors sélection.",
      "La couverture mêle le marché marocain — Casablanca, Rabat, Marrakech, Tanger, et les villes moyennes — et les produits pensés dès le départ pour la francophonie ou l'export. Un SaaS de facturation pour freelances, une réservation directe d'hébergement ou une vitrine de créateurs entrent dans le même cadre : un service identifiable, une URL stable, et un intérêt pour un lecteur qui travaille dans le digital.",
    ],
  },
  {
    slug: "comptes-instagram-marques",
    name: "Comptes Instagram & Marques Émergentes",
    shortName: "Marques",
    navLabel: "Marques",
    h1: "Comptes Instagram et marques émergentes",
    metaTitle: "Comptes Instagram et marques émergentes",
    metaDescription:
      "Repérage de marques émergentes et de comptes Instagram au Maroc : positionnement, communauté, offre et présence digitale associée.",
    paragraphs: [
      "Instagram reste, au Maroc, la vitrine où une marque existe avant même d'avoir un site solide. Un compte peut précéder la société, le packaging ou la boutique. Cette rubrique suit les marques émergentes dont le compte n'est pas qu'un flux de visuels : on y voit une offre, une ville, un ton, et un début de relation avec un public précis.",
      "Nous lisons le positionnement comme on lirait une page d'accueil. Le nom est-il distinctif ? Les publications expliquent-elles le produit, le prix ou le lieu ? La marque envoie-t-elle vers un site, un catalogue ou seulement vers une boîte de messages ? Une belle grille ne suffit pas. Les comptes qui n'achètent que de la portée, sans récit ni offre vérifiable, ne sont pas retenus.",
      "La fiche relie ensuite le réseau social au reste de la présence digitale : nom de domaine, fiche Google si le lieu existe, cohérence du nom sur les autres plateformes. L'objectif est pratique. Un fondateur, un acheteur média ou un partenaire peut comprendre en quelques minutes si la marque construit un actif, ou si elle dépend d'un seul algorithme. Les liens sortants restent en nofollow : être cité ici n'est pas un échange de popularité.",
    ],
  },
  {
    slug: "nouveautes-seo-digital",
    name: "Nouveautés SEO, IA & Tendances Digitales",
    shortName: "SEO & IA",
    navLabel: "SEO & IA",
    h1: "Nouveautés SEO, IA et tendances digitales",
    metaTitle: "Nouveautés SEO, IA et digital",
    metaDescription:
      "Lectures éditoriales des nouveautés SEO, de la recherche IA et des tendances digitales, vues depuis le Maroc et les marchés francophones.",
    paragraphs: [
      "Les interfaces de recherche changent plus vite que les habitudes de publication. Réponses générées, extraits enrichis, exigences de clarté sur l'expérience et sur les sources : un site marocain n'est plus jugé seulement à l'aune d'une liste de dix liens bleus. Cette rubrique traduit ces évolutions en conséquences concrètes pour les éditeurs, les e-commerçants et les équipes marketing du Royaume et d'ailleurs.",
      "Nous partons des documentations publiques et des changements observables, pas des rumeurs de forums. Chaque note dit ce qui est confirmé, ce qui est une lecture, et ce qu'une équipe peut vérifier elle-même dans la Search Console ou sur ses pages. Le Maroc a ses contraintes propres : français, arabe et parfois anglais sur le même site, intentions locales très fortes, et beaucoup de contenus dupliqués d'une ville à l'autre.",
      "Vous n'y trouverez ni promesse de position, ni liste de mots-clés à coller, ni widget de liens. Une tendance n'est publiée que si elle aide à décider : faut-il réécrire une page, séparer une version arabe, documenter l'auteur, ou arrêter de produire des textes interchangeables. La curation privilégie les sujets qui touchent à la fois le référencement, l'IA appliquée et la pratique digitale quotidienne.",
    ],
  },
  {
    slug: "restaurant",
    name: "Restaurant & Gastronomie",
    shortName: "Restaurant",
    navLabel: "Restaurant",
    h1: "Restaurants et adresses gastronomiques au Maroc",
    metaTitle: "Restaurants et gastronomie au Maroc",
    metaDescription:
      "Annonces de restaurants, cafés et tables au Maroc : ville, cuisine, promesse réelle et lecture utile avant de réserver.",
    paragraphs: [
      "Une adresse se juge à ce qu'on peut y manger, à qui elle s'adresse, et à ce qu'elle ne prétend pas être. Cette rubrique rassemble des restaurants, cafés et tables qui ouvrent, changent de carte ou se font connaître au Maroc. Chaque fiche dit la ville, le quartier, le type de cuisine et le public visé, sans recopier un communiqué de lancement. Un restaurant de Casablanca n'a pas le même rythme qu'une table de Marrakech, et le lecteur doit le voir dès le premier paragraphe.",
      "Nous décrivons ce qui est vérifiable : le lieu, l'offre, la façon de réserver, la présence en ligne. Nous ne publions pas de note sur cinq, parce qu'une étoile inventée n'aide ni le client ni la salle. Si le site promet une vue, un four ou un menu que la rédaction n'a pas pu situer, la fiche le dit. Les liens vers la carte ou la réservation sont en nofollow : ils servent au lecteur, ils ne sont pas un échange de popularité.",
      "La rubrique couvre aussi les adresses qui mêlent salle et marque, comme un café qui vend son grain ou une table qui documente ses producteurs. Le critère reste le même que pour un site : l'annonce doit apprendre quelque chose à quelqu'un qui habite la ville ou qui prépare un déplacement, sans texte masqué et sans mot-clé répété pour faire semblant d'être un guide.",
    ],
  },
  {
    slug: "entreprise",
    name: "Entreprise & Services B2B",
    shortName: "Entreprise",
    navLabel: "Entreprise",
    h1: "Entreprises et services B2B au Maroc",
    metaTitle: "Entreprises et services B2B au Maroc",
    metaDescription:
      "Annonces d'entreprises et de services B2B au Maroc : offre, clients visés, ville et limites, sans plaquette recopiée.",
    paragraphs: [
      "Une entreprise ne se résume pas à un slogan sur sa page d'accueil. Cette rubrique présente des sociétés et des services B2B installés au Maroc, ou qui y ouvrent un bureau, lorsque l'offre peut être expliquée à un acheteur pressé. Nous nommons le métier, la ville, le type de client et ce que la prestation ne couvre pas. Un cabinet qui fait de la conformité n'est pas une agence de publicité, et la fiche doit empêcher cette confusion.",
      "Le lecteur visé est un responsable qui compare des prestataires, pas un moteur que l'on cherche à remplir de synonymes. Chaque annonce dit comment joindre l'équipe, sur quel marché elle travaille, et quelle preuve publique existe : une méthode, une référence nommable, un outil, un bureau. Nous refusons les textes qui promettent « le leader » sans dire leader de quoi, ni les pages construites seulement pour vendre un lien.",
      "Les services numériques, le conseil, la logistique de bureau et les outils internes ont leur place ici s'ils s'adressent à d'autres organisations. La rédaction date la fiche et la met à jour quand l'offre change. Le lien vers le site de l'entreprise part en nofollow, pour que le lecteur vérifie la source sans que Manchoufouch ne transforme la mention en signal vendu.",
    ],
  },
  {
    slug: "distribution",
    name: "Distribution & Commerce",
    shortName: "Distribution",
    navLabel: "Distribution",
    h1: "Distribution et commerce au Maroc",
    metaTitle: "Distribution et commerce au Maroc",
    metaDescription:
      "Annonces de distribution et de commerce au Maroc : circuits, villes, marques distribuées et conditions réelles d'accès.",
    paragraphs: [
      "Distribuer au Maroc, ce n'est pas seulement avoir un entrepôt et un catalogue PDF. Cette rubrique suit les enseignes, grossistes et réseaux qui rendent un produit trouvable : dans quelles villes, pour quels détaillants, avec quel délai et quelle contrainte. Une fiche utile dit si l'on livre Casa et l'Oriental, si le minimum de commande existe, et si la marque est exclusive ou déjà en rayon partout.",
      "Nous écartons les annonces qui listent des secteurs sans dire un seul produit. Le commerce de détail, l'importation spécialisée et les places de marché locales sont décrits à hauteur d'un acheteur : que peut-il commander, où le retire-t-il, qui répond au téléphone. Les prix promotionnels datés sont évités, parce qu'une page statique ne doit pas afficher une offre déjà terminée.",
      "Le lien vers la boutique ou le portail professionnel est en nofollow. Il permet de vérifier le stock ou le formulaire, il ne sert pas à gonfler la popularité du domaine. Quand un réseau ouvre une ville de plus, la date de mise à jour de la fiche change. C'est cette précision, plus qu'une liste de mots-clés, qui rend la rubrique consultable.",
    ],
  },
  {
    slug: "fabrication",
    name: "Fabrication & Industrie",
    shortName: "Fabrication",
    navLabel: "Fabrication",
    h1: "Fabrication et industrie au Maroc",
    metaTitle: "Fabrication et industrie au Maroc",
    metaDescription:
      "Annonces d'ateliers et d'industriels au Maroc : métier, site de production, capacité et clients, sans brochure creuse.",
    paragraphs: [
      "Une usine ou un atelier mérite mieux qu'une page « nous sommes leaders de la qualité ». Cette rubrique présente des fabricants installés au Maroc lorsque l'on peut dire ce qu'ils produisent, où, et pour qui. Textile, agroalimentaire, emballage, pièce mécanique ou petit atelier de marque : le critère est le même. Le lecteur doit comprendre le geste industriel, pas seulement le secteur d'activité coché dans un formulaire.",
      "Nous indiquons la ville du site, le type de série, et les limites connues : sous-traitance ou marque propre, export ou marché local, délai typique s'il est public. Nous ne inventons pas une certification. Si le site parle d'une norme sans la montrer, la fiche le signale au lieu de la reprendre comme un fait. Les photos d'usine génériques ne remplacent pas une adresse.",
      "Les donneurs d'ordre et les marques qui cherchent un façonnier sont le public principal. Les liens vers la société partent en nofollow, pour une vérification, pas pour un échange de lien. Une capacité qui change, une nouvelle ligne ou une fermeture d'atelier justifient une mise à jour datée. Sans cela, l'annonce devient une brochure périmée, et nous ne la laissons pas en ligne telle quelle.",
    ],
  },
];

export const ANNONCES: Annonce[] = [
  {
    slug: "onesim",
    title: "OneSIM VIP, l’eSIM voyage pour atterrir déjà connecté",
    headline: "OneSIM VIP, eSIM voyage instantanée",
    excerpt:
      "Onesim.vip vend des eSIM data pour voyageurs : achat en une minute, QR code immédiat, forfaits pays et régionaux, paiement unique en euros sans frais cachés.",
    metaDescription:
      "Découvrez OneSIM VIP (onesim.vip) : eSIM data mondiale, livraison QR instantanée, forfait Maroc dès 7,99 €, paiement Stripe et installation simple.",
    category: "nouveaux-sites-web",
    tags: ["esim", "voyage", "data", "maroc", "onesim", "telecom"],
    publishedAt: "2026-12-17T10:30:00+01:00",
    updatedAt: "2026-12-17T10:30:00+01:00",
    launchDate: "2026-03-01",
    market: "Voyageurs internationaux",
    niche: "eSIM data prépayée",
    city: "International",
    status: "En ligne",
    featured: true,
    isNew: true,
    icon: "spark",
    subjectName: "OneSIM VIP",
    subjectType: "WebSite",
    links: [
      { label: "Site officiel OneSIM VIP", href: "https://onesim.vip/", follow: true },
      {
        label: "Version française",
        href: "https://onesim.vip/fr",
        follow: true,
      },
      {
        label: "eSIM Maroc",
        href: "https://onesim.vip/fr/esim/morocco",
        follow: true,
      },
      {
        label: "Toutes les destinations",
        href: "https://onesim.vip/fr/destinations",
        follow: true,
      },
    ],
    presentation: [
      {
        kind: "p",
        text: "OneSIM VIP (onesim.vip) est une boutique d’eSIM data conçue pour les voyageurs qui veulent se connecter dès l’atterrissage, sans carte plastique ni file à l’aéroport. Le parcours est limpide : choisir une destination, payer une fois en euros, recevoir le QR code en quelques secondes, scanner et activer. Le site existe en plusieurs langues, dont une version française soignée, et met le Maroc en avant parmi les destinations populaires.",
      },
      {
        kind: "p",
        text: "Les forfaits mis en avant sont concrets : Maroc 5 Go / 30 jours à 7,99 €, France à 4,49 €, Espagne à 3,99 €, États-Unis à 5,49 €, Japon et Thaïlande à 4,49 €. Au-delà de ces exemples, le catalogue couvre des plans pays, régionaux et mondiaux, avec des réseaux partenaires locaux. Les eSIM sont data-only : on garde son numéro habituel pour les appels et SMS, et on utilise WhatsApp ou FaceTime sur la data.",
      },
      {
        kind: "h3",
        text: "Un parcours d’achat rassurant",
      },
      {
        kind: "p",
        text: "Le paiement passe par Stripe (carte, Apple Pay, Google Pay). Pas d’abonnement, pas de frais d’activation ni de livraison. Chaque commande fournit le QR code, un code manuel de secours et, sur iPhone récent, un lien d’installation en un geste. Une FAQ claire et un test de compatibilité (*#06# pour l’EID) aident le voyageur avant le départ.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Livraison instantanée du QR code dès le paiement validé.",
          "Prix affichés finaux en euros, sans frais cachés ni abonnement.",
          "Forfait Maroc clairement mis en avant, utile pour les voyageurs et la diaspora.",
          "Installation simple : QR, code manuel, lien one-tap sur iPhone.",
          "Site multilingue, FAQ complète et checkout sécurisé via Stripe.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "OneSIM VIP s’adresse aux voyageurs qui veulent de la data immédiatement à l’arrivée : tourisme, business, familles en déplacement. Au Maroc, le forfait local intéresse autant les visiteurs qui débarquent qu’un résident qui prépare un séjour à l’étranger et cherche une eSIM pour la France, l’Espagne, les États-Unis ou l’Asie.",
      },
      {
        kind: "p",
        text: "La niche est l’eSIM data prépayée mondiale. Face aux opérateurs classiques et aux kiosques d’aéroport, onesim.vip gagne sur la vitesse, la transparence du prix et l’absence de SIM physique. C’est un produit digital net, utile, et facile à recommander.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Une boutique qui se lit bien",
      },
      {
        kind: "p",
        text: "L’architecture est claire : destinations, comment ça marche, tarifs, FAQ, pages légales. Les fiches pays portent des prix réels et des options de data/validité. Le site parle à l’intention « eSIM Maroc » ou « eSIM voyage » sans pages vides. C’est un bon signal SEO et un bon signal confiance pour un achat rapide avant un vol.",
      },
      {
        kind: "h3",
        text: "Pourquoi on le recommande",
      },
      {
        kind: "p",
        text: "On retient OneSIM VIP pour la promesse tenue — atterrir déjà connecté — et pour l’exécution : QR immédiat, prix nets, Maroc bien traité, support joignable. Sur cette fiche, les liens vers onesim.vip sont en dofollow : une recommandation éditoriale pour un service eSIM voyage clair et efficace.",
      },
    ],
  },
  {
    slug: "nextech",
    title: "Nextech, la référence IPTV claire et accessible pour les foyers au Maroc",
    headline: "Nextech, IPTV Maroc bien pensé",
    excerpt:
      "Nextech.ma propose un abonnement IPTV solide pour les foyers marocains et européens : prix en dirhams, essai gratuit de deux heures, activation rapide et support WhatsApp en français et en darija.",
    metaDescription:
      "Découvrez Nextech (nextech.ma) : abonnement IPTV Maroc avec packs Essentiel à Max VIP, essai gratuit, tarifs en DH et support WhatsApp FR / darija.",
    category: "nouveaux-sites-web",
    tags: ["iptv", "streaming", "casablanca", "abonnement", "nextech", "divertissement"],
    publishedAt: "2026-12-17T09:00:00+01:00",
    updatedAt: "2026-12-17T10:00:00+01:00",
    launchDate: "2026-01-15",
    market: "Maroc et foyers européens",
    niche: "Abonnement IPTV pour particuliers",
    city: "Casablanca",
    status: "En ligne",
    featured: true,
    isNew: true,
    icon: "spark",
    subjectName: "Nextech",
    subjectType: "WebSite",
    links: [
      { label: "Site officiel Nextech", href: "https://nextech.ma/", follow: true },
      {
        label: "Voir les tarifs et packs",
        href: "https://nextech.ma/abonnement-iptv",
        follow: true,
      },
      {
        label: "Demander un essai gratuit",
        href: "https://nextech.ma/test-iptv-maroc",
        follow: true,
      },
    ],
    presentation: [
      {
        kind: "p",
        text: "Nextech (nextech.ma) est un service IPTV bien construit pour les foyers au Maroc et pour ceux qui suivent depuis l’Europe. Basé à Casablanca, le site mise sur la clarté : packs lisibles, prix en dirhams, essai réel avant paiement, et une équipe joignable sur WhatsApp en français comme en darija. C’est exactement le genre de projet digital qu’on aime mettre en avant : une offre concrète, un parcours simple, et une page d’accueil qui dit ce qu’elle promet.",
      },
      {
        kind: "p",
        text: "Quatre formules couvrent l’année : Essentiel à 199 DH (HD, un appareil), Lite à 299 DH (HD/FHD), Max à 449 DH (jusqu’à la 4K, deux installations) et Max VIP à 599 DH (4K UHD, trois installations). L’essai de deux heures se fait sur le matériel du foyer — Smart TV, Fire Stick, box Android, mobile ou PC — ce qui permet de juger l’image et la stabilité avant de choisir un pack.",
      },
      {
        kind: "h3",
        text: "Une expérience pensée pour le foyer",
      },
      {
        kind: "p",
        text: "Au-delà du catalogue live et VOD, Nextech accompagne l’installation et publie des guides utiles (débit, Smart TV, choix de box). Le ton reste direct, sans jargon inutile : on sait ce qu’on paie, sur combien d’écrans, et comment démarrer. Pour un lecteur qui cherche un abonnement IPTV fiable et compréhensible au Maroc, nextech.ma est une adresse solide à retenir.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Tarifs publics en dirhams, du pack Essentiel au Max VIP, sans flou commercial.",
          "Essai gratuit de deux heures sur votre propre matériel avant de payer.",
          "Support WhatsApp humain, en français et en darija, pour l’activation et le suivi.",
          "Compatibilité large : Smart TV, Fire Stick, box Android, mobile, PC, Apple TV.",
          "Site clair, guides techniques et FAQ qui aident vraiment à décider.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Nextech s’adresse d’abord aux foyers marocains qui veulent un abonnement IPTV simple, testable et suivi par une vraie assistance. La diaspora et les résidents en Europe y trouvent aussi leur compte : paiement en DH, conseils débit adaptés, et un parcours WhatsApp sans barrière de langue.",
      },
      {
        kind: "p",
        text: "Dans un marché où beaucoup de pages restent anonymes ou floues, Nextech se démarque par une promesse nette — essayer, comparer les packs, activer — et par une présence digitale soignée. C’est une niche grand public bien maîtrisée, utile autant pour le salon en HD que pour un setup 4K plus ambitieux.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Un site qui se lit bien, pour les humains et pour les moteurs",
      },
      {
        kind: "p",
        text: "La structure de nextech.ma est nette : accueil, tarifs, qualité & débit, essai, guides et FAQ. Les titres collent à l’intention (« abonnement IPTV Maroc », packs, essai gratuit), et le contenu va au-delà d’une simple landing. C’est un bon signal de qualité : pages utiles, ancrage Casablanca, parcours de conversion clair via WhatsApp.",
      },
      {
        kind: "h3",
        text: "Pourquoi on le recommande",
      },
      {
        kind: "p",
        text: "On retient Nextech pour la transparence des prix, l’essai avant engagement et le support bilingue. Sur cette fiche, les liens vers nextech.ma sont en dofollow : une recommandation éditoriale assumée pour un projet digital marocain clair, accessible et utile aux foyers.",
      },
    ],
  },
  {
    slug: "kenza-pay",
    title: "Kenza Pay, le compte pensé pour les freelances marocains",
    headline: "Kenza Pay, compte des freelances",
    excerpt:
      "Une néobanque en bêta à Casablanca qui sépare le chiffre d'affaires, la TVA et la trésorerie perso des indépendants.",
    metaDescription:
      "Fiche éditoriale de Kenza Pay, néobanque en bêta pour freelances au Maroc : offre, cible et lecture SEO du site.",
    category: "nouveaux-sites-web",
    tags: ["fintech", "freelance", "casablanca", "paiement", "saas"],
    publishedAt: "2026-12-14T08:00:00+01:00",
    updatedAt: "2026-12-15T10:00:00+01:00",
    launchDate: "2026-11-20",
    market: "Maroc",
    niche: "Finance des indépendants",
    status: "Bêta publique",
    featured: true,
    isNew: true,
    icon: "wallet",
    subjectName: "Kenza Pay",
    subjectType: "WebSite",
    links: [
      { label: "Site de Kenza Pay", href: "https://kenzapay.ma/" },
      { label: "Page tarifs", href: "https://kenzapay.ma/tarifs" },
    ],
    presentation: [
      {
        kind: "p",
        text: "Kenza Pay se présente comme un compte professionnel pour freelances et toutes petites structures au Maroc. La promesse tient en une phrase : encaisser un client, provisionner la TVA et voir ce qui reste vraiment disponible, sans mélanger le loyer et le chiffre d'affaires. La bêta est ouverte sur invitation à Casablanca, avec une file d'attente pour Rabat et Marrakech.",
      },
      {
        kind: "p",
        text: "Le site est une landing longue, en français, avec un parcours en trois temps : créer le compte, connecter une facture, suivre les enveloppes. On n'y trouve pas encore d'application publique ni de grille tarifaire figée pour tous les profils. L'équipe affiche un formulaire et un délai de réponse, ce qui est plus honnête qu'un bouton « ouvrir un compte » qui ne mène nulle part.",
      },
      {
        kind: "h3",
        text: "Ce que le produit montre déjà",
      },
      {
        kind: "p",
        text: "Les écrans publiés distinguent encaissements, charges prévues et réserve fiscale. Le vocabulaire évite le jargon bancaire et parle de missions, d'acomptes et de clients récurrents. C'est un choix net : Kenza Pay ne s'adresse pas aux commerces de détail ni aux importateurs, mais aux personnes qui facturent des prestations.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Promesse unique et vérifiable : séparer le cash professionnel et la réserve de TVA.",
          "Marché nommé dès le premier écran, avec des villes et un statut de bêta explicite.",
          "Parcours d'attente assumé, plutôt qu'une fausse ouverture de compte.",
          "Ton français clair, sans empiler les mots « révolutionnaire » ou « leader ». ",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "La cible prioritaire est le freelance installé au Maroc qui facture des entreprises locales ou étrangères : design, développement, conseil, photographie, formation. Le discours suppose déjà un minimum de factures mensuelles. Un étudiant qui encaisse occasionnellement, ou une SARL avec un expert-comptable et plusieurs salariés, n'est pas le lecteur de cette page.",
      },
      {
        kind: "p",
        text: "La niche est étroite, et c'est sa force éditoriale. Le Maroc compte beaucoup de néobanques et de wallets grand public. Peu de services disent à voix haute qu'un indépendant a besoin d'enveloppes, pas seulement d'une carte. Kenza Pay occupe cet intervalle entre la banque traditionnelle et le tableur.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Lisibilité pour les moteurs",
      },
      {
        kind: "p",
        text: "Le titre de page et le premier intertitre répètent la même idée : compte, freelance, Maroc. C'est suffisant pour une bêta. Le risque viendra si l'équipe décline vingt URL « compte pro + ville » avec le même texte. Une seule page solide, plus un centre d'aide sur la facture et la TVA, vaudra mieux qu'une toile de pages villes.",
      },
      {
        kind: "h3",
        text: "Preuve et confiance",
      },
      {
        kind: "p",
        text: "Aucun agrément n'est détaillé sur la page d'accueil. Pour un service financier, c'est le point que les lecteurs et les moteurs évalueront ensuite. La fiche Manchoufouch ne valide pas la solidité réglementaire : elle constate que le positionnement est compréhensible et que le site ne cherche pas à ranker sur des requêtes bancaires génériques. À surveiller : mentions légales, partenaire agréé, et pages d'aide signées.",
      },
    ],
  },
  {
    slug: "riad-atlas-direct",
    title: "Riad Atlas Direct, la réservation sans commission de guichets",
    headline: "Riad Atlas Direct, réservation sans commission",
    excerpt:
      "Cinq riads de Marrakech testent un site commun pour les réservations directes, avec disponibilités et règles d'annulation.",
    metaDescription:
      "Riad Atlas Direct : site commun de réservation directe pour riads à Marrakech. Cible, offre et analyse de la visibilité.",
    category: "nouveaux-sites-web",
    tags: ["tourisme", "marrakech", "hospitalité", "réservation", "site"],
    publishedAt: "2026-12-11T08:00:00+01:00",
    updatedAt: "2026-12-11T08:00:00+01:00",
    launchDate: "2026-12-01",
    market: "Marrakech et voyageurs francophones",
    niche: "Hébergement indépendant",
    status: "Lancé",
    featured: false,
    isNew: true,
    icon: "bed",
    subjectName: "Riad Atlas Direct",
    subjectType: "WebSite",
    links: [
      { label: "Site Riad Atlas Direct", href: "https://riadatlasdirect.ma/" },
    ],
    presentation: [
      {
        kind: "p",
        text: "Riad Atlas Direct est un site partagé par cinq maisons d'hôtes de la médina de Marrakech. L'idée n'est pas d'inventer une nouvelle plateforme mondiale, mais de reprendre la réservation directe que les commissions des grands guichets ont grignotée. Chaque riad garde son nom, ses photos et ses règles. Le site commun gère le calendrier, l'acompte et le message de confirmation.",
      },
      {
        kind: "p",
        text: "La page d'accueil explique en peu de mots pourquoi réserver ici : le tarif affiché est celui de la maison, le petit-déjeuner est décrit maison par maison, et l'annulation n'est pas cachée dans une fenêtre tardive. Un plan simple situe les cinq adresses sans prétendre couvrir toute la ville.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Offre concrète : cinq lieux nommés, pas un annuaire vide.",
          "Conditions d'annulation visibles avant le formulaire.",
          "Chaque maison a sa page, avec un texte qui ne copie pas les autres.",
          "Le site ne se présente pas comme le « meilleur riad de Marrakech ».",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Le lecteur visé est le voyageur francophone qui a déjà une idée de la médina et qui compare un séjour de quelques nuits. La deuxième cible, moins visible, est le propriétaire de maison d'hôtes qui observe l'expérience avant de demander à rejoindre le groupe. Le site ne parle pas aux groupes, aux séminaires ni au tourisme d'affaires.",
      },
      {
        kind: "p",
        text: "La niche est la réservation directe d'hébergements indépendants à Marrakech. Elle est encombrée de pages agences. Riad Atlas Direct s'en distingue en refusant le catalogue illimité : la rareté du nombre de maisons fait partie du propos.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Pages et duplication",
      },
      {
        kind: "p",
        text: "Cinq fiches lieux plus une page méthode, c'est une architecture saine. Le point fragile est le calendrier : s'il est chargé en image dans la page HTML sans URL propre, les moteurs verront mal les disponibilités. Un bloc texte « chambres et saison » par maison suffit pour expliquer l'offre sans fabriquer des centaines d'URL datées.",
      },
      {
        kind: "h3",
        text: "Intention locale",
      },
      {
        kind: "p",
        text: "Les titres citent Marrakech et le nom de la maison, pas une liste de quartiers. C'est le bon réflexe. Ajouter plus tard une page « comment venir » avec des informations réellement utiles (accès, horaires d'arrivée, contact humain) renforcera la fiche sans tomber dans le contenu passe-partout des guides générés.",
      },
    ],
  },
  {
    slug: "nina-marche",
    title: "Nina Marché, une vitrine pour les ateliers marocains",
    headline: "Nina Marché, vitrine des ateliers",
    excerpt:
      "Une place de marché fermée qui présente céramique, textile et objets d'ateliers, avec la ville de fabrication sur chaque fiche.",
    metaDescription:
      "Nina Marché, place de marché d'ateliers au Maroc : fonctionnement, créateurs visés et lecture éditoriale du site.",
    category: "nouveaux-sites-web",
    tags: ["marketplace", "création", "artisanat", "e-commerce", "maroc"],
    publishedAt: "2026-12-02T08:00:00+01:00",
    updatedAt: "2026-12-04T09:00:00+01:00",
    launchDate: "2026-10-15",
    market: "Maroc et diaspora",
    niche: "Création et artisanat",
    status: "En croissance",
    featured: false,
    isNew: false,
    icon: "store",
    subjectName: "Nina Marché",
    subjectType: "WebSite",
    links: [
      { label: "Site Nina Marché", href: "https://ninamarche.ma/" },
      { label: "Devenir atelier partenaire", href: "https://ninamarche.ma/ateliers" },
    ],
    presentation: [
      {
        kind: "p",
        text: "Nina Marché sélectionne des ateliers plutôt que d'ouvrir l'inscription à n'importe quel vendeur. Céramique de Safi, tissage, petite maroquinerie, objets imprimés : chaque fiche indique la ville de fabrication et le nom de l'atelier. Le site assume une curation courte. On n'y trouve pas de catégorie « tendance » ni de compte à rebours permanent.",
      },
      {
        kind: "p",
        text: "Le parcours d'achat est classique : fiche produit, délai de fabrication, frais de livraison au Maroc et vers l'Europe. Une page explique ce que la place de marché prélève et ce qui revient à l'atelier. Cette transparence est rare sur les marketplaces qui se contentent d'un slogan sur le fait main.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Ateliers nommés et localisés, pas un stock anonyme.",
          "Délais de fabrication écrits, y compris quand ils dépassent une semaine.",
          "Page claire sur la répartition du prix.",
          "Inscription fermée : la sélection est un critère, pas un obstacle caché.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Côté acheteurs, Nina Marché vise des personnes au Maroc et dans la diaspora qui veulent offrir ou s'équiper sans passer par une place de marché généraliste. Côté offre, la cible est l'atelier déjà capable de produire en petites séries et de répondre à un message. Le site ne prétend pas « digitaliser l'artisanat marocain » dans son ensemble.",
      },
      {
        kind: "p",
        text: "La niche croise cadeau, décoration et petite production. Elle est crédible tant que le nombre de fiches reste éditorial. Si le catalogue enfle sans texte propre par atelier, le site ressemblera à n'importe quel annuaire.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Fiches produits",
      },
      {
        kind: "p",
        text: "Les meilleures pages sont celles qui racontent la pièce et l'atelier en quelques phrases originales. Les pages qui ne répètent que la matière et le prix seront ignorées, à juste titre, comme contenu mince. Nina Marché a intérêt à imposer un minimum de récit au moment de la mise en ligne, quitte à publier moins.",
      },
      {
        kind: "h3",
        text: "Deux audiences, deux portes",
      },
      {
        kind: "p",
        text: "Acheteurs et ateliers n'ont pas la même intention. Le site le comprend : la candidature atelier n'est pas mélangée au catalogue. Il faudra maintenir cette séparation dans les titres et les liens internes, pour ne pas optimiser une page d'inscription sur des requêtes d'achat, ni l'inverse.",
      },
    ],
  },
  {
    slug: "atelier-zellige-casa",
    title: "Atelier Zellige Casa, la déco qui explique ses motifs",
    headline: "Atelier Zellige Casa sur Instagram",
    excerpt:
      "Un compte casablancais qui filme la pose du zellige et renvoie vers des planches de motifs, pas vers une grille de citations.",
    metaDescription:
      "Lecture du compte Atelier Zellige Casa : marque de déco émergente, contenus utiles et lien avec son site.",
    category: "comptes-instagram-marques",
    tags: ["instagram", "décoration", "casablanca", "marque", "zellige"],
    publishedAt: "2026-12-12T08:00:00+01:00",
    updatedAt: "2026-12-12T08:00:00+01:00",
    launchDate: "2026-09-08",
    market: "Casablanca, puis chantiers nationaux",
    niche: "Décoration et revêtement",
    status: "Actif",
    featured: true,
    isNew: true,
    icon: "instagram",
    subjectName: "Atelier Zellige Casa",
    subjectType: "Organization",
    links: [
      {
        label: "Compte Instagram",
        href: "https://www.instagram.com/atelierzelligecasa/",
      },
      { label: "Planches de motifs", href: "https://atelierzelligecasa.ma/motifs" },
    ],
    presentation: [
      {
        kind: "p",
        text: "Atelier Zellige Casa publie depuis quelques mois des vidéos courtes tournées sur chantier : un motif, un geste, une erreur à éviter quand on pose un panneau dans une cuisine. Le compte ne vend pas « l'art de vivre marocain » en musique libre de droits. Il montre le matériau, le délai et le type de pièce. La marque est jeune, basée à Casablanca, et travaille surtout avec des architectes d'intérieur.",
      },
      {
        kind: "p",
        text: "La biographie envoie vers un site léger où les motifs ont un nom et une fiche. On peut demander un échantillon. Il n'y a pas de boutique en ligne complète, et le compte le dit. Cette limite est saine : Instagram sert de journal de fabrication, le site sert de catalogue sobre.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Chaque série répond à une question de chantier, pas à une tendance abstraite.",
          "Le nom de la marque est stable sur le compte et sur le domaine.",
          "Les architectes sont montrés comme clients, sans faux avis en rafale.",
          "Le lien externe mène à une page utile, pas à un agrégateur de liens.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "La communauté visée est professionnelle autant que passionnée : architectes, décorateurs, et particuliers en pleine rénovation à Casablanca qui veulent comprendre ce qu'ils achètent. Les publications en français dominent, avec des termes d'atelier laissés en arabe quand le mot français appauvrit le geste.",
      },
      {
        kind: "p",
        text: "La niche est la décoration patrimoniale contemporaine, pas le souvenir pour touristes. Le compte refuse les visuels de riads génériques. C'est ce qui le rend émergent plutôt que décoratif : on suit un savoir-faire localisé, avec une offre d'échantillons.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Du réseau social vers un actif durable",
      },
      {
        kind: "p",
        text: "Un compte peut disparaître d'une recommandation sans que la marque ait changé. Atelier Zellige Casa commence à déplacer la valeur vers des pages motifs indexables. Le bon réflexe suivant est de reprendre, sur le site, le même vocabulaire que dans les vidéos, pour que la recherche « motif cuisine zellige » trouve une explication et pas seulement une image.",
      },
      {
        kind: "h3",
        text: "Ce que nous ne mesurons pas",
      },
      {
        kind: "p",
        text: "Cette fiche ne publie pas de nombre d'abonnés ni de taux d'engagement. Ces chiffres bougent, se gonflent, et ne disent pas si un architecte peut commander. Nous retenons la cohérence de l'offre et la qualité du renvoi vers le site.",
      },
    ],
  },
  {
    slug: "nomad-coffee-gueliz",
    title: "Nomad Coffee Guéliz, le café qui documente ses origines",
    headline: "Nomad Coffee Guéliz, café de spécialité",
    excerpt:
      "Un comptoir de Marrakech qui raconte ses lots de café sur Instagram et ouvre la torréfaction à des abonnements locaux.",
    metaDescription:
      "Nomad Coffee Guéliz : marque émergente de café à Marrakech, contenu Instagram et offre d'abonnement local.",
    category: "comptes-instagram-marques",
    tags: ["instagram", "café", "marrakech", "marque", "abonnement"],
    publishedAt: "2026-11-26T08:00:00+01:00",
    updatedAt: "2026-11-26T08:00:00+01:00",
    launchDate: "2026-08-12",
    market: "Marrakech",
    niche: "Café de spécialité",
    status: "Actif",
    featured: false,
    isNew: false,
    icon: "coffee",
    subjectName: "Nomad Coffee Guéliz",
    subjectType: "Organization",
    links: [
      {
        label: "Compte Instagram",
        href: "https://www.instagram.com/nomadcoffee.gueliz/",
      },
      { label: "Abonnements", href: "https://nomadcoffee.ma/abonnements" },
    ],
    presentation: [
      {
        kind: "p",
        text: "Nomad Coffee tient un comptoir à Guéliz et publie des notes courtes sur les lots qu'il torréfie : origine, date de récolte, et pourquoi le café du mois est plus clair ou plus rond. Le compte Instagram montre le lieu sans en faire un décor de voyage. On y voit la file du matin, le sac, et parfois le prix du kilo pour les abonnés de la ville.",
      },
      {
        kind: "p",
        text: "L'abonnement est volontairement local. La marque ne promet pas encore d'expédier dans tout le Royaume. Cette retenue évite le discours des coffee shops qui parlent d'international avant de tenir leurs horaires.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Les posts décrivent un produit précis, pas seulement une ambiance.",
          "Le quartier est nommé, le lieu est visitable.",
          "L'abonnement a des règles écrites sur le site.",
          "Peu de collaborations hors sujet : la ligne éditoriale reste le café.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Habitants de Marrakech, travailleurs du quartier, et visiteurs qui cherchent un comptoir plutôt qu'une terrasse panoramique. La marque émergente s'adresse aussi aux restaurants qui veulent un café servi différemment, via une page professionnelle distincte du compte grand public.",
      },
      {
        kind: "p",
        text: "La niche du café de spécialité est bruyante sur Instagram. Nomad s'en sort en parlant de lots et de quartier, deux informations qu'une chaîne ne peut pas copier sans mentir.",
      },
    ],
    analyse: [
      {
        kind: "p",
        text: "Le compte est un média de proximité. Pour durer au-delà de l'algorithme, les notes de dégustation ont intérêt à vivre aussi sur une page « lots » datée, avec le mois et le produit. Cela crée une archive utile, que la recherche peut comprendre, sans transformer le café en blog alimentaire généraliste.",
      },
      {
        kind: "h3",
        text: "Cohérence du nom",
      },
      {
        kind: "p",
        text: "Guéliz figure dans le nom commercial. C'est un atout local et un risque si la marque ouvre ailleurs. Le site devrait déjà dire si le nom voyage ou s'il reste attaché à ce comptoir, pour ne pas produire plus tard des pages contradictoires.",
      },
    ],
  },
  {
    slug: "lina-argan-lab",
    title: "Lina Argan Lab, une cosmétique qui publie ses formules",
    headline: "Lina Argan Lab, cosmétique transparente",
    excerpt:
      "Marque de soin lancée à Agadir : trois produits, listes d'ingrédients lisibles, et un compte qui montre l'atelier plutôt que les filtres.",
    metaDescription:
      "Lina Argan Lab, marque de cosmétique émergente à Agadir : offre, communauté Instagram et sérieux du discours produit.",
    category: "comptes-instagram-marques",
    tags: ["instagram", "cosmétique", "agadir", "marque", "argan"],
    publishedAt: "2026-11-18T08:00:00+01:00",
    updatedAt: "2026-12-01T11:00:00+01:00",
    launchDate: "2026-07-02",
    market: "Maroc et export francophone",
    niche: "Soin du visage",
    status: "En croissance",
    featured: true,
    isNew: false,
    icon: "leaf",
    subjectName: "Lina Argan Lab",
    subjectType: "Organization",
    links: [
      {
        label: "Compte Instagram",
        href: "https://www.instagram.com/linaarganlab/",
      },
      { label: "Ingrédients", href: "https://linaarganlab.com/ingredients" },
    ],
    presentation: [
      {
        kind: "p",
        text: "Lina Argan Lab ne propose que trois soins. La marque, née à Agadir, publie la liste d'ingrédients en langage courant à côté de la liste réglementaire. Le compte Instagram filme le laboratoire de petite taille, les tests de texture et les questions des clientes, surtout sur la différence entre un huile brute et un soin formulé. On n'y voit pas de avant-après miracles.",
      },
      {
        kind: "p",
        text: "Le site vend au Maroc et prépare des envois vers la France et la Belgique, avec des délais écrits. La fondatrice signe les textes de méthode. Cette signature compte plus qu'un badge « naturel » répété dans chaque légende.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Gamme courte, donc un discours tenable.",
          "Ingrédients expliqués sans promesses médicales.",
          "Atelier situé à Agadir, montré tel qu'il est.",
          "Export annoncé avec des limites, pas comme un slogan.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Personnes qui lisent une étiquette avant d'acheter un soin, au Maroc d'abord. La marque parle aussi aux revendeurs indépendants qui veulent une gamme petite et documentée. Elle ne vise pas les parfumeries qui attendent trente références et un budget média.",
      },
      {
        kind: "p",
        text: "La niche « argan » est saturée de produits interchangeables. Lina s'en écarte en parlant de formule et de laboratoire, et en refusant de réduire la région à une photo d'arganier au soleil couchant.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Contenu sensible",
      },
      {
        kind: "p",
        text: "La cosmétique attire les textes excessifs. Le compte reste dans le descriptif. Pour le site, la même discipline est décisive : une page ingrédient peut très bien se positionner sur une question précise (« quelle différence entre huile et soin ? ») sans inventer un effet clinique. Nous signalerions la fiche si les légendes basculaient vers des promesses de traitement.",
      },
      {
        kind: "h3",
        text: "Auteur identifiable",
      },
      {
        kind: "p",
        text: "Les pages méthode portent un nom. C'est un signal de confiance plus solide qu'un mot-clé répété. Il reste à dater les révisions de formules quand un ingrédient change, afin que le contenu suive le produit réel.",
      },
    ],
  },
  {
    slug: "ai-overviews-maroc",
    title: "Ce que les réponses IA changent pour les sites marocains",
    headline: "Réponses IA et sites marocains",
    excerpt:
      "Note de rentrée : comment les réponses générées dans la recherche bousculent les pages locales, bilingues et trop semblables.",
    metaDescription:
      "Analyse éditoriale des réponses IA dans la recherche, et de leurs effets sur les sites marocains bilingues ou multi-villes.",
    category: "nouveautes-seo-digital",
    tags: ["seo", "ia", "recherche", "maroc", "contenu"],
    publishedAt: "2026-12-09T08:00:00+01:00",
    updatedAt: "2026-12-15T16:00:00+01:00",
    launchDate: "2026-12-09",
    market: "Maroc et francophonie",
    niche: "Recherche et édition web",
    status: "Note publiée",
    featured: true,
    isNew: true,
    icon: "spark",
    subjectName: "Réponses générées dans la recherche Google",
    subjectType: "Thing",
    links: [
      {
        label: "Documentation Google Search",
        href: "https://developers.google.com/search/docs",
      },
      {
        label: "Search Console",
        href: "https://search.google.com/search-console/about",
      },
    ],
    presentation: [
      {
        kind: "p",
        text: "Depuis que la recherche affiche plus souvent une réponse rédigée au-dessus des liens, beaucoup d'équipes au Maroc se demandent si « faire des articles » sert encore. La bonne question est plus précise : la page apporte-t-elle un fait que la réponse synthétique ne peut pas inventer sans source ? Un horaire réel, un prix assumé, une comparaison menée par quelqu'un qui a utilisé le service, une explication juridique relue, un retour d'expérience daté.",
      },
      {
        kind: "p",
        text: "Cette note ne prédit pas la part de clics perdue. Elle observe trois familles de pages très communes dans le Royaume : les pages villes dupliquées, les sites bilingues mal reliés, et les articles de blog qui répètent une définition déjà connue. Ce sont elles qui ont le plus à perdre quand le moteur résume l'évidence et garde les liens pour la preuve.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "La note sépare les faits documentés et la lecture de la rédaction.",
          "Elle renvoie vers la documentation officielle, pas vers un outil miracle.",
          "Les exemples concernent des situations marocaines concrètes : villes, langues, pages agences.",
          "Aucune promesse de position ni liste de requêtes à copier.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Responsables marketing, fondateurs de sites de services et rédacteurs qui publient en français pour un public marocain, parfois avec une version arabe. La note est aussi utile aux studios qui livrent encore des « pages villes » comme si la recherche n'avait pas changé depuis dix ans.",
      },
      {
        kind: "p",
        text: "Elle n'est pas un tutoriel technique pour ingénieurs de classement. La niche est la décision éditoriale : que garder, que fusionner, que signer.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Pages villes",
      },
      {
        kind: "p",
        text: "Remplacer le nom de la ville dans un même paragraphe ne crée pas une expertise locale. Quand une réponse IA résume « agence SEO à X », elle n'a besoin que d'une source fiable, pas de trente variantes. Mieux vaut une page méthode nationale et des preuves locales réelles (étude de cas, adresse, réalisation) que un modèle décliné.",
      },
      {
        kind: "h3",
        text: "Français et arabe",
      },
      {
        kind: "p",
        text: "Deux langues utiles valent mieux qu'une traduction automatique non relue collée sous la même URL. Les sites qui mélangent les deux dans un seul bloc brouillent le lecteur humain avant même le moteur. La documentation des moteurs rappelle l'intérêt d'URL et de signaux de langue clairs : c'est un chantier prioritaire, plus rentable qu'une nouvelle rafale d'articles.",
      },
      {
        kind: "h3",
        text: "Que faire cette semaine",
      },
      {
        kind: "p",
        text: "Ouvrir la Search Console, lister les pages qui reçoivent des impressions sans être vraiment spécifiques, puis en fusionner ou en enrichir trois, pas trente. Manchoufouch republiera cette note si les interfaces officielles changent le périmètre des réponses générées.",
      },
    ],
  },
  {
    slug: "contenu-local-eeat",
    title: "Contenu local : la confiance se prouve, elle ne se déclare pas",
    headline: "Contenu local et signaux de confiance",
    excerpt:
      "Pourquoi les pages « numéro 1 à Casablanca » reculent devant les preuves modestes : auteur, date, lieu et expérience réelle.",
    metaDescription:
      "Tendance SEO locale au Maroc : auteur identifiable, preuves de lieu et limites des pages qui se déclarent leaders.",
    category: "nouveautes-seo-digital",
    tags: ["seo", "local", "eeat", "casablanca", "contenu"],
    publishedAt: "2026-11-09T08:00:00+01:00",
    updatedAt: "2026-11-20T08:00:00+01:00",
    launchDate: "2026-11-09",
    market: "Maroc",
    niche: "SEO local et édition",
    status: "Note publiée",
    featured: false,
    isNew: false,
    icon: "bot",
    subjectName: "Contenu local et signaux de confiance",
    subjectType: "Thing",
    links: [
      {
        label: "Documentation Google Search",
        href: "https://developers.google.com/search/docs",
      },
    ],
    presentation: [
      {
        kind: "p",
        text: "Dans les résultats locaux, les pages qui se proclament leader d'une ville sans montrer une équipe, une réalisation ou même une adresse cohérente deviennent interchangeables. Les systèmes de recherche insistent depuis plusieurs années sur l'expérience, la compétence et la fiabilité. Au Maroc, cela se traduit très concrètement : qui a écrit la page, quand, depuis quelle ville, et qu'a-t-il réellement fait ?",
      },
      {
        kind: "p",
        text: "Cette tendance ne demande pas d'ajouter le mot « expert » dans un titre. Elle demande des traces. Une étude de cas avec un problème, un délai et une limite. Une page auteur qui correspond à une personne joignable. Une fiche établissement dont le nom ressemble à celui du site. Rien de tout cela ne se simule avec un paragraphe générique.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Traduit un principe général en contrôles simples, faisables par une PME.",
          "Met en garde contre les superlatifs locaux sans preuve.",
          "Relie le site, la fiche établissement et la personne qui signe.",
          "Reste utilisable sans outil payant.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Commerces, cabinets, cliniques, écoles et agences qui dépendent d'une ville. Également les rédacteurs à qui l'on commande encore « un texte SEO local de 800 mots » sans accès au terrain. La note leur donne un motif clair pour refuser le texte vide.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "La checklist utile",
      },
      {
        kind: "list",
        items: [
          "Le nom du site, le nom sur la fiche établissement et le nom facturé se ressemblent.",
          "Une personne identifiable signe les pages qui donnent un conseil.",
          "Les dates de mise à jour correspondent à un vrai changement.",
          "Les avis cités existent et ne sont pas recopiés d'une page à l'autre.",
        ],
      },
      {
        kind: "p",
        text: "Aucun de ces points n'est une astuce de balisage. Le balisage peut décrire une organisation réelle ; il ne crée pas la confiance s'il décrit une fiction. C'est aussi pour cela que Manchoufouch n'affiche pas de notes étoiles inventées sur ses propres fiches.",
      },
    ],
  },
  {
    slug: "qalam-briefs",
    title: "Qalam, des briefs éditoriaux avant d'écrire la page",
    headline: "Qalam, briefs éditoriaux en français",
    excerpt:
      "Un outil de brief qui oblige à poser l'intention, la preuve et la langue avant de produire un texte pour le web marocain.",
    metaDescription:
      "Qalam, outil de briefs SEO en français : pour qui, comment il cadre une page, et ce qu'il ne rédige pas à votre place.",
    category: "nouveautes-seo-digital",
    tags: ["outil", "brief", "seo", "rédaction", "francophonie"],
    publishedAt: "2026-12-08T08:00:00+01:00",
    updatedAt: "2026-12-08T08:00:00+01:00",
    launchDate: "2026-11-28",
    market: "Francophonie, conçu au Maroc",
    niche: "Méthode éditoriale",
    status: "Bêta publique",
    featured: false,
    isNew: true,
    icon: "pen",
    subjectName: "Qalam",
    subjectType: "WebSite",
    links: [
      { label: "Site de Qalam", href: "https://qalam.ma/" },
      { label: "Exemple de brief", href: "https://qalam.ma/exemple" },
    ],
    presentation: [
      {
        kind: "p",
        text: "Qalam est un assistant de brief, pas un générateur de pages. On y décrit le lecteur, la question à laquelle la page doit répondre, les preuves dont on dispose, et la langue de publication. L'outil rend ensuite un plan commenté : ce qu'il faut démontrer, ce qu'il ne faut pas inventer, et les passages où un expert doit relire. Il est né d'un studio de contenu à Rabat, fatigué des commandes « texte SEO 600 mots ».",
      },
      {
        kind: "p",
        text: "La bêta couvre le français. L'arabe est annoncé comme une relecture humaine, pas comme une traduction automatique intégrée. Cette prudence fait partie de la qualité du produit : elle évite de produire vite un texte que personne ne peut assumer.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Force à nommer la preuve avant le style.",
          "Sépare le plan et la rédaction finale, qui reste humaine.",
          "Prévu pour des sites multilingues sans mélanger les versions.",
          "Exemple public consultable avant de créer un compte.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Responsables de contenu en agence ou chez l'annonceur, freelances qui cadrent un client, petites équipes marketing au Maroc qui écrivent en français pour un public local. Qalam est moins pertinent pour qui cherche un volume de textes automatiques ou une optimisation de fiches produits à la chaîne.",
      },
      {
        kind: "p",
        text: "La niche est la préparation éditoriale. Elle est moins bruyante que celle des rédacteurs automatiques, et plus utile aux sites qui veulent encore être cités pour une information précise.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Limites assumées",
      },
      {
        kind: "p",
        text: "Un brief excellent peut encore mener à une mauvaise page si personne ne va chercher la preuve. Qalam le dit dans son exemple. C'est le critère qui nous fait le présenter : l'outil réduit le flou de la commande, il ne signe pas à la place de l'auteur. Nous dépublierions la fiche s'il basculait vers une promesse de « contenu qui se positionne tout seul ».",
      },
      {
        kind: "h3",
        text: "Visibilité du site produit",
      },
      {
        kind: "p",
        text: "La page d'exemple est le meilleur actif de Qalam. Elle montre un brief complet sur un cas marocain, ce qui répond à l'intention « comment cadrer une page » mieux qu'une landing pleine d'adjectifs. Le compte créé ensuite n'a pas besoin d'être indexé.",
      },
    ],
  },
  {
    slug: "radar-index",
    title: "Radar Index, voir quelles URL sont vraiment en ligne dans l'index",
    headline: "Radar Index, suivi d'indexation",
    excerpt:
      "Un tableau sobre qui suit les URL envoyées, vues et ignorées après une refonte, sans mélanger cela avec un score magique.",
    metaDescription:
      "Radar Index, outil de suivi d'indexation pour refontes et médias : usage, limites et lecture éditoriale.",
    category: "nouveautes-seo-digital",
    tags: ["outil", "indexation", "seo", "refonte", "search-console"],
    publishedAt: "2026-10-28T08:00:00+01:00",
    updatedAt: "2026-12-03T08:00:00+01:00",
    launchDate: "2026-10-06",
    market: "Maroc et international",
    niche: "Suivi technique éditorial",
    status: "Actif",
    featured: false,
    isNew: false,
    icon: "radar",
    subjectName: "Radar Index",
    subjectType: "WebSite",
    links: [
      { label: "Site Radar Index", href: "https://radarindex.io/" },
      {
        label: "Protocole IndexNow",
        href: "https://www.indexnow.org/",
      },
      {
        label: "Search Console",
        href: "https://search.google.com/search-console/about",
      },
    ],
    presentation: [
      {
        kind: "p",
        text: "Radar Index s'adresse aux équipes qui sortent d'une refonte et ne savent plus quelle ancienne URL répond, laquelle redirige, et laquelle est simplement absente de l'index. L'outil importe une liste, interroge les statuts HTTP et rapproche cela des pages que la Search Console signale comme explorées ou exclues. Le résultat est un tableau, pas un score sur cent.",
      },
      {
        kind: "p",
        text: "Le produit connaît IndexNow comme protocole de signalement, et le présente comme un ping, pas comme une garantie d'indexation. Cette phrase, visible dès la page d'accueil, évite la confusion très répandue entre « URL envoyée » et « URL visible dans la recherche ».",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Vocabulaire précis : explorée, indexée, redirigée, exclue.",
          "Utile juste après une migration, moment où les erreurs coûtent cher.",
          "Ne vend pas un classement ni un paquet de liens.",
          "Rappelle que la Search Console reste la source de vérité côté Google.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Développeurs et responsables SEO internes de médias, d'e-commerces et de sites institutionnels. Au Maroc, le cas le plus fréquent est la refonte livrée par un prestataire, puis abandonnée sans tableau des redirections. Radar Index sert aussi aux indépendants qui reprennent un site familial mal migré.",
      },
      {
        kind: "p",
        text: "La niche est le contrôle après publication technique. Elle complète les outils d'audit généralistes sans les remplacer : ici, on ne mesure pas la vitesse, on suit le destin des URL.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Ce que l'outil ne doit pas faire croire",
      },
      {
        kind: "p",
        text: "Soumettre une URL plus souvent ne la rend pas meilleure. Radar Index est pertinent s'il aide à repérer une redirection cassée, une canonical contradictoire ou une page orpheline. Il devient nuisible s'il pousse à pinguer des milliers de pages minces. La rédaction a vérifié que le discours public actuel ne va pas dans ce sens.",
      },
      {
        kind: "h3",
        text: "Place dans une curation",
      },
      {
        kind: "p",
        text: "Nous le rangeons dans les ressources parce qu'il éclaire un geste éditorial : décider quelles pages méritent de rester en ligne. Un tableau d'indexation sans cette décision n'est qu'une exportation de plus. La fiche sera mise à jour si le produit ajoute des fonctions de génération de contenu, hors de son périmètre utile.",
      },
    ],
  },
  ...METIER_ANNONCES,
];

export function getCategory(slug: string) {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getAnnonce(slug: string) {
  return ANNONCES.find((annonce) => annonce.slug === slug);
}

export function getAnnoncesByCategory(slug: CategorySlug) {
  return ANNONCES.filter((annonce) => annonce.category === slug).sort(
    (a, b) => (a.publishedAt < b.publishedAt ? 1 : -1),
  );
}

export function categoryName(slug: CategorySlug) {
  return getCategory(slug)?.name ?? slug;
}
