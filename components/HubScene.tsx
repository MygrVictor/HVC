"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Partner } from "@/data/partners";

gsap.registerPlugin(ScrollTrigger);

const W = 800;
const H = 640;
const CX = 400;
const CY = 320;
const RX = 300;
const RY = 235;
const NODE_R = 46;
const HUB_R = 84;

const steps = [
  { word: "Hub", text: "Un seul point d'entrée pour tout votre projet : je m'occupe du site, des outils et de la facture." },
  { word: "Visibility", text: "Des sites et des applications que vos clients trouvent, comme ceux de ces sept entreprises." },
  { word: "Connection", text: "Vos outils reliés entre eux : les commandes, le stock et la caisse se parlent, plus de double saisie." },
];

const initials = (name: string) =>
  name
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

/**
 * Scène épinglée : le nom HVC expliqué par le mouvement.
 * Hub → Visibility → Connection.
 */
export default function HubScene({ partners }: { partners: Partner[] }) {
  const root = useRef<HTMLElement>(null);

  const nodes = partners.map((p, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / partners.length;
    return {
      ...p,
      x: +(CX + RX * Math.cos(a)).toFixed(1),
      y: +(CY + RY * Math.sin(a)).toFixed(1),
    };
  });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const origin = { transformOrigin: "50% 50%" };
        gsap.set(".hub", { scale: 0, ...origin });
        gsap.set(".node", { scale: 0, ...origin });
        gsap.set(".link", { strokeDashoffset: 1 });
        gsap.set(".node-label", { opacity: 0 });
        gsap.set(".packets", { opacity: 0 });
        gsap.set(".hw-1, .hw-2", { opacity: 0.18 });
        gsap.set(".hs-1, .hs-2", { opacity: 0 });

        nodes.forEach((n, i) => {
          gsap.fromTo(
            `.pk-${i}`,
            { attr: { cx: CX, cy: CY } },
            {
              attr: { cx: n.x, cy: n.y },
              duration: 1.8 + i * 0.17,
              ease: "power1.inOut",
              repeat: -1,
              repeatDelay: 0.5,
              delay: i * 0.25,
            },
          );
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=320%",
            pin: true,
            scrub: 0.5,
          },
        });

        // 1 · Hub
        tl.to(".hub", { scale: 1, duration: 1, ease: "back.out(1.5)" }, 0);

        // 2 · Visibility
        tl.to(".hw-0", { opacity: 0.18, duration: 0.4 }, 1.5)
          .to(".hs-0", { opacity: 0, duration: 0.3 }, 1.5)
          .to(".hw-1", { opacity: 1, duration: 0.4 }, 1.5)
          .to(".hs-1", { opacity: 1, duration: 0.4 }, 1.7)
          .to(".node", { scale: 1, duration: 0.55, stagger: 0.14, ease: "back.out(1.7)" }, 1.6)
          .to(".node-label", { opacity: 1, duration: 0.4, stagger: 0.14 }, 1.8);

        // 3 · Connection
        tl.to(".hw-1", { opacity: 0.18, duration: 0.4 }, 3.4)
          .to(".hs-1", { opacity: 0, duration: 0.3 }, 3.4)
          .to(".hw-2", { opacity: 1, duration: 0.4 }, 3.4)
          .to(".hs-2", { opacity: 1, duration: 0.4 }, 3.6)
          .to(".link", { strokeDashoffset: 0, duration: 0.7, stagger: 0.12 }, 3.5)
          .to(".packets", { opacity: 1, duration: 0.3 }, 4.6)
          .to({}, { duration: 0.8 });
      }, el);
      return () => ctx.revert();
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // La div extérieure appartient à React. GSAP glisse sa div d'épinglage
  // (pin-spacer) entre elle et la section : sans elle, React ne retrouve plus
  // la section en quittant la page et l'application plante.
  return (
    <div>
    <section
      ref={root}
      aria-label="Hub Visibility Connection"
      className="relative min-h-[100svh] overflow-hidden bg-accent text-white"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-[96rem] items-center gap-4 px-5 pb-6 pt-24 sm:px-8 lg:grid-cols-[5fr_7fr] lg:gap-10 lg:pt-20">
        <div>
          <ul>
            {steps.map((s, i) => (
              <li
                key={s.word}
                className={`hw-${i} font-display text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.95]`}
              >
                {s.word}
              </li>
            ))}
          </ul>
          <div className="hub-sentences relative mt-5 h-28 max-w-md sm:h-24 lg:mt-8" aria-live="off">
            {steps.map((s, i) => (
              <p
                key={s.word}
                className={`hub-sentence hs-${i} absolute inset-x-0 top-0 text-lg leading-snug text-white/90 lg:text-xl`}
              >
                {s.text}
              </p>
            ))}
          </div>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Le hub HVC relié à sept clients"
          className="mx-auto h-auto max-h-[52svh] w-full lg:max-h-[82svh]"
        >
          <defs>
            {nodes.map((n, i) => (
              <clipPath key={n.name} id={`clip-${i}`}>
                <circle r={NODE_R - 5} />
              </clipPath>
            ))}
          </defs>

          <g>
            {nodes.map((n) => (
              <path
                key={n.name}
                className="link"
                d={`M${CX} ${CY}L${n.x} ${n.y}`}
                pathLength={1}
                fill="none"
                stroke="#fff"
                strokeOpacity={0.75}
                strokeWidth={2}
                strokeDasharray={1}
              />
            ))}
          </g>

          <g className="packets">
            {nodes.map((n, i) => (
              <circle key={n.name} className={`pk-${i}`} r={5} cx={CX} cy={CY} fill="#fff" />
            ))}
          </g>

          {nodes.map((n, i) => (
            <g key={n.name} transform={`translate(${n.x} ${n.y})`}>
              <g className="node">
                <circle r={NODE_R} fill={n.bg ?? "#fff"} />
                {n.src ? (
                  <image
                    href={n.src}
                    x={-(NODE_R - 5)}
                    y={-(NODE_R - 5)}
                    width={(NODE_R - 5) * 2}
                    height={(NODE_R - 5) * 2}
                    preserveAspectRatio={n.fit === "cover" ? "xMidYMid slice" : "xMidYMid meet"}
                    clipPath={`url(#clip-${i})`}
                  />
                ) : (
                  // pas de logo : les initiales
                  <text y={8} textAnchor="middle" fontSize={22} fontWeight={700} fill="#18265a" opacity={0.6}>
                    {initials(n.name)}
                  </text>
                )}
              </g>
              <text
                className="node-label"
                y={NODE_R + 22}
                textAnchor="middle"
                fontSize={17}
                fontWeight={600}
                fill="#fff"
              >
                {n.name}
              </text>
            </g>
          ))}

          <g className="hub" transform={`translate(${CX} ${CY})`}>
            <circle r={HUB_R} fill="#fff" />
            <image href="/logo.png" x={-58} y={-29} width={116} height={58} preserveAspectRatio="xMidYMid meet" />
          </g>
        </svg>
      </div>
    </section>
    </div>
  );
}
