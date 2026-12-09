import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { breadcrumb, pageMeta, servicesGraph } from "@/data/seo";
import { services, steps } from "@/data/services";

export const metadata: Metadata = pageMeta({
  title: "Création de sites internet, SaaS, API et IA",
  description:
    "Création de sites vitrines et e-commerce, SaaS et logiciels métier, intégrations API, intégration de l'IA et sous-traitance pour agences web, entre Nantes et Pornic.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Sites internet, SaaS, intégrations API et IA, développés sur mesure entre Nantes et Pornic, pour toute la France."
        title="Services"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {services.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-titre`}
            className="grid scroll-mt-24 gap-6 border-b border-line py-12 md:grid-cols-2"
          >
            <div>
              <span className="text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h2 id={`${s.id}-titre`} className="mt-3 font-display text-4xl sm:text-5xl">
                {s.title}
              </h2>
            </div>
            <div>
              <p className="text-lg">{s.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full bg-soft px-3 py-1 text-sm">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="mt-20 bg-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-display text-5xl sm:text-6xl">Comment ça se passe</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-line pt-6">
                <span className="font-display text-4xl text-accent">{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/#contact"
            className="mt-14 inline-block rounded-md bg-fg px-7 py-3.5 font-semibold text-white hover:bg-accent"
          >
            Demander un devis
          </Link>
          <p className="mt-6 text-muted">
            Une question sur les prix ou les délais&nbsp;?{" "}
            <Link href="/#faq" className="border-b-2 border-fg/30 font-medium text-fg hover:border-accent hover:text-accent">
              Voir les questions fréquentes
            </Link>
          </p>
        </div>
      </section>
      <JsonLd data={[...servicesGraph, breadcrumb(["Services", "/services"])]} />
    </>
  );
}
