import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import { projects } from "@/data/projects";
import { breadcrumb, pageMeta } from "@/data/seo";
import { site } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "Réalisations : sites, e-commerce, SaaS et API",
  description:
    "Sites vitrines, boutiques en ligne, SaaS et intégrations API réalisés par HVC Agency, à Pornic, à Nantes et ailleurs en France.",
  path: "/realisations",
});

const listLd = {
  "@type": "CollectionPage",
  url: `${site.url}/realisations`,
  name: "Réalisations de HVC Agency",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}/realisations/${p.slug}`,
      name: p.title,
    })),
  },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        kicker={`${projects.length} projets livrés`}
        title="Réalisations"
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <ProjectGrid projects={projects} />
      </div>
      <JsonLd data={[listLd, breadcrumb(["Réalisations", "/realisations"])]} />
    </>
  );
}
