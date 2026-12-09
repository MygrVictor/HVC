import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

/** Date du dernier déploiement : Bing et les moteurs d'IA s'en servent pour revenir lire le site. */
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["", 1],
    ["/services", 0.9],
    ["/realisations", 0.8],
    ["/contact", 0.8],
    ["/a-propos", 0.6],
  ];
  return [
    ...pages.map(([p, priority]) => ({
      url: site.url + p,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...projects.map((p) => ({
      url: `${site.url}/realisations/${p.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      ...(p.images[0] && { images: [site.url + p.images[0].src] }),
    })),
  ];
}
