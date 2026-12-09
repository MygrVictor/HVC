import { faq } from "@/data/faq";
import { isTodo, projects } from "@/data/projects";
import { services, steps } from "@/data/services";
import { isFilled, site } from "@/data/site";

/**
 * /llms.txt : le site résumé en Markdown pour les assistants IA (ChatGPT, Claude,
 * Perplexity…), construit à partir des mêmes données que les pages.
 */
export const dynamic = "force-static";

export function GET() {
  const u = site.url;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.summary}`,
    "",
    "## En bref",
    "",
    `- Nom : ${site.fullName}`,
    `- Activité : agence web, développement sur mesure (sites, SaaS, API, IA)`,
    `- Basée : ${site.area}`,
    `- Zone d'intervention : Nantes, Pornic, Pays de Retz, Saint-Nazaire et Loire-Atlantique sur place ; partout en France à distance`,
    `- Clients : PME, indépendants, agences web (sous-traitance en marque blanche)`,
    `- Méthode : devis à prix fixe avant de commencer, maquettes validées, version en ligne pour suivre le développement`,
    `- Technologies : code sur mesure sans thème ni WordPress (Next.js, React, Node.js, PostgreSQL)`,
    `- Délai de réponse : 48 h ouvrées`,
    ...(isFilled(site.email) ? [`- Email : ${site.email}`] : []),
    ...(isFilled(site.phone) ? [`- Téléphone : ${site.phone}`] : []),
    `- Contact et prise de rendez-vous : ${u}/contact`,
    `- SIRET : ${site.siret}`,
    "",
    "## Services",
    "",
    ...services.map(
      (s) => `- [${s.title}](${u}/services#${s.id}) : ${s.text} (${s.items.join(", ")})`,
    ),
    "",
    "## Déroulement d'un projet",
    "",
    ...steps.map((s, i) => `${i + 1}. ${s.title} : ${s.text}`),
    "",
    "## Réalisations",
    "",
    ...projects.map(
      (p) =>
        `- [${p.title}](${u}/realisations/${p.slug}) (${p.category}) : ${p.description}` +
        (p.stack && !p.stack.some(isTodo) ? ` Technologies : ${p.stack.join(", ")}.` : ""),
    ),
    "",
    "## Questions fréquentes",
    "",
    ...faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Pages",
    "",
    `- [Accueil](${u}/)`,
    `- [Services](${u}/services)`,
    `- [Réalisations](${u}/realisations)`,
    `- [À propos](${u}/a-propos)`,
    `- [Contact](${u}/contact)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
