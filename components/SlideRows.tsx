"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Liste dont chaque ligne arrive de son côté pendant le défilement :
 * la 1re de la gauche, la 2e de la droite, etc. Mouvement réduit : tout est déjà en place.
 * Le parent doit couper le débordement horizontal (overflow-x: clip).
 */
export default function SlideRows({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        Array.from(ul.children).forEach((li, i) => {
          gsap.fromTo(
            li,
            { xPercent: i % 2 === 0 ? -45 : 45, opacity: 0 },
            {
              xPercent: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: li,
                start: "top 98%",
                end: "top 62%",
                scrub: 0.6,
              },
            },
          );
        });
      }, ul);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <ul ref={list} className={className}>
      {children}
    </ul>
  );
}
