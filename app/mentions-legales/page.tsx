import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/data/seo";
import { host, isFilled, site } from "@/data/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Mentions légales",
    description: "Mentions légales et données personnelles du site HVC Agency.",
    path: "/mentions-legales",
  }),
  robots: { index: false, follow: true },
};

const h2 = "text-sm font-medium text-accent";

export default function LegalPage() {
  return (
    <>
      <PageHero kicker="Informations" title="Mentions légales" />
      <div className="mx-auto grid max-w-3xl gap-10 px-5 py-12 text-lg sm:px-8">
        <section>
          <h2 className={h2}>Éditeur</h2>
          <p className="mt-3">
            {site.fullName}
            <br />
            SIRET : {site.siret}
            <br />
            Responsable de la publication : {site.publisher}
            <br />
            Adresse : {site.address}
            <br />
            Email : {site.email}
            {isFilled(site.phone) && (
              <>
                <br />
                Téléphone : {site.phone}
              </>
            )}
          </p>
        </section>
        <section>
          <h2 className={h2}>Hébergement</h2>
          <p className="mt-3">{host}</p>
        </section>
        <section>
          <h2 className={h2}>Données personnelles</h2>
          <p className="mt-3">
            Les informations envoyées par le formulaire de contact servent
            uniquement à répondre à votre demande. Elles ne sont ni cédées ni
            revendues. Pour les consulter ou les supprimer, écrivez à{" "}
            {site.email}.
          </p>
        </section>
        <section id="cookies" className="scroll-mt-24">
          <h2 className={h2}>Cookies et mesure d&apos;audience</h2>
          {isFilled(site.analyticsId) ? (
            <p className="mt-3">
              Avec votre accord seulement, le site utilise Google Analytics et Google Ads
              (Google Ireland Ltd) pour compter les visites et savoir si les annonces
              amènent des demandes de contact ou des rendez-vous. Ces outils déposent des
              cookies conservés 13 mois au plus. Votre choix est gardé 6 mois sur votre
              appareil ; vous pouvez le changer à tout moment avec le lien « Gérer les
              cookies » en bas de page. Si vous refusez, aucun cookie de mesure n&apos;est
              déposé et le site fonctionne normalement.
            </p>
          ) : (
            <p className="mt-3">
              Le site ne dépose aucun cookie de mesure d&apos;audience ni de publicité.
            </p>
          )}
          <p className="mt-3">
            L&apos;agenda de prise de rendez-vous est fourni par Cal.com, qui peut déposer
            les cookies nécessaires à son fonctionnement.
          </p>
        </section>
      </div>
    </>
  );
}
