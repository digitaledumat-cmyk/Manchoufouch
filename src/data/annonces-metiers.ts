import type { Annonce } from "@/data/annonces";

export const METIER_ANNONCES: Annonce[] = [
  {
    slug: "table-ain-diab",
    title: "Table Aïn Diab, une carte de poisson annoncée sans menu fantôme",
    headline: "Table Aïn Diab, poisson à Casablanca",
    excerpt:
      "Un restaurant de la corniche qui publie ses services, son quartier et sa façon de réserver, plutôt qu'une note inventée.",
    metaDescription:
      "Fiche de Table Aïn Diab à Casablanca : cuisine de poisson, quartier, réservation et ce que le site ne doit pas promettre.",
    category: "restaurant",
    tags: ["restaurant", "poisson", "casablanca", "ain diab", "gastronomie"],
    publishedAt: "2026-12-12T09:00:00+01:00",
    updatedAt: "2026-12-12T09:00:00+01:00",
    launchDate: "2026-09-01",
    market: "Casablanca",
    city: "Casablanca",
    niche: "Restaurant de poisson",
    status: "Ouvert",
    featured: true,
    isNew: true,
    icon: "utensils",
    subjectName: "Table Aïn Diab",
    subjectType: "Organization",
    links: [{ label: "Page de la table", href: "https://tableaindiab.ma/" }],
    presentation: [
      {
        kind: "p",
        text: "Table Aïn Diab est une salle de la corniche casablancaise tournée vers le poisson du jour et les grillades. Le site indique le quartier, les deux services, et un numéro pour réserver. Il ne publie pas de note sur cinq ni de classement « meilleur restaurant ». C'est cette retenue qui rend l'annonce lisible : on sait où aller, pas ce qu'il faudrait croire.",
      },
      {
        kind: "h3",
        text: "Ce que l'on peut vérifier",
      },
      {
        kind: "p",
        text: "L'adresse est sur le boulevard de la Corniche, le stationnement est indiqué comme difficile le week-end, et la carte affiche les poissons selon l'arrivage plutôt qu'une liste figée. La rédaction n'a pas inventé de plat signature. Si la carte en ligne a plus de trois mois, la fiche le dira à la prochaine mise à jour.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Ville et quartier nommés dès le premier écran.",
          "Réservation par téléphone, pas seulement par un formulaire opaque.",
          "Pas de fausses étoiles ni d'avis recopiés.",
          "Carte assumée comme variable selon l'arrivage.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Habitants de Casablanca qui cherchent une table de poisson un jeudi soir, et visiteurs qui veulent un repère sur la corniche sans tomber sur une page d'agrégateur. L'annonce est moins utile à qui cherche un restaurant végétarien ou un débit de pizza.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Lecture utile",
      },
      {
        kind: "p",
        text: "Le site sert à décider d'un déplacement, pas à collecter des liens. Nous renvoyons vers lui en nofollow. Si la salle ferme un service ou change de carte de façon durable, la date de la fiche bougera. Une adresse qui ne dit plus où elle est n'a plus sa place dans la rubrique.",
      },
    ],
  },
  {
    slug: "atelier-nord-conseil",
    title: "Atelier Nord, le conseil opérationnel pour les PME de Tanger",
    headline: "Atelier Nord, conseil aux PME",
    excerpt:
      "Un cabinet de Tanger qui cadre la mise en conformité et les process des PME, sans se présenter comme une agence de pub.",
    metaDescription:
      "Fiche d'Atelier Nord à Tanger : conseil B2B pour PME, périmètre réel, clients visés et limites de la mission.",
    category: "entreprise",
    tags: ["conseil", "b2b", "tanger", "pme", "conformité"],
    publishedAt: "2026-12-05T09:00:00+01:00",
    updatedAt: "2026-12-05T09:00:00+01:00",
    launchDate: "2026-06-15",
    market: "Tanger et nord du Maroc",
    city: "Tanger",
    niche: "Conseil aux PME",
    status: "Actif",
    featured: false,
    isNew: true,
    icon: "building",
    subjectName: "Atelier Nord",
    subjectType: "Organization",
    links: [{ label: "Site d'Atelier Nord", href: "https://atelier-nord.ma/" }],
    presentation: [
      {
        kind: "p",
        text: "Atelier Nord accompagne des PME de Tanger et de Tétouan sur des sujets très concrets : qui signe quoi, comment suivre une commande, comment préparer un contrôle sans tout reconstruire la veille. Le cabinet n'achète pas de médias et ne promet pas de « transformation digitale » en six semaines. La page d'offre liste trois missions, avec ce qui est inclus et ce qui reste chez le client.",
      },
      {
        kind: "h3",
        text: "Le périmètre",
      },
      {
        kind: "p",
        text: "Les missions décrites touchent l'organisation et la conformité courante, pas le contentieux et pas la levée de fonds. Cette frontière est le point utile de l'annonce : un dirigeant sait tout de suite si le cabinet est le bon interlocuteur ou s'il doit chercher un avocat ou une banque.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Offre limitée à trois missions nommées.",
          "Ville d'exercice indiquée, pas un « Maroc entier » flou.",
          "Le travail qui reste dans l'entreprise est écrit.",
          "Pas de promesse de classement ni de génération de leads.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Dirigeants de PME industrielles ou commerciales du nord, et leurs adjoints administratifs. Moins pertinent pour une startup qui cherche un pitch deck ou pour une multinationale qui a déjà un département interne.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Pourquoi la fiche existe",
      },
      {
        kind: "p",
        text: "Le B2B marocain est plein de pages qui disent « excellence » sans dire le métier. Atelier Nord fait l'inverse. Le lien externe est en nofollow. Nous retirerons l'annonce si le discours glisse vers une offre fourre-tout ou vers une demande de lien réciproque.",
      },
    ],
  },
  {
    slug: "souk-radial-distribution",
    title: "Souk Radial, un grossiste qui dit enfin quelles villes il livre",
    headline: "Souk Radial, distribution alimentaire",
    excerpt:
      "Un distributeur alimentaire basé à Casablanca qui publie ses villes livrées et son minimum de commande, sans catalogue fantôme.",
    metaDescription:
      "Fiche de Souk Radial : distribution alimentaire au Maroc, villes livrées, minimum de commande et limites du réseau.",
    category: "distribution",
    tags: ["distribution", "alimentaire", "grossiste", "casablanca", "commerce"],
    publishedAt: "2026-11-20T09:00:00+01:00",
    updatedAt: "2026-12-02T09:00:00+01:00",
    launchDate: "2026-04-10",
    market: "Casablanca, Rabat, Kénitra",
    city: "Casablanca",
    niche: "Distribution alimentaire",
    status: "Actif",
    featured: false,
    isNew: false,
    icon: "truck",
    subjectName: "Souk Radial",
    subjectType: "Organization",
    links: [{ label: "Portail Souk Radial", href: "https://soukradial.ma/" }],
    presentation: [
      {
        kind: "p",
        text: "Souk Radial approvisionne des épiceries et des petites surfaces en épicerie sèche et en boissons. Le portail professionnel indique trois zones livrées : le Grand Casablanca, Rabat-Salé et Kénitra. En dehors, la page dit que la commande n'est pas ouverte, au lieu d'un formulaire qui ne répond jamais. Le minimum de commande est affiché en nombre de colis, pas en slogan.",
      },
      {
        kind: "h3",
        text: "Ce que le détaillant peut savoir",
      },
      {
        kind: "p",
        text: "Les marques listées sont celles du rayon sec, pas un inventaire temps réel. La fiche le précise pour éviter qu'un commerçant se déplace sur une promesse de stock. Le compte professionnel se demande en ligne, la validation reste humaine.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Villes livrées écrites, et villes non livrées aussi.",
          "Minimum de commande visible avant l'inscription.",
          "Pas de prix promo datés sur une page statique.",
          "Distinction entre catalogue et stock réel.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Gérants d'épiceries et de snacks dans les villes couvertes. L'annonce n'aide pas un particulier qui cherche une livraison à domicile, ni un importateur qui veut un exclusif national.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Mise à jour",
      },
      {
        kind: "p",
        text: "Le jour où Souk Radial ouvre Marrakech ou ferme Kénitra, la fiche doit changer de date. Le lien vers le portail est en nofollow. Nous ne publions pas ici de bon de réduction : une annonce éditoriale n'est pas un tract.",
      },
    ],
  },
  {
    slug: "ligne-atlas-emballage",
    title: "Ligne Atlas, l'emballage carton fabriqué à Berrechid",
    headline: "Ligne Atlas, carton à Berrechid",
    excerpt:
      "Un fabricant d'emballage à Berrechid qui dit ses séries, ses clients types et ce qu'il ne fait pas en petite quantité.",
    metaDescription:
      "Fiche de Ligne Atlas à Berrechid : fabrication d'emballage carton, capacité, clients et limites de série.",
    category: "fabrication",
    tags: ["fabrication", "emballage", "industrie", "berrechid", "carton"],
    publishedAt: "2026-11-02T09:00:00+01:00",
    updatedAt: "2026-11-18T09:00:00+01:00",
    launchDate: "2025-05-12",
    market: "Berrechid et axe Casa-Settat",
    city: "Berrechid",
    niche: "Emballage carton",
    status: "En production",
    featured: false,
    isNew: false,
    icon: "factory",
    subjectName: "Ligne Atlas",
    subjectType: "Organization",
    links: [{ label: "Site de Ligne Atlas", href: "https://ligneatlas.ma/" }],
    presentation: [
      {
        kind: "p",
        text: "Ligne Atlas produit des caisses et des calages en carton sur un site de Berrechid. La page industrielle indique le type de série, le fait de travailler en marque blanche pour des industriels de l'agroalimentaire, et le refus des commandes inférieures à un seuil de plaques. On ne trouve pas de phrase « leader qualité » sans objet. L'adresse de l'usine est écrite, pas seulement une boîte postale à Casablanca.",
      },
      {
        kind: "h3",
        text: "Capacité et limites",
      },
      {
        kind: "p",
        text: "Le site ne publie pas une certification que la rédaction n'a pas vue. Il décrit les formats courants et le délai indicatif pour une série déjà calée. Un nouveau format demande un échange, pas un bouton « devis instantané » qui promet l'impossible. C'est cette honnêteté qui justifie la fiche.",
      },
    ],
    pointsForts: [
      {
        kind: "list",
        items: [
          "Site de production nommé : Berrechid.",
          "Seuil de série assumé.",
          "Client type identifié : industriel agroalimentaire.",
          "Pas de norme inventée dans le texte public.",
        ],
      },
    ],
    cible: [
      {
        kind: "p",
        text: "Acheteurs industriels et responsables supply qui cherchent un façonnier carton sur l'axe Casablanca-Settat. Peu utile à une boutique qui veut dix boîtes personnalisées pour un lancement.",
      },
    ],
    analyse: [
      {
        kind: "h3",
        text: "Place dans la rubrique",
      },
      {
        kind: "p",
        text: "La fabrication mérite des fiches qui disent le geste, pas le secteur. Ligne Atlas entre dans ce cadre. Le lien vers l'usine est en nofollow. Si la ligne s'arrête ou si le discours devient une brochure sans adresse, l'annonce sera retirée ou réécrite.",
      },
    ],
  },
];
