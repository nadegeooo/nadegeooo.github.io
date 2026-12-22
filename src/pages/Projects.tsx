import { Link, useSearchParams } from "react-router-dom";
import { ArchivePage } from "../components/Layout";
import { projects } from "../content";
import { projectFilters } from "../site";

// Projects grid with filter buttons. The chosen filter is kept in the
// address (?filter=neuro) so Overview headings can link straight to it.
export function Projects() {
  const [params, setParams] = useSearchParams();
  const active = projectFilters.find((f) => f.slug === params.get("filter"));

  const choose = (slug?: string) => {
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

      <div className="project-grid">
        {projects.map((p) => (
          <article
            className="project-card"
            key={p.slug}
            hidden={active ? !p.filters.includes(active.tag) : false}
          >
            {p.teaser && (
              <Link to={`/portfolio/${p.slug}/`} className="project-card__image">
                <img src={p.teaser} alt="" />
              </Link>
            )}
            <h2 className="project-card__title">
              <Link to={`/portfolio/${p.slug}/`}>{p.title}</Link>
            </h2>
            {p.dates && <p className="project-card__dates">{p.dates}</p>}
            <p className="project-card__excerpt">{p.excerpt}</p>
            <p className="project-card__tags">
              {p.filters.map((f) => (
                <span className="project-tag" key={f}>{f}</span>
              ))}
            </p>
          </article>
        ))}
      </div>
    </ArchivePage>
  );
}
