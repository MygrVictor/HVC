"use client";

import { useState } from "react";
import { categories, type Category, type Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Category | null>(null);
  // On ne propose que les catégories qui ont au moins un projet
  const present = categories.filter((c) => projects.some((p) => p.category === c));
  const shown = filter ? projects.filter((p) => p.category === filter) : projects;
  const options: (Category | null)[] = [null, ...present];

  return (
    <>
      <div role="group" aria-label="Filtrer par catégorie" className="flex flex-wrap gap-2">
        {options.map((c) => (
          <button
            key={c ?? "all"}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-md border-2 px-4 py-2 font-medium transition-colors ${
              filter === c
                ? "border-fg bg-fg text-white"
                : "border-fg/20 hover:border-fg"
            }`}
          >
            {c ?? "Tout"}
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
