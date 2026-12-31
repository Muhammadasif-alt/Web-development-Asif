import type { ReactNode } from "react";

/**
 * FAQ — preview style: native details/summary rows with a plus circle that
 * fills teal and rotates when open.
 *
 * Default (existing pages): renders just the question list, so the page keeps
 * its own heading. Pass `eyebrow`/`title`/`lead` to get the full preview
 * .faq-grid (heading left, questions right) in one component.
 */
export function Faq({
  items,
  eyebrow,
  title,
  lead,
}: {
  items: { q: string; a: string }[];
  eyebrow?: string;
  title?: ReactNode;
  lead?: string;
}) {
  const list = (
    <div>
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <span className="plus" aria-hidden="true">
              +
            </span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );

  if (!title && !eyebrow && !lead) return list;

  return (
    <div className="faq-grid">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {title ? <h2>{title}</h2> : null}
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
      {list}
    </div>
  );
}
