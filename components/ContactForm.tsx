"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { sendContact, type State } from "@/app/contact/actions";
import { track } from "@/components/analytics";

const needs = [
  "Un site vitrine",
  "Une boutique en ligne",
  "Une application ou un SaaS",
  "Relier mes outils entre eux",
  "Intégrer l'IA dans mes outils",
  "Sous-traitance pour mon agence",
  "Je ne sais pas encore",
];

const heading = "font-display text-4xl leading-[1] sm:text-5xl";
const input =
  "mt-2 block w-full rounded-md border-2 border-fg/20 bg-bg px-4 py-3.5 text-xl transition-colors focus:border-accent focus:outline-none";
const primary =
  "relative overflow-hidden rounded-md bg-fg px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-fg";
const link =
  "border-b-2 border-fg/30 py-1 text-lg font-medium transition-colors hover:border-accent hover:text-accent";

/**
 * Trois questions, une à la fois. Les réponses restent en mémoire quand on revient en arrière.
 * bookingHref : lien vers la prise de rendez-vous, proposée après l'envoi ou si l'envoi échoue.
 */
export default function ContactForm({ bookingHref }: { bookingHref?: string }) {
  const [state, action, pending] = useActionState(sendContact, null);
  const [acked, setAcked] = useState<State>(null);
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState("");
  const [project, setProject] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Conversion : demande envoyée (une fois par envoi réussi)
  useEffect(() => {
    if (state?.ok) track("generate_lead", { method: "formulaire", need });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    box.current
      ?.querySelector<HTMLElement>("[data-autofocus], input[type=radio]:checked")
      ?.focus();
  }, [step]);

  if (state?.ok && state !== acked) {
    return (
      <div role="status" className="step-in py-6">
        <p className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.95]">
          Message envoyé.
        </p>
        <p className="mt-6 max-w-md text-xl text-muted">{state.message}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          {bookingHref && (
            <a href={bookingHref} className={primary}>
              Réserver un appel
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setAcked(state);
              setStep(0);
              setNeed("");
              setProject("");
            }}
            className={link}
          >
            Écrire un autre message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      action={action}
      onKeyDown={(e) => {
        const tag = (e.target as HTMLElement).tagName;
        if (e.key === "Enter" && step < 2 && tag !== "TEXTAREA" && tag !== "BUTTON")
          e.preventDefault();
      }}
    >
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div aria-hidden className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1 flex-1 overflow-hidden bg-line">
            <span
              className="block h-full origin-left bg-accent transition-transform duration-500"
              style={{ transform: `scaleX(${i <= step ? 1 : 0})` }}
            />
          </span>
        ))}
      </div>
      <p className="mt-3 text-muted">Étape {step + 1} sur 3</p>

      <div ref={box} key={step} className="step-in mt-8">
        {step === 0 && (
          <fieldset>
            <legend className={heading}>Que voulez-vous construire ?</legend>
            <div className="mt-8 border-t border-fg/20">
              {needs.map((n) => (
                <div key={n} className="border-b border-fg/20">
                  <label className="row flex cursor-pointer items-center justify-between gap-4 py-5 sm:-mx-4 sm:px-4">
                    <input
                      type="radio"
                      name="need-choice"
                      value={n}
                      checked={need === n}
                      onChange={() => setNeed(n)}
                      className="peer sr-only"
                    />
                    <span className="font-display text-3xl sm:text-4xl">{n}</span>
                    <span
                      aria-hidden
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-current"
                    >
                      <span className="h-2.5 w-2.5 scale-0 rounded-full bg-current transition-transform duration-300" />
                    </span>
                  </label>
                </div>
              ))}
            </div>
            <button
              type="button"
              disabled={!need}
              onClick={() => setStep(1)}
              className={`${primary} mt-10`}
            >
              Continuer
            </button>
          </fieldset>
        )}

        {step === 1 && (
          <div>
            <label htmlFor="project" className={heading}>
              Racontez-moi votre projet.
            </label>
            <textarea
              id="project"
              name="project"
              data-autofocus
              rows={7}
              maxLength={5000}
              value={project}
              onChange={(e) => setProject(e.target.value)}
              placeholder="Ce que vous voulez faire, pour quand, et ce qui existe déjà."
              className={`${input} mt-8 resize-y`}
            />
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <button
                type="button"
                disabled={!project.trim()}
                onClick={() => setStep(2)}
                className={primary}
              >
                Continuer
              </button>
              <button type="button" onClick={() => setStep(0)} className={link}>
                Retour
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className={heading}>Comment vous répondre ?</h3>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="font-medium">
                  Nom
                </label>
                <input
                  id="name"
                  name="name"
                  data-autofocus
                  required
                  maxLength={200}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={input}
                />
              </div>
              <div>
                <label htmlFor="email" className="font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={input}
                />
              </div>
              <div>
                <label htmlFor="company" className="font-medium">
                  Entreprise ou agence <span className="font-normal text-muted">(facultatif)</span>
                </label>
                <input
                  id="company"
                  name="company"
                  maxLength={200}
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={input}
                />
              </div>
              <div>
                <label htmlFor="phone" className="font-medium">
                  Téléphone <span className="font-normal text-muted">(facultatif)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  maxLength={40}
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={input}
                />
              </div>
            </div>
            <input type="hidden" name="need" value={need} />
            <input type="hidden" name="project" value={project} />

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <button type="submit" disabled={pending} className={primary}>
                {pending ? "Envoi en cours" : "Envoyer le message"}
                {pending && (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-1 origin-left animate-[sending_1.2s_ease-in-out_infinite] bg-white/70"
                  />
                )}
              </button>
              <button type="button" onClick={() => setStep(1)} className={link}>
                Retour
              </button>
            </div>

            {state && !state.ok && (
              <p
                role="alert"
                className="mt-6 max-w-lg border-l-4 border-[#b3261e] pl-4 text-lg text-[#b3261e]"
              >
                {state.message}
                {bookingHref && (
                  <>
                    {" "}
                    <a href={bookingHref} className="font-semibold underline">
                      Réservez plutôt un appel.
                    </a>
                  </>
                )}
              </p>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
