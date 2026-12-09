import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { breadcrumb, orgId, pageMeta } from "@/data/seo";
import { isFilled, site } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "À propos",
  description:
    "HVC Agency, agence web entre Nantes et Pornic : sites, SaaS et intégrations API et IA codés sur mesure pour les PME, les indépendants et les agences web.",
  path: "/a-propos",
});

const inline = "border-b-2 border-fg/30 hover:border-accent hover:text-accent";

const facts = [
  ...(isFilled(site.publisher) ? [{ k: "Fondateur", v: site.publisher }] : []),
  { k: "Structure", v: "Agence web" },
  { k: "Basé", v: site.area },
  { k: "Agences web", v: "Sous-traitance en marque blanche" },
  { k: "SIRET", v: site.siret },
];

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="Hub Visibility Connection" title="À propos" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 md:grid-cols-[2fr_1fr]">
        <div className="space-y-6 text-lg leading-relaxed">
          <p className="font-display text-3xl leading-snug sm:text-4xl">
            HVC Agency développe des sites, des SaaS et des intégrations entre
            logiciels, IA comprise, pour les PME et les indépendants.
          </p>
          <p>
            J&apos;ai par exemple développé le logiciel métier de Drive Line
            Connect, une société de convoyage, relié à l&apos;API de transport
            Kaze.
          </p>
          <p>
            Pas de thème, pas de WordPress. Chaque projet est codé pour le
            besoin du client.
          </p>
          <p>
            Je suis basé en Loire-Atlantique, entre Nantes et Pornic. À Pornic,
            j&apos;ai par exemple réalisé le site du restaurant{" "}
            <Link href="/realisations/mow-and-my" className={inline}>
              Mow &amp; My
            </Link>{" "}
            et celui de la biscuiterie{" "}
            <Link href="/realisations/les-petits-biscuits" className={inline}>
              Les Petits Biscuits
            </Link>
            . Je rencontre mes clients sur place dans l&apos;Ouest et je
            travaille à distance partout en France.
          </p>
          <p>
            Je travaille aussi pour des agences web, en sous-traitance et en
            marque blanche&nbsp;: elles vendent le projet, je le développe sous
            leur nom.
          </p>
        </div>
        <dl className="divide-y divide-line self-start rounded-md border border-line">
          {facts.map((f) => (
            <div key={f.k} className="px-6 py-4">
              <dt className="text-sm text-muted">{f.k}</dt>
              <dd className="mt-1 font-medium">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <JsonLd
        data={[
          {
            "@type": "AboutPage",
            url: `${site.url}/a-propos`,
            name: "À propos de HVC Agency",
            about: { "@id": orgId },
          },
          breadcrumb(["À propos", "/a-propos"]),
        ]}
      />
    </>
  );
}
