import { ArrowUpRight, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/site";
import { ProjectVisual } from "@/components/project-visual";

type ProjectCardProps = {
  project: Project;
  index: number;
  featured?: boolean;
};

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const href = project.href;
  const cta = project.cta;
  const external = href?.startsWith("http") ?? false;
  const isDownload = href?.toLowerCase().endsWith(".xlsx") ?? false;
  const openInNewTab = external || /\.(html|pdf)(?:[?#].*)?$/i.test(href ?? "");

  const cardLayout = cn(
    "grid overflow-hidden md:grid-cols-2",
    featured ? "md:min-h-[19rem]" : "md:min-h-[16rem]",
  );

  const cardContent = (
    <>
      <div className="relative overflow-hidden bg-surface">
        <ProjectVisual slug={project.slug} />
      </div>

      <div className="project-copy-panel flex flex-col justify-center px-5 py-5 sm:px-8 sm:py-6">
        <p className="kicker">
          {number} / {project.category} · {project.year}
        </p>

        <h3 className="project-title mt-3 text-4xl leading-[0.95] tracking-[-0.035em] text-fg sm:text-[2.75rem]">
          {project.slug === "iit-madras"
            ? "Nature risk & biodiversity finance"
            : project.slug === "phfi"
              ? "Healthcare decarbonization"
              : project.title}
        </h3>

        <p className="mt-3 font-display text-base italic leading-tight tracking-[-0.01em] text-muted sm:text-lg">
          {project.slug === "iit-madras"
            ? "Research at IIT Madras"
            : project.slug === "phfi"
              ? "Emissions inventory & reduction options"
              : project.deck}
        </p>

        <p className="project-copy mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted sm:text-base">
          {project.summary}
        </p>

        <p className="mt-5 text-[0.65rem] font-semibold tracking-[0.16em] text-fg uppercase">
          {project.client}
        </p>

        {href && cta ? (
          <span className="project-card-action">
            {cta}{" "}
            {isDownload ? (
              <Download size={15} aria-hidden="true" />
            ) : (
              <ArrowUpRight size={15} aria-hidden="true" />
            )}
          </span>
        ) : null}
      </div>
    </>
  );

  return (
    <article className="project-card group border-t border-border">
      {href ? (
        <a
          href={href}
          className={cn(
            cardLayout,
            "project-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-bg",
          )}
          aria-label={`${cta ?? "View project"}: ${project.title}`}
          {...(openInNewTab ? { target: "_blank", rel: "noreferrer" } : {})}
          {...(isDownload ? { download: true } : {})}
        >
          {cardContent}
        </a>
      ) : (
        <div className={cardLayout}>{cardContent}</div>
      )}
    </article>
  );
}
