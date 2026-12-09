import type { Metadata } from "next";
import { services } from "./services";
import { isFilled, site } from "./site";

/** Titre et description de l'accueil : aussi les valeurs par défaut du site. */
export const homeTitle = "HVC Agency, agence web sur mesure à Nantes et Pornic";
export const homeDescription =
  "Création de sites internet, SaaS, intégrations API et IA sur mesure pour PME, indépendants et agences web. Entre Nantes et Pornic, devis à prix fixe.";

/** Identifiants qui relient entre elles les données structurées de toutes les pages. */
export const orgId = `${site.url}/#organisation`;
export const websiteId = `${site.url}/#site`;
const personId = `${site.url}/#fondateur`;

/** Image de partage générée par app/opengraph-image.tsx, reprise par les pages qui n'en ont pas d'autre. */
const defaultImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "HVC Agency, agence web à Nantes et Pornic : sites, SaaS, API et IA",
};

/**
 * Métadonnées d'une page : titre, description, adresse canonique, et les mêmes
 * informations pour les aperçus de partage (LinkedIn, WhatsApp, Slack…).
 * Sans titre, la page prend celui de l'accueil.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title?: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  const shareTitle = title ? `${title} | ${site.name}` : homeTitle;
  const shareImage = image ?? defaultImage;
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.name,
      url: path,
      title: shareTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [shareImage.url],
    },
  };
}

/** Le fondateur, seulement une fois son nom renseigné dans site.ts. */
const founder = isFilled(site.publisher)
  ? {
      "@type": "Person",
      "@id": personId,
      name: site.publisher,
      jobTitle: "Développeur web",
      worksFor: { "@id": orgId },
    }
  : null;

/** L'entreprise et le site, présents sur toutes les pages. */
export const siteGraph = [
  {
    "@type": "ProfessionalService",
    "@id": orgId,
    name: site.name,
    alternateName: "Hub Visibility Connection",
    legalName: site.fullName,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/logo.png`,
      width: 2400,
      height: 1153,
    },
    image: `${site.url}/logo.png`,
    description: site.summary,
    slogan: "De la maquette à la facture, un seul interlocuteur.",
    ...(isFilled(site.email) && { email: site.email }),
    ...(isFilled(site.phone) && { telephone: site.phone }),
    address: {
      "@type": "PostalAddress",
      addressRegion: "Loire-Atlantique",
      addressCountry: "FR",
    },
    areaServed: site.areaServed,
    identifier: { "@type": "PropertyValue", name: "SIRET", value: site.siret },
    knowsLanguage: "fr",
    knowsAbout: [
      "Création de sites internet",
      "Boutiques en ligne",
      "SaaS et applications web",
      "Intégration d'API",
      "Intelligence artificielle",
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: `${site.url}/contact`,
      availableLanguage: "French",
      ...(isFilled(site.email) && { email: site.email }),
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de HVC Agency",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@id": `${site.url}/services#${s.id}` },
      })),
    },
    ...(founder && { founder: { "@id": personId } }),
    ...(site.sameAs.length > 0 && { sameAs: site.sameAs }),
  },
  ...(founder ? [founder] : []),
  {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.name,
    description: homeDescription,
    inLanguage: "fr-FR",
    publisher: { "@id": orgId },
  },
];

/** Les services, décrits un par un (page Services). */
export const servicesGraph = services.map((s) => ({
  "@type": "Service",
  "@id": `${site.url}/services#${s.id}`,
  name: s.title,
  serviceType: s.title,
  description: s.text,
  url: `${site.url}/services#${s.id}`,
  provider: { "@id": orgId },
  areaServed: site.areaServed,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: s.title,
    itemListElement: s.items.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
}));

/** Fil d'Ariane : [libellé, chemin] depuis l'accueil. */
export function breadcrumb(...trail: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Accueil", "/"] as [string, string], ...trail].map(
      ([name, path], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: site.url + (path === "/" ? "" : path),
      }),
    ),
  };
}
