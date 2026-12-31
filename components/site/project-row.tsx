import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { projectShot, type Project } from "@/lib/projects-data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * One project as a large editorial row — big screenshot, plain text beside it.
 * Deliberately not a small bordered card; the work itself is the visual.
 */
export function ProjectRow({
  project,
  index,
  flip = false,
}: {
  project: Project;
  index: number;
  flip?: boolean;
}) {
  return (
    <article className="grid items-center gap-6 lg:grid-cols-2 lg:gap-14">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("group block overflow-hidden rounded-2xl bg-mist", flip && "lg:order-2")}
        aria-label={`${project.title} — view live site`}
      >
        <Image
          src={projectShot(project.url)}
          alt={`${project.title} website`}
          width={900}
          height={675}
          className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </a>
      <div className={cn(flip && "lg:order-1")}>
        <p className="font-mono text-sm font-semibold text-mint">
          {String(index + 1).padStart(2, "0")} — {project.category}
        </p>
        <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-teal lg:text-4xl">
          {project.title}
        </h3>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">
          {project.desc}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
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
          className="mt-6 inline-flex items-center gap-1.5 font-semibold text-teal underline decoration-mint decoration-2 underline-offset-4 transition-colors hover:text-mint"
        >
          View live site <ArrowUpRight className="size-4" />
        </a>
      </div>
    </article>
  );
}
