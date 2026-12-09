"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import {
  type Choice,
  openConsentEvent,
  readChoice,
  saveChoice,
} from "@/components/analytics";

const btn =
  "rounded-md border-2 px-5 py-2.5 text-base font-semibold transition-colors";

/**
 * Bandeau cookies + balise Google (Analytics, et Ads si renseigné).
 * La balise n'est chargée qu'après « Accepter » : avant, aucun cookie, aucune requête vers Google.
 * Refuser est aussi simple qu'accepter, comme le demande la CNIL.
 */
export default function Consent({ analyticsId, adsId }: { analyticsId: string; adsId?: string }) {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const c = readChoice();
    setChoice(c);
    setOpen(c === null);
    const reopen = () => setOpen(true);
    window.addEventListener(openConsentEvent, reopen);
    return () => window.removeEventListener(openConsentEvent, reopen);
  }, []);

  const decide = (v: Choice) => {
    saveChoice(v);
    setOpen(false);
    if (v === "denied" && choice === "granted") {
      // Retrait de l'accord : on coupe et on recharge pour décharger la balise
      window.gtag?.("consent", "update", {
        ad_storage: "denied",
        analytics_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      for (const c of document.cookie.split(";")) {
        const name = c.split("=")[0].trim();
        if (/^(_ga|_gcl|_gid)/.test(name)) {
          document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, "")}`;
          document.cookie = `${name}=; Max-Age=0; path=/`;
        }
      }
      location.reload();
      return;
    }
    setChoice(v);
  };

  return (
    <>
      {choice === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});
gtag('js',new Date());gtag('config',${JSON.stringify(analyticsId)});${
              adsId ? `gtag('config',${JSON.stringify(adsId)});` : ""
            }`}
          </Script>
        </>
      )}

      {open && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookies et mesure d'audience"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-lg border border-fg/15 bg-bg p-5 shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-6"
        >
          <p className="text-base leading-relaxed">
            J&apos;utilise Google Analytics et Google Ads pour compter les visites et savoir
            si mes annonces amènent des demandes. Rien n&apos;est déposé sans votre accord.{" "}
            <Link href="/mentions-legales#cookies" className="underline hover:text-accent">
              En savoir plus
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => decide("granted")}
              className={`${btn} border-fg bg-fg text-white hover:border-accent hover:bg-accent`}
            >
              Accepter
            </button>
            <button
              type="button"
              onClick={() => decide("denied")}
              className={`${btn} border-fg bg-fg text-white hover:border-accent hover:bg-accent`}
            >
              Refuser
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Lien du pied de page pour revenir sur son choix. */
export function ConsentLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(openConsentEvent))}
      className={className}
    >
      Gérer les cookies
    </button>
  );
}
