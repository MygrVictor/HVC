import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ProjectCover from "@/components/ProjectCover";
import { isTodo, projects } from "@/data/projects";
import { breadcrumb, orgId, pageMeta } from "@/data/seo";
import { site } from "@/data/site";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const img = p.images[0];
  return pageMeta({
    title: `${p.title} (${p.category})`,
    description: p.description,
    path: `/realisations/${p.slug}`,
    ...(img && { image: { url: img.src, alt: img.alt } }),
  });
}

/** Une section de l'étude de cas : un titre à gauche, le contenu à droite. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-fg/20 py-12 md:grid-cols-[1fr_2fr] md:gap-12">
      <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const img = p.images[0];
  const hasUrl = !isTodo(p.url);
  const hasStack = !!p.stack && p.stack.length > 0 && !p.stack.some(isTodo);

  return (
    <>
      <PageHero title={p.title} kicker={p.description}>
        <Link
          href="/realisations"
          className="mt-8 inline-block border-b-2 border-fg/30 py-1 font-medium transition-colors hover:border-accent hover:text-accent"
        >
          Toutes les réalisations
        </Link>
      </PageHero>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative z-10 -mt-6 overflow-hidden rounded-md bg-soft sm:-mt-10">
          <div className="relative aspect-[4/3] sm:aspect-[16/9]">
            {img ? (
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <ProjectCover kind={p.cover} title={p.title} />
            )}
          </div>
        </div>

        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="text-muted">Client</dt>
            <dd className="mt-1 text-lg font-medium">{p.client}</dd>
          </div>
          <div>
            <dt className="text-muted">Type de projet</dt>
            <dd className="mt-1 text-lg font-medium">{p.category}</dd>
          </div>
          {hasUrl && (
            <div>
              <dt className="text-muted">Site</dt>
              <dd className="mt-1 text-lg font-medium">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b-2 border-fg/30 hover:border-accent hover:text-accent"
                >
                  Voir le site en ligne
                </a>
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-16">
          <Block title="Le besoin">
            <p className="max-w-2xl text-xl leading-relaxed">{p.need}</p>
          </Block>
          <Block title="Ce que j'ai fait">
            <ul className="max-w-2xl divide-y divide-line">
              {p.work.map((w) => (
                <li key={w} className="py-4 text-xl leading-snug first:pt-0">
                  {w}
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Ce que ça change">
            <p className="max-w-2xl text-xl leading-relaxed">{p.benefit}</p>
          </Block>
          {!isTodo(p.result) && (
            <Block title="Résultat">
              <p className="max-w-2xl text-xl leading-relaxed">{p.result}</p>
            </Block>
          )}
          {hasStack && (
            <Block title="Technologies">
              <p className="max-w-2xl text-xl leading-relaxed">
                {p.stack!.join(", ")}.
              </p>
            </Block>
          )}
          <Block title="Ma méthode">
            <p className="max-w-2xl text-xl leading-relaxed text-muted">
              Code sur mesure, sans thème ni WordPress, et un seul interlocuteur
              du premier échange à la mise en ligne.
            </p>
          </Block>
        </div>
      </div>

      {/* Projet suivant */}
      <section className="mt-12 bg-fg py-20 text-white sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-white/70">Projet suivant</p>
          <Link
            href={`/realisations/${next.slug}`}
            className="mt-4 block font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] underline decoration-white/0 decoration-[0.05em] underline-offset-[0.1em] transition-[text-decoration-color] hover:decoration-white"
          >
            {next.title}
          </Link>
          <p className="mt-8 max-w-xl text-lg text-white/80">
            Vous avez un besoin du même genre ?{" "}
            <Link
              href="/#contact"
              className="border-b-2 border-white/40 font-medium text-white hover:border-white"
            >
              Parlons-en
            </Link>
            .
          </p>
        </div>
      </section>
      <JsonLd
        data={[
          {
            "@type": "CreativeWork",
            "@id": `${site.url}/realisations/${p.slug}#projet`,
            name: p.title,
            headline: `${p.title} (${p.category})`,
            description: p.description,
            url: `${site.url}/realisations/${p.slug}`,
            genre: p.category,
            inLanguage: "fr-FR",
            creator: { "@id": orgId },
            ...(img && { image: site.url + img.src }),
            ...(hasStack && { keywords: p.stack!.join(", ") }),
            ...(hasUrl && { sameAs: p.url }),
            about: { "@type": "Organization", name: p.client.split(",")[0] },
          },
          breadcrumb(["Réalisations", "/realisations"], [p.title, `/realisations/${p.slug}`]),
        ]}
      />
    </>
  );
}
