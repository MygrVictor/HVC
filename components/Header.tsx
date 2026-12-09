"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "@/public/logo.png";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#agences", label: "Agences" },
  { href: "/#methode", label: "Méthode" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme le menu mobile au changement de page
  useEffect(() => setOpen(false), [pathname]);

  const current = (href: string) =>
    !href.startsWith("/#") && pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-bg transition-shadow duration-300 ${
        scrolled || open ? "shadow-[0_1px_0_var(--line)]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[96rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="HVC Agency, accueil" className="block">
          <Image src={logo} alt="HVC Agency" priority sizes="80px" className="h-8 w-auto" />
        </Link>

        <nav aria-label="Navigation principale" className="flex items-center gap-5 lg:gap-8">
          <ul className="hidden items-center gap-5 md:flex lg:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current(l.href) ? "page" : undefined}
                  className={`whitespace-nowrap border-b-2 py-1 transition-colors ${
                    current(l.href)
                      ? "border-accent text-accent"
                      : "border-transparent hover:border-fg/30"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/contact#rdv"
              className="whitespace-nowrap rounded-md border-2 border-fg px-4 py-2 font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <span className="lg:hidden">Rendez-vous</span>
              <span className="hidden lg:inline">Prendre rendez-vous</span>
            </Link>
            <Link
              href="/#contact"
              className="whitespace-nowrap rounded-md border-2 border-fg bg-fg px-4 py-2 font-semibold text-white transition-colors hover:border-accent hover:bg-accent"
            >
              Contact
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="font-semibold md:hidden"
          >
            {open ? "Fermer" : "Menu"}
          </button>
        </nav>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-line bg-bg px-5 pb-6 pt-2 md:hidden"
      >
        <ul>
          {[
            ...links,
            { href: "/contact#rdv", label: "Prendre rendez-vous" },
            { href: "/#contact", label: "Contact" },
          ].map((l) => (
            <li key={l.href} className="border-b border-line">
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-4 font-display text-3xl"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
