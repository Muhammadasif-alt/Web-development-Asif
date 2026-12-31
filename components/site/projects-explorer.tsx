"use client";

import { useMemo, useState } from "react";

import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
} from "@/lib/projects-data";
import { ProjectRow } from "@/components/site/project-row";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Filter = (typeof PROJECT_FILTERS)[number];

/** Filterable list of every live project. Filter buttons are shadcn Buttons. */
export function ProjectsExplorer() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === (filter as ProjectCategory)),
    [filter]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {PROJECT_FILTERS.map((f) => {
          const count =
            f === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === f).length;
          const active = filter === f;
          return (
            <Button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              variant={active ? "default" : "outline"}
              className={cn(
                "rounded-full font-semibold",
                active
                  ? "bg-teal text-white hover:bg-teal-deep"
                  : "border-teal/25 bg-transparent text-teal hover:bg-mist"
              )}
            >
              {f}
              <span className={cn("font-mono text-xs", active ? "text-mint" : "text-mint")}>
                {count}
              </span>
            </Button>
          );
        })}
      </div>

      <p className="mt-6 text-muted-foreground" aria-live="polite">
        Showing {visible.length} of {PROJECTS.length} live projects
        {filter !== "All" ? ` in ${filter}` : ""}.
      </p>

      <div className="mt-12 flex flex-col gap-16 lg:gap-24">
        {visible.map((p, i) => (
          <ProjectRow key={p.title} project={p} index={i} flip={i % 2 === 1} />
        ))}
      </div>
    </div>
  );
}
