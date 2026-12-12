import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import { OptimizedImage } from "@/components/OptimizedImage";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: PortfolioProject;
  aspectClass?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}

export function ProjectCard({
  project,
  aspectClass,
  sizes = "(min-width: 1024px) 45vw, (min-width: 768px) 50vw, 100vw",
  className,
  priority = false,
}: ProjectCardProps) {
  return (
    <article className={cn("group", className)}>
      <a
        href={project.behanceUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="OPEN"
        aria-label={`${project.title} — ${project.category} (${project.year}). View project on Behance in a new tab`}
        className="block focus-visible:outline-2 focus-visible:outline-accent"
      >
        <div className="relative overflow-hidden border border-border bg-surface">
          <OptimizedImage
            src={project.image}
            alt={project.imageAlt}
            width={project.width}
            height={project.height}
            sizes={sizes}
            priority={priority}
            className={aspectClass ?? project.aspectClass}
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-[2px] border border-border bg-background/90 px-2.5 py-1 type-meta text-foreground transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
            <span>Behance</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-border pb-3">
          <div className="flex items-baseline gap-3">
            <span className="type-meta text-muted-foreground">{project.index}</span>
            <h3 className="type-h3 text-foreground transition-colors group-hover:text-accent-text">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 type-meta text-muted-foreground">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>
        </div>

        <p className="mt-3 max-w-xl type-body-sm text-muted-foreground">{project.summary}</p>
      </a>
    </article>
  );
}
