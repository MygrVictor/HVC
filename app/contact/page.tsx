import type { Metadata } from "next";
import Booking from "@/components/Booking";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { breadcrumb, orgId, pageMeta } from "@/data/seo";
import { isFilled, site } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "Contact et prise de rendez-vous",
  description:
    "Parlez-moi de votre projet de site, de SaaS, d'intégration API ou d'IA. Réponse sous 48 h ouvrées, ou réservez directement un appel de 30 minutes.",
  path: "/contact",
});

export default function ContactPage() {
  const hasBooking = isFilled(site.booking);
  return (
    <>
      <PageHero
        kicker="Réponse sous 48 h ouvrées"
        title="Parlons de votre projet"
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 md:grid-cols-[1fr_2fr]">
        <dl className="space-y-8">
          {isFilled(site.email) && (
            <div>
              <dt className="text-sm text-muted">Email</dt>
              <dd className="mt-1 break-all font-display text-2xl">
                <a href={`mailto:${site.email}`} className="hover:text-accent">
                  {site.email}
                </a>
              </dd>
            </div>
          )}
          {isFilled(site.phone) && (
            <div>
              <dt className="text-sm text-muted">Téléphone</dt>
              <dd className="mt-1 font-display text-2xl">
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="hover:text-accent"
                >
                  {site.phone}
                </a>
              </dd>
            </div>
          )}
          {hasBooking && (
            <div>
              <dt className="text-sm text-muted">Vous préférez en parler ?</dt>
              <dd className="mt-2">
                <a
                  href="#rdv"
                  className="inline-block rounded-md bg-fg px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-accent"
                >
                  Réserver un appel
                </a>
              </dd>
            </div>
          )}
        </dl>
        <ContactForm bookingHref={hasBooking ? "#rdv" : undefined} />
      </div>

      {hasBooking && (
        <section id="rdv" aria-labelledby="rdv-title" className="scroll-mt-24 bg-soft py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="rdv-title" className="font-display text-4xl sm:text-5xl">
              Réserver un appel
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              Choisissez un créneau dans mon agenda. Vous recevez la
              confirmation par email, et le rendez-vous arrive directement
              chez moi.
            </p>
            <div className="mt-10 overflow-hidden rounded-md bg-white">
              <Booking calLink={site.booking} />
            </div>
          </div>
        </section>
      )}
      <JsonLd
        data={[
          {
            "@type": "ContactPage",
            url: `${site.url}/contact`,
            name: "Contacter HVC Agency",
            about: { "@id": orgId },
          },
          breadcrumb(["Contact", "/contact"]),
        ]}
      />
    </>
  );
}
