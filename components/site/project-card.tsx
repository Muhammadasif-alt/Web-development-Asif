import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { projectShot, type Project } from "@/lib/projects-data";
import { Badge } from "@/components/ui/badge";

/**
 * One project as a grid tile — used on the home Selected Work grid
 * (3 per row on desktop). Big screenshot on top, plain text below.
 */
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="flex flex-col">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-2xl bg-mist"
        aria-label={`${project.title} — view live site`}
      >
        <Image
          src={projectShot(project.url)}
          alt={`${project.title} website`}
          width={900}
          height={675}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </a>
      <p className="mt-5 font-mono text-sm font-semibold text-mint">
        {String(index + 1).padStart(2, "0")} — {project.category}
      </p>
      <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-teal">
        {project.title}
      </h3>
      <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">
        {project.desc}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge variant="mint">{project.tag}</Badge>
        {project.stack.map((t) => (
          <Badge key={t} variant="outline" className="border-border text-muted-foreground">
            {t}
          </Badge>
        ))}
      </div>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal underline decoration-mint decoration-2 underline-offset-4 transition-colors hover:text-mint"
      >
        View live site <ArrowUpRight className="size-4" />
      </a>
    </article>
  );
}
