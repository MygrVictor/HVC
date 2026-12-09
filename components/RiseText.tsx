"use client";

import { createElement, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
  className?: string;
  /** true : joue au chargement (hero). false : joue quand le titre entre à l'écran. */
  immediate?: boolean;
  delay?: number;
  /**
   * Ligne fixe affichée au-dessus des mots animés, dans le même élément :
   * pour le h1 de l'accueil, elle dit le métier et la ville aux moteurs de recherche.
   */
  eyebrow?: string;
  eyebrowClassName?: string;
};

/** Titre dont chaque mot monte de derrière un masque. */
export default function RiseText({
  text,
  as = "span",
  id,
  className,
  immediate = false,
  delay = 0,
  eyebrow,
  eyebrowClassName,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>(".rv-word");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(words, { y: 0, yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        // y:0 explicite : GSAP convertit sinon le translateY(%) du CSS en pixels
        { y: 0, yPercent: 118 },
        {
          y: 0,
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.055,
          delay,
          scrollTrigger: immediate
            ? undefined
            : { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [immediate, delay]);

  return createElement(
    as,
    { ref, id, className, "aria-label": eyebrow ? `${eyebrow}. ${text}` : text },
    eyebrow ? (
      <span key="eyebrow" aria-hidden className={eyebrowClassName}>
        {eyebrow}
      </span>
    ) : null,
    <span key="words" aria-hidden>
      {text.split(" ").map((w, i, all) => (
        <span key={`${i}-${w}`}>
          <span className="rv-mask">
            <span className="rv-word">{w}</span>
          </span>
          {i < all.length - 1 ? " " : null}
        </span>
      ))}
    </span>,
  );
}
