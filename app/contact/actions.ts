"use server";

import { Resend } from "resend";
import { isFilled, site } from "@/data/site";

export type State = { ok: boolean; message: string } | null;

const sent = "Je vous réponds sous 48 h ouvrées.";

/** Que proposer quand le formulaire ne peut pas partir : l'email s'il est affiché, sinon un appel. */
function fallback(start: string) {
  if (isFilled(site.email)) return `${start} Écrivez-moi à ${site.email}.`;
  // le formulaire ajoute alors son lien « Réservez plutôt un appel »
  if (isFilled(site.booking)) return start;
  return `${start} Réessayez un peu plus tard.`;
}

export async function sendContact(_: State, form: FormData): Promise<State> {
  // Honeypot rempli = bot : on fait semblant que tout s'est bien passé
  if (String(form.get("website") ?? "").trim())
    return { ok: true, message: sent };

  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const project = String(form.get("project") ?? "").trim();
  const need = String(form.get("need") ?? "").slice(0, 100);
  const company = String(form.get("company") ?? "").trim().slice(0, 200);
  const phone = String(form.get("phone") ?? "").trim().slice(0, 40);

  if (
    !name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !project ||
    name.length > 200 ||
    project.length > 5000
  ) {
    return {
      ok: false,
      message: "Merci de remplir le nom, un email valide et le projet.",
    };
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error("Formulaire de contact : RESEND_API_KEY ou CONTACT_TO_EMAIL manquant.");
    return { ok: false, message: fallback("L'envoi n'a pas pu se faire.") };
  }

  const lines = [`Nom : ${name}`, `Email : ${email}`];
  if (company) lines.push(`Entreprise ou agence : ${company}`);
  if (phone) lines.push(`Téléphone : ${phone}`);
  lines.push(`Besoin : ${need || "non précisé"}`, "", project);

  const { error } = await new Resend(key).emails.send({
    from:
      process.env.CONTACT_FROM_EMAIL ?? "HVC Agency <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `Nouveau projet${need ? ` (${need})` : ""} : ${name}${company ? `, ${company}` : ""}`,
    text: lines.join("\n"),
  });

  if (error) {
    console.error("Formulaire de contact : échec Resend", error);
    return { ok: false, message: fallback("L'envoi a échoué.") };
  }
  return { ok: true, message: sent };
}
