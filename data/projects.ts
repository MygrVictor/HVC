export const categories = [
  "SaaS",
  "Réservation en ligne",
  "E-commerce",
  "Intégration API",
  "Outils métier avec IA",
  "Site vitrine",
] as const;
export type Category = (typeof categories)[number];

/** Schéma dessiné affiché tant qu'il n'y a pas de vraie capture d'écran. */
export type CoverKind =
  | "api"
  | "metier"
  | "reservation"
  | "sync"
  | "import"
  | "site"
  | "boutique"
  | "bilingue";

export type Project = {
  title: string;
  slug: string;
  category: Category;
  client: string;
  /** Une phrase, affichée sur la carte et en tête de l'étude de cas. */
  description: string;
  /** Le point de départ du client. */
  need: string;
  /** Ce qui a été fait, point par point. */
  work: string[];
  /** Ce que ça change pour le client. */
  benefit: string;
  cover: CoverKind;
  /** Vraies captures d'écran : elles remplacent le schéma dès qu'il y en a. */
  images: { src: string; alt: string }[];
  /** Optionnels : affichés seulement s'ils sont renseignés. */
  stack?: string[];
  result?: string;
  url?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Drive Line Connect",
    slug: "drive-line-connect",
    category: "SaaS",
    client: "Drive Line Connect, convoyage de véhicules",
    description:
      "Site et logiciel métier d'une société de convoyage : espace client, back-office et portail convoyeur, reliés à l'API de transport Kaze.",
    need: "Drive Line Connect est une société de convoyage de véhicules. Il lui fallait un nouveau site et un outil pour gérer ses missions de convoyage.",
    work: [
      "Refonte complète du site.",
      "Logiciel métier sur mesure : espace client, back-office pour l'équipe et portail pour les convoyeurs.",
      "Intégration de l'API de transport Kaze, avec webhooks pour que les missions se mettent à jour toutes seules.",
    ],
    benefit:
      "Le site, le logiciel et l'outil de transport partagent les mêmes données : une mission saisie une fois est suivie de bout en bout.",
    cover: "metier",
    images: [{ src: "/realisations/drive-line-connect.jpg", alt: "Page d'accueil du site Drive Line Connect" }],
    stack: ["React", "Tailwind CSS", "Node.js (Express)", "PostgreSQL", "API Kaze"],
    url: "https://drivelineconnect.com",
    featured: true,
  },
  {
    title: "All Services Montagne",
    slug: "all-services-montagne",
    category: "Réservation en ligne",
    client: "All Services Montagne, conciergerie aux Arcs",
    description:
      "Site d'une conciergerie des Arcs avec réservation et paiement en ligne, espace pro et back-office.",
    need: "All Services Montagne propose conciergerie, ménage, blanchisserie et location de linge et de ski aux Arcs 1800 et 2000. Son site devait permettre de réserver et de payer en ligne.",
    work: [
      "Refonte complète du site.",
      "Réservation et paiement en ligne des prestations.",
      "Espace pro dédié.",
      "Back-office pour suivre les réservations et gérer l'activité.",
    ],
    benefit:
      "Les vacanciers réservent et paient en ligne, l'équipe retrouve tout au même endroit.",
    cover: "reservation",
    images: [{ src: "/realisations/all-services-montagne-reservation.jpg", alt: "Réservation en ligne sur le site All Services Montagne : panier, étapes de commande, choix de la station et des dates" }],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Stripe", "Resend"],
    url: "https://www.allservicesmontagne.com",
    featured: true,
  },
  {
    title: "Mow & My",
    slug: "mow-and-my",
    category: "Réservation en ligne",
    client: "Mow & My, restaurant et coffee shop à Pornic",
    description:
      "Site d'un restaurant de Pornic avec back-office, carte interactive et réservation d'ateliers.",
    need: "Mow & My est à la fois restaurant, coffee shop, coworking et lieu d'ateliers créatifs. Le site devait présenter ces activités et permettre de réserver les ateliers.",
    work: [
      "Conception et développement du site.",
      "Carte du restaurant interactive.",
      "Réservation des ateliers en ligne.",
      "Back-office pour gérer le site.",
    ],
    benefit:
      "Le restaurant gère son site depuis un back-office, et les clients réservent leurs ateliers en ligne.",
    cover: "reservation",
    images: [{ src: "/realisations/mow-and-my.jpg", alt: "Page d'accueil du site Mow & My" }],
    url: "https://mowandmy.fr",
    featured: true,
  },
  {
    title: "Les Petits Biscuits",
    slug: "les-petits-biscuits",
    category: "E-commerce",
    client: "Les Petits Biscuits, biscuiterie artisanale à Pornic",
    description:
      "Site d'une biscuiterie artisanale de Pornic, avec une vente en ligne privée pour ses partenaires professionnels.",
    need: "Les Petits Biscuits fabrique à la main sablés, financiers et tartinables, vendus dans sa boutique de Pornic. Il lui fallait un site pour présenter la biscuiterie, et un moyen de proposer des ventes privées personnalisées à ses partenaires professionnels.",
    work: [
      "Conception et développement du site.",
      "Présentation des produits, de la boutique et des coffrets cadeaux.",
      "Vente privée en ligne : accès par code, panier, paiement sécurisé, retrait ou livraison.",
      "Back-office : création des ventes privées, gestion des produits et suivi des commandes.",
      "Référencement local : informations de la boutique structurées pour Google.",
    ],
    benefit:
      "Une vitrine qui aide les gens du coin à trouver la biscuiterie, et une boutique privée où les partenaires professionnels commandent et paient en ligne.",
    cover: "site",
    images: [{ src: "/realisations/les-petits-biscuits.jpg", alt: "Page d'accueil du site Les Petits Biscuits" }],
    url: "https://www.lpbiscuits.fr",
  },
  {
    title: "Les P'tits Bonheurs",
    slug: "les-ptits-bonheurs",
    category: "E-commerce",
    client: "Les P'tits Bonheurs, boutique de bijoux et d'accessoires",
    description:
      "Boutique en ligne d'un magasin de bijoux, d'accessoires et de déco, reliée à sa caisse.",
    need: "Les P'tits Bonheurs vend bijoux, perlerie, papeterie et objets de déco dans sa boutique physique. Il lui fallait une boutique en ligne qui reprenne le catalogue du magasin sans tout ressaisir.",
    work: [
      "Boutique en ligne sur mesure : catalogue par catégories, nouveautés, recherche et panier.",
      "Paiement en ligne avec Stripe, livraison à domicile ou en point relais Mondial Relay.",
      "Compte client avec l'historique et le suivi des commandes.",
      "Synchronisation avec Hiboutik, le logiciel de caisse du magasin : produits, catégories, photos et stocks.",
      "Back-office privé : produits, catégories, marques, commandes, clients, et import des fiches fournisseur depuis Excel.",
    ],
    benefit:
      "Le catalogue du magasin devient la boutique en ligne : les stocks restent justes, en boutique comme sur le site.",
    cover: "boutique",
    images: [{ src: "/realisations/les-ptits-bonheurs.jpg", alt: "Page d'accueil de la boutique Les P'tits Bonheurs" }],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Stripe", "NextAuth"],
    url: "https://www.les-ptits-bonheurs.fr",
  },
  {
    title: "Atlantic Kids",
    slug: "atlantic-kids",
    category: "Site vitrine",
    client: "Atlantic Kids, marque de vêtements",
    description:
      "Site d'une marque de vêtements, en préparation. La page d'attente, avec le logo animé en 3D, est déjà en ligne.",
    need: "Atlantic Kids, une marque de vêtements, prépare son lancement. Il lui fallait une adresse en ligne dès maintenant, en attendant le site complet.",
    work: [
      "Page d'attente : le logo de la marque en 3D, qui tourne dans le navigateur avec un effet métallisé.",
      "Site de la marque en cours de développement.",
    ],
    benefit:
      "La marque a déjà une page soignée à partager pendant que son site se prépare.",
    cover: "site",
    images: [{ src: "/realisations/atlantic-kids.jpg", alt: "Page d'attente du site Atlantic Kids, avec le logo en 3D" }],
    stack: ["Three.js", "WebGL"],
    url: "https://atlantickids.fr",
  },
  {
    title: "Studio Roof",
    slug: "studio-roof",
    category: "E-commerce",
    client: "Studio Roof",
    description:
      "Import du catalogue produits d'un fichier Excel vers la boutique en ligne.",
    need: "Le catalogue de Studio Roof était tenu dans un fichier Excel. Ressaisir chaque produit à la main dans la boutique aurait été long et source d'erreurs.",
    work: [
      "Import des produits depuis un fichier xlsx vers la boutique en ligne.",
      "Transformation de chaque ligne du fichier en fiche produit.",
    ],
    benefit:
      "Le catalogue existant devient directement la boutique, sans ressaisie.",
    cover: "import",
    images: [],
    featured: true,
  },
  {
    title: "Synchronisation Ankorstore",
    slug: "synchronisation-ankorstore",
    category: "Intégration API",
    client: "Boutique vendant via Ankorstore",
    description:
      "Les commandes reçues sur Ankorstore arrivent automatiquement dans le logiciel de caisse.",
    need: "Les commandes reçues sur Ankorstore devaient être ressaisies à la main dans le logiciel de caisse.",
    work: [
      "Synchronisation des commandes Ankorstore vers le logiciel de caisse.",
      "Suppression de la double saisie.",
    ],
    benefit:
      "Moins de temps passé à recopier, et moins de risques d'erreur entre les deux outils.",
    cover: "sync",
    images: [],
  },
  {
    title: "La Garde-Robe Cellulaire",
    slug: "la-garde-robe-cellulaire",
    category: "Site vitrine",
    client: "La Garde-Robe Cellulaire, maison française de compléments alimentaires",
    description:
      "Site vitrine bilingue, en français et en anglais, d'une maison française de compléments alimentaires.",
    need: "La Garde-Robe Cellulaire crée des compléments alimentaires avec un Meilleur Ouvrier de France et des chefs étoilés. Elle avait besoin d'un site vitrine en français et en anglais, à la hauteur de cet univers.",
    work: [
      "Conception et développement d'un site vitrine en deux langues.",
      "Pages La maison, La cellule et Contact, avec passage du français à l'anglais en un clic.",
      "Code sur mesure, sans thème ni WordPress.",
    ],
    benefit: "Un site qui s'adresse aux visiteurs dans leur langue.",
    cover: "bilingue",
    images: [
      { src: "/realisations/la-garde-robe-cellulaire.jpg", alt: "Page d'accueil du site La Garde-Robe Cellulaire" },
    ],
    url: "https://lagarderobecellulaire.com",
  },
];

/** Vrai si le champ contient encore un « [À COMPLÉTER] ». */
export const isTodo = (v?: string) => !v || v.includes("[À COMPLÉTER]");
