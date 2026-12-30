import { useLayoutEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArchivePage } from "../components/Layout";
import { projects, type Project } from "../content";
import { projectFilters } from "../site";

// Projects as a list: title, role and place, and year on each row. Clicking a
// row shows that project's image, keywords and summary in the panel on the
// right (or under the row on a narrow screen). Picking a filter moves the
// matching projects to the top, and the rows slide to their new places. The
// chosen filter is kept in the address (?filter=neuro) so Research interests headings
// can link straight to it.
export function Projects() {
  const [params, setParams] = useSearchParams();
  const active = projectFilters.find((f) => f.slug === params.get("filter"));
  const matches = (p: Project) => !active || p.filters.includes(active.tag);

  const [selectedSlug, setSelectedSlug] = useState<string>();
  const selected =
    projects.find((p) => p.slug === selectedSlug) ?? projects.find(matches) ?? projects[0];

  // A new filter shows its first matching project.
  const choose = (slug?: string) => {
    setSelectedSlug(undefined);
    setParams(slug ? { filter: slug } : {}, { replace: true });
  };

  const buttons = [{ tag: "All", slug: undefined }, ...projectFilters];

  // Matching projects first, each group still newest first.
  const ordered = [...projects].sort((a, b) => Number(matches(b)) - Number(matches(a)));
  const listRef = useSlideToPlace(ordered.map((p) => p.slug).join());

  return (
    <ArchivePage title="Projects">
      <div className="project-filters" role="group" aria-label="Filter projects">
        {buttons.map((b) => {
          const on = b.slug === active?.slug;
          return (
            <button
              key={b.tag}
              type="button"
              className={`project-filter${on ? " is-active" : ""}`}
              aria-pressed={on}
              onClick={() => choose(b.slug)}
            >
              {b.tag}
            </button>
          );
        })}
      </div>

      <div className="project-index">
        <ul className="project-index__list" ref={listRef}>
          {ordered.map((p) => {
            const isSelected = p.slug === selected.slug;
            return (
              <li key={p.slug} data-slug={p.slug} className={matches(p) ? undefined : "is-dimmed"}>
                <button
                  type="button"
                  className={`project-row${isSelected ? " is-selected" : ""}`}
                  aria-expanded={isSelected}
                  onClick={() => setSelectedSlug(p.slug)}
                >
                  <span className="project-row__title">{p.title}</span>
                  <span className="project-row__role">{p.role}</span>
                  <span className="project-row__where">
                    <span>{p.place}</span>
                    <span className="project-row__year">{yearOf(p)}</span>
                  </span>
                </button>
                {isSelected && <ProjectPreview project={p} className="project-preview--inline" />}
              </li>
            );
          })}
        </ul>
        <ProjectPreview project={selected} className="project-preview--side" />
      </div>
    </ArchivePage>
  );
}

// After the list is reordered, each row starts from where it was and slides to
// where it now is (a FLIP animation). Rows that did not move are left alone,
// and nothing animates if the reader asked for reduced motion.
function useSlideToPlace(order: string) {
  const listRef = useRef<HTMLUListElement>(null);
  const tops = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const previous = tops.current;
    const next = new Map<string, number>();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const item of Array.from(list.children) as HTMLElement[]) {
      const slug = item.dataset.slug;
      if (!slug) continue;
      const top = item.offsetTop;
      next.set(slug, top);
      const was = previous.get(slug);
      if (!still && was !== undefined && was !== top) {
        item.animate(
          [{ transform: `translateY(${was - top}px)` }, { transform: "translateY(0)" }],
          { duration: 420, easing: "cubic-bezier(0.2, 0, 0, 1)" },
        );
      }
    }
    tops.current = next;
  }, [order]);

  return listRef;
}

function ProjectPreview({ project: p, className }: { project: Project; className: string }) {
  return (
    <div className={`project-preview ${className}`} aria-live="polite">
      {p.teaser && (
        <Link to={`/portfolio/${p.slug}/`} className="project-preview__image">
          <img src={p.teaser} alt="" />
        </Link>
      )}
      {p.keywords.length > 0 && (
        <ul className="project-preview__keywords" aria-label="Keywords">
          {p.keywords.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      )}
      <p className="project-preview__meta">
        {[p.role, p.place, p.dates].filter(Boolean).join(" · ")}
      </p>
      <h2 className="project-preview__title">{p.title}</h2>
      <p className="project-preview__excerpt">{p.excerpt}</p>
      <Link to={`/portfolio/${p.slug}/`} className="project-preview__link">
        Read the project →
      </Link>
    </div>
  );
}

// The year a project started, from its dates line ("Jun 2025 – Aug 2025").
function yearOf(p: Project) {
  return /\d{4}/.exec(p.dates ?? "")?.[0] ?? p.date.slice(0, 4);
}
