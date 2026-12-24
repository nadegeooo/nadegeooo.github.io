import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArchivePage } from "../components/Layout";
import { projects, type Project } from "../content";
import { projectFilters } from "../site";

// Projects as a list: title, role and place, and year on each row. Clicking a
// row shows that project's image, keywords and summary in the panel on the
// right (or under the row on a narrow screen). The chosen filter is kept in
// the address (?filter=neuro) so Overview headings can link straight to it.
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
        <ul className="project-index__list">
          {projects.map((p) => {
            const isSelected = p.slug === selected.slug;
            return (
              <li key={p.slug} className={matches(p) ? undefined : "is-dimmed"}>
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
