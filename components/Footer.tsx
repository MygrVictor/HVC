import Image from "next/image";
import Link from "next/link";
import RiseText from "@/components/RiseText";
import { ConsentLink } from "@/components/Consent";
import { services } from "@/data/services";
import { isFilled, site } from "@/data/site";
import logo from "@/public/logo.png";

const pages = [
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
  ...(isFilled(site.booking) ? [{ href: "/contact#rdv", label: "Prendre rendez-vous" }] : []),
  { href: "/mentions-legales", label: "Mentions légales" },
];

const col = "font-semibold text-white";
const item =
  "inline-block py-1 text-white/70 transition duration-200 hover:translate-x-1 hover:text-white";

export default function Footer() {
  const hasEmail = isFilled(site.email);
  const hasPhone = isFilled(site.phone);

  return (
    <footer className="overflow-hidden bg-fg text-white">
      <div className="mx-auto max-w-[96rem] px-5 pt-20 sm:px-8 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
          <div>
            <Link
              href="/"
              aria-label="HVC Agency, accueil"
              className="inline-block w-32 rounded-md bg-white p-2.5"
            >
              <Image src={logo} alt="HVC Agency" sizes="128px" className="h-auto w-full" />
            </Link>
            <p className="mt-6 max-w-xs text-lg leading-snug text-white/80">
              Sites, SaaS, connexions API et IA pour les PME, les indépendants
              et les agences web.
            </p>
          </div>

          <nav aria-label="Services">
            <h2 className={col}>Services</h2>
            <ul className="mt-4">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className={item}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Pages du site">
            <h2 className={col}>Agence</h2>
            <ul className="mt-4">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={item}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={col}>Contact</h2>
            <ul className="mt-4">
              {hasEmail && (
                <li>
                  <a href={`mailto:${site.email}`} className={item}>
                    {site.email}
                  </a>
                </li>
              )}
              {hasPhone && (
                <li>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className={item}
                  >
                    {site.phone}
                  </a>
                </li>
              )}
              {!hasEmail && !hasPhone && (
                <li>
                  <Link href="/#contact" className={item}>
                    Écrire via le formulaire
                  </Link>
                </li>
              )}
              <li className="py-1 text-white/70">SIRET {site.siret}</li>
              <li className="py-1 text-white/70">{site.area}</li>
            </ul>
          </div>
        </div>

        {/* Le nom, en grand : les mots montent quand on arrive en bas de page */}
        <div aria-hidden className="mt-20 pb-4 sm:mt-24 sm:pb-6">
          <RiseText
            as="p"
            text="Hub Visibility Connection"
            className="font-display text-[clamp(3rem,12.2vw,15rem)] leading-[0.92] text-accent"
          />
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/15 py-6 text-sm text-white/60">
          <p>
            © {new Date().getFullYear()} HVC Agency
            {isFilled(site.analyticsId) && (
              <>
                {" · "}
                <ConsentLink className="underline-offset-4 hover:text-white hover:underline" />
              </>
            )}
          </p>
          <p>Conçu et développé à la main, sans thème ni WordPress.</p>
        </div>
      </div>
    </footer>
  );
}
