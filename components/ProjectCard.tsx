import Image from "next/image";
import Link from "next/link";
import ProjectCover from "@/components/ProjectCover";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const img = project.images[0];
  return (
    <article>
      <Link href={`/realisations/${project.slug}`} className="group block">
        <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-soft">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            {img ? (
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <ProjectCover kind={project.cover} title={project.title} />
            )}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="font-display text-4xl transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <p className="text-muted">{project.category}</p>
        </div>
        <p className="mt-3 max-w-xl text-lg text-muted">{project.description}</p>
        <p className="mt-4 inline-block border-b-2 border-fg/30 py-1 font-medium transition-colors group-hover:border-accent group-hover:text-accent">
          Lire l&apos;étude de cas
        </p>
      </Link>
    </article>
  );
}
