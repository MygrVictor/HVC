import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import HubScene from "@/components/HubScene";
import JsonLd from "@/components/JsonLd";
import Method from "@/components/Method";
import RiseText from "@/components/RiseText";
import SlideRows from "@/components/SlideRows";
import { faq } from "@/data/faq";
import { partners } from "@/data/partners";
import { homeDescription, orgId, pageMeta, websiteId } from "@/data/seo";
import { services, steps } from "@/data/services";
import { isFilled, site } from "@/data/site";

export const metadata: Metadata = pageMeta({ description: homeDescription, path: "/" });

const faqLd = {
  "@type": "FAQPage",
  "@id": `${site.url}/#faq`,
  isPartOf: { "@id": websiteId },
  about: { "@id": orgId },
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const wrap = "mx-auto max-w-[96rem] px-5 sm:px-8";

const agencyPoints = [
  {
    title: "Marque blanche",
    text: "Votre nom sur le projet, pas le mien. Je ne contacte jamais votre client sans vous.",
  },
  {
    title: "De la maquette au back-office",
    text: "Intégration de vos maquettes, back-office, paiement en ligne, réservation, connexions API, IA.",
  },
  {
    title: "Prix fixé avant de commencer",
    text: "Un devis par projet, un calendrier écrit, une version en ligne pour suivre l'avancement.",
  },
  {
    title: "Proche de l'Ouest",
    text: "Basé entre Nantes et Pornic. Réunions sur place dans l'Ouest ou à distance partout en France.",
  },
];
const h2 = "font-display text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.98] max-w-4xl";

export default function Home() {
  return (
    <>
      <section id="top" className="relative isolate bg-bg pb-20 pt-36 sm:pt-44 lg:pb-28">
        <div aria-hidden className="hero-backdrop absolute inset-0 -z-10" />
        <div className={wrap}>
          <RiseText
            as="h1"
            immediate
            delay={0.15}
            eyebrow="Agence web à Nantes et Pornic · Sites, SaaS, API et IA"
            eyebrowClassName="mb-6 block text-lg font-semibold leading-snug tracking-normal text-accent [font-stretch:100%] sm:mb-8 sm:text-xl"
            text="Chaque projet est une idée qui a refusé d'en rester une."
            className="font-display text-[clamp(3.25rem,10.5vw,10.5rem)] leading-[0.92]"
          />

          <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,34rem)_auto] md:items-end md:justify-between">
            <p className="text-xl leading-relaxed text-muted">
              Je conçois et développe des sites, des SaaS, des connexions API et
              des intégrations IA pour les PME et les indépendants, et en
              sous-traitance pour les agences web. Un seul interlocuteur, de la maquette à la facture.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/#contact"
                className="rounded-md bg-fg px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-accent"
              >
                Parlons de votre projet
              </Link>
              <Link
                href="/realisations"
                className="border-b-2 border-fg/30 py-1 text-lg font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Voir les réalisations
              </Link>
            </div>
          </div>
        </div>
      </section>


      <HubScene partners={partners} />

      <section id="services" aria-labelledby="services-title" className="overflow-x-clip bg-bg py-24 sm:py-32">
        <div className={wrap}>
          <RiseText
            as="h2"
            id="services-title"
            text="De la maquette à la facture, un seul interlocuteur."
            className={h2}
          />
          <SlideRows className="mt-16 border-t border-fg/20">
            {services.map((s) => (
              <li key={s.title} className="border-b border-fg/20">
                <Link
                  href={`/services#${s.id}`}
                  className="row grid gap-4 py-10 sm:-mx-6 sm:px-6 md:grid-cols-[1fr_1.1fr] md:gap-12"
                >
                  <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl">{s.title}</h3>
                  <div className="row-text text-muted">
                    <p className="max-w-lg text-lg">{s.text}</p>
                    <p className="mt-4 max-w-lg">{s.items.join(", ")}.</p>
                  </div>
                </Link>
              </li>
            ))}
          </SlideRows>
        </div>
      </section>

      <section id="agences" aria-labelledby="agences-title" className="bg-fg py-24 text-white sm:py-32">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16`}>
          <div>
            <p className="text-lg font-semibold text-sky">Sous-traitance · marque blanche</p>
            <RiseText
              as="h2"
              id="agences-title"
              text={"Agences web\u00a0: je code vos projets, sous votre nom."}
              className={`${h2} mt-4`}
            />
          </div>
          <div className="lg:pt-4">
            <p className="max-w-xl text-xl leading-relaxed text-white/85">
              Vous vendez le projet, je le développe en marque blanche. Je
              travaille à partir de vos maquettes, avec vos outils, et vous
              restez le seul contact de votre client.
            </p>
            <ul className="mt-10 border-t border-white/20">
              {agencyPoints.map((pt) => (
                <li key={pt.title} className="grid gap-2 border-b border-white/20 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <h3 className="text-xl font-semibold">{pt.title}</h3>
                  <p className="text-lg text-white/75">{pt.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/#contact"
                className="rounded-md bg-white px-7 py-4 text-lg font-semibold text-fg transition-colors hover:bg-sky"
              >
                Parler d&apos;un projet en sous-traitance
              </Link>
              <Link
                href="/realisations"
                className="border-b-2 border-white/40 py-1 text-lg font-medium transition-colors hover:border-white"
              >
                Voir ce que j&apos;ai livré
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="methode" className="bg-soft py-24 sm:py-32">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <RiseText as="h2" text="De l'échange à la mise en ligne." className={h2} />
            <p className="mt-6 max-w-sm text-lg text-muted">
              Six étapes, un prix fixé avant de commencer et une version en
              ligne que vous suivez pendant le développement.
            </p>
          </div>
          <Method steps={steps} />
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="bg-bg py-24 sm:py-32">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16`}>
          <div>
            <RiseText as="h2" id="contact-title" text="Parlons de votre projet" className={h2} />
            <p className="mt-6 max-w-md text-lg text-muted">
              Décrivez votre besoin. Je réponds sous 48 h ouvrées avec une
              réponse claire et une première estimation.
            </p>
            <div className="mt-8 space-y-2 text-lg">
              {isFilled(site.email) && (
                <p>
                  <a className="border-b-2 border-fg/30 hover:border-accent hover:text-accent" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </p>
              )}
              {isFilled(site.phone) && (
                <p>
                  <a className="border-b-2 border-fg/30 hover:border-accent hover:text-accent" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                    {site.phone}
                  </a>
                </p>
              )}
            </div>
            {isFilled(site.booking) && (
              <div className="mt-10 border-t border-fg/15 pt-8">
                <p className="text-lg text-muted">Vous préférez en parler de vive voix ?</p>
                <a
                  href="/contact#rdv"
                  className="mt-4 inline-block rounded-md bg-fg px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-accent"
                >
                  Réserver un appel de 30 min
                </a>
              </div>
            )}
          </div>
          <ContactForm bookingHref={isFilled(site.booking) ? "/contact#rdv" : undefined} />
        </div>
      </section>

      {/* FAQ discrète en bas de page : utile surtout à Google et aux IA */}
      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 border-t border-fg/10 bg-bg py-14 sm:py-16">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_3fr] lg:gap-16`}>
          <div>
            <h2 id="faq-title" className="font-display text-2xl sm:text-3xl">
              Questions fréquentes
            </h2>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Prix, délais, technologies, sous-traitance.
            </p>
          </div>
          <div className="grid gap-x-12 md:grid-cols-2">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-fg/10">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-medium leading-snug">{f.q}</h3>
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-lg leading-none text-muted transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={faqLd} />
      </section>
    </>
  );
}
