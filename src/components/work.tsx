import { useState } from "react";

import { categories, projects, type Category } from "@/lib/site";
import { ProjectCard } from "@/components/project-card";

const priorities: Record<string, number> = { "iit-madras": 0, phfi: 1 };
const orderedProjects = [...projects].sort(
  (a, b) => (priorities[a.slug] ?? 2) - (priorities[b.slug] ?? 2),
);

type Filter = "All" | Category;

const labels: Record<Filter, string> = {
  All: "All",
  Climate: "Climate",
  "Risk & Controls": "Risk",
  "Research & Finance": "Research",
  "Finance & Ventures": "Finance",
};

export function Work() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const visibleProjects =
    activeFilter === "All"
      ? orderedProjects
      : orderedProjects.filter((project) => project.category === activeFilter);

  return (
    <section id="work" aria-labelledby="work-heading" className="relative z-20">
      <div className="shell work-toolbar">
        <div className="min-w-0">
          <h2
            id="work-heading"
            className="font-display text-3xl leading-none tracking-[-0.04em] text-fg sm:text-4xl"
          >
            Selected work
          </h2>
        </div>

        <nav
          aria-label="Filter work by category"
          className="relative z-30 shrink-0 pointer-events-auto"
        >
          <div className="work-filters flex flex-wrap items-center">
            {categories.map((category) => {
              const active = activeFilter === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={active}
                  className={`
                      pointer-events-auto
                      cursor-pointer
                      border-b
                      pb-1
                      text-xs
                      tracking-[0.08em]
                      uppercase
                      transition-colors
                      ${
                        active
                          ? "border-accent font-semibold text-fg"
                          : "border-transparent text-muted hover:text-fg"
                      }
                    `}
                >
                  {labels[category]}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      <div className="border-b border-border">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} featured={index === 0} />
        ))}
      </div>
    </section>
  );
}
