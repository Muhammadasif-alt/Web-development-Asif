import Image from "next/image";

import { projectShot, type Project } from "@/lib/projects-data";

/**
 * One project as a preview-style selected-work card (.sel-card):
 * 16/10 screenshot, category + number meta row, title, description,
 * tag pills and an underlined "View live site" link.
 *
 * Props stay { project, index } so existing callers keep working.
 * `label`, `desc` and `tags` optionally override the project data —
 * the home page passes the exact preview copy for its six selected
 * projects, while other pages fall back to lib/projects-data.ts.
 * `total` controls the "01 / 06" counter (omit/null to hide it).
 */
export function ProjectCard({
  project,
  index,
  label,
  desc,
  tags,
  total = 6,
}: {
  project: Project;
  index: number;
  label?: string;
  desc?: string;
  tags?: string[];
  total?: number | null;
}) {
  const pills = tags ?? project.stack;
  return (
    <article className="sel-card">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="p-img"
        aria-label={`${project.title} — view live site`}
      >
        <Image
          src={projectShot(project.url)}
          alt={`${project.title} website screenshot`}
          width={900}
          height={563}
          sizes="(max-width: 640px) 100vw, (max-width: 1020px) 50vw, 33vw"
        />
      </a>
      <div className="sel-meta">
        <p className="p-cat">{label ?? project.category}</p>
        {total ? (
          <span className="sel-num">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        ) : null}
      </div>
      <h3>{project.title}</h3>
      <p>{desc ?? project.desc}</p>
      <div className="p-tags">
        {pills.map((t) => (
          <i key={t}>{t}</i>
        ))}
      </div>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="p-link"
      >
        View live site ↗
      </a>
    </article>
  );
}
