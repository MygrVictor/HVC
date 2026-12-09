/** Mesure d'audience : rien ne part tant que le visiteur n'a pas accepté (voir Consent.tsx). */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const consentKey = "hvc-consent";
/** Le choix est redemandé au bout de 6 mois (la CNIL recommande 13 mois au plus). */
export const consentMaxAge = 1000 * 60 * 60 * 24 * 182;
/** Événement qui rouvre le bandeau (lien « Gérer les cookies »). */
export const openConsentEvent = "hvc:open-consent";

export type Choice = "granted" | "denied";

export function readChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(consentKey);
    if (!raw) return null;
    const { v, t } = JSON.parse(raw) as { v: Choice; t: number };
    if (Date.now() - t > consentMaxAge) return null;
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveChoice(v: Choice) {
  try {
    localStorage.setItem(consentKey, JSON.stringify({ v, t: Date.now() }));
  } catch {
    /* navigation privée : le bandeau reviendra à la prochaine visite */
  }
}

/** Envoie un événement à Google (conversion Ads via Analytics). Sans accord : ne fait rien. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}
