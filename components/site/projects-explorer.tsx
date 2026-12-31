"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import {
  PROJECTS,
  PROJECT_FILTERS,
  projectShot,
  type ProjectCategory,
} from "@/lib/projects-data";

type Filter = (typeof PROJECT_FILTERS)[number];

/**
 * Filterable list of every live project — preview style: filter pills on
 * top, then full-width .project rows (big screenshot, text beside it,
 * alternating sides). Categories are the repo's own.
 */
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
      <div className="filters" role="tablist" aria-label="Filter projects">
        {PROJECT_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={filter === f ? "active" : undefined}
            onClick={() => setFilter(f)}
          >
            {f === "All" ? "All work" : f}
          </button>
        ))}
      </div>

      <p className="count-note" aria-live="polite" style={{ marginBottom: 8 }}>
        Showing {visible.length} of {PROJECTS.length} live projects
        {filter !== "All" ? ` in ${filter}` : ""}.
      </p>

      <div>
        {visible.map((p, i) => (
          <article key={p.title} className={`project${i % 2 === 1 ? " flip" : ""}`}>
            <a
              className="p-img"
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.title} — view live site`}
            >
              <Image
                src={projectShot(p.url)}
                alt={`${p.title} website`}
                width={1100}
                height={688}
                sizes="(max-width: 1020px) 100vw, 55vw"
              />
            </a>
            <div>
              <p className="p-cat">
                {p.tag === p.category ? p.category : `${p.category} · ${p.tag}`}
              </p>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="p-tags">
                {p.stack.map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </div>
              <a
                className="p-link"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View live site ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
