export const site = {
  name: "HVC Agency",
  fullName: "HVC Agency (Hub Visibility Connection)",
  url: "https://hvcagency.fr",
  /** Où je travaille, affiché dans le site et lu par Google */
  area: "Entre Nantes et Pornic (Loire-Atlantique)",
  email: "contact@hvcagency.fr",
  phone: "[À COMPLÉTER]",
  /**
   * Prise de rendez-vous Cal.com, au format « utilisateur/evenement »
   * (la fin de l'adresse cal.com/utilisateur/evenement). Tant que ce n'est
   * pas rempli, le bloc de réservation n'est pas affiché.
   */
  booking: "victor-maso-y-guell-rivet-qdvzlo/30min",
  siret: "850 735 754 00036",
  /** Mentions légales : nom et prénom du responsable de la publication */
  publisher: "[À COMPLÉTER]",
  /** Mentions légales : adresse de l'entreprise */
  address: "[À COMPLÉTER]",
  /** Phrase de présentation reprise par Google, les IA et les aperçus de partage. */
  summary:
    "Agence web entre Nantes et Pornic : création de sites internet, SaaS, intégrations API et IA sur mesure pour les PME, les indépendants et les agences web (sous-traitance en marque blanche).",
  /** Communes et zones citées dans les données lues par Google. */
  areaServed: ["Nantes", "Pornic", "Pays de Retz", "Saint-Nazaire", "Loire-Atlantique", "Pays de la Loire", "France"],
  /**
   * Profils publics de l'entreprise (LinkedIn, Malt, fiche Google…), adresses complètes.
   * Ils relient le site à ces profils pour Google et les IA.
   */
  sameAs: [] as string[],
  /** Codes de validation Google Search Console et Bing Webmaster Tools (balise meta). */
  googleVerification: "Pn4vvuZtY6NNM0weJSUsMlnd4wZCWuZpm1dbDnLzZZk",
  bingVerification: "[À COMPLÉTER]",
  /**
   * Google Analytics : ID de mesure « G-… » (Admin → Flux de données).
   * Tant que ce n'est pas rempli, ni balise ni bandeau cookies.
   */
  analyticsId: "G-1FMGYYKCX4",
  /** Google Ads : ID « AW-… » (facultatif, les conversions peuvent venir d'Analytics). */
  adsId: "[À COMPLÉTER]",
};

/** Hébergeurs possibles : garder celui qui sert vraiment le site. */
export const hosts = {
  hetzner:
    "Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Allemagne.",
  vercel:
    "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.",
};
export const host = hosts.vercel;

/** Faux tant que le champ contient encore un « [À COMPLÉTER] » */
export const isFilled = (v: string) => !v.startsWith("[");
