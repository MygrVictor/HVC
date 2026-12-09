"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Step = { title: string; text: string };

/** Liste des étapes : la ligne se remplit et chaque étape s'allume au passage. */
export default function Method({ steps }: { steps: Step[] }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".method-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ol,
              start: "top 60%",
              end: "bottom 60%",
              scrub: true,
            },
          },
        );
        ol.querySelectorAll<HTMLElement>(".step").forEach((li) => {
          ScrollTrigger.create({
            trigger: li,
            start: "top 60%",
            end: "bottom 60%",
            toggleClass: { targets: li, className: "is-on" },
          });
        });
      }, ol);
      return () => ctx.revert();
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      ol.querySelectorAll(".step").forEach((li) => li.classList.add("is-on"));
      gsap.set(".method-fill", { scaleY: 1 });
    });

    return () => mm.revert();
  }, []);

  return (
    <ol ref={list} className="relative pl-16">
      <span aria-hidden className="absolute bottom-0 left-4 top-0 w-0.5 bg-line" />
      <span
        aria-hidden
        className="method-fill absolute bottom-0 left-4 top-0 w-0.5 origin-top bg-accent"
        style={{ transform: "scaleY(0)" }}
      />
      {steps.map((s, i) => (
        <li key={s.title} className="step relative py-8">
          <span className="step-dot absolute -left-[4.125rem] top-9 grid h-9 w-9 place-items-center rounded-full border-2 border-line bg-bg text-sm font-semibold">
            {i + 1}
          </span>
          <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl">{s.title}</h3>
          <p className="mt-3 max-w-md text-lg text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
