import { useParams } from "react-router-dom";
import { SinglePage } from "../components/Layout";
import { Gallery } from "../components/Gallery";
import { Markdown } from "../components/Markdown";
import { getProject } from "../content";
import { NotFound } from "./NotFound";

export function Project() {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;
  return (
    <SinglePage title={project.title} meta={project.dates}>
      {project.gallery.length > 0 ? (
        <Gallery slides={project.gallery} />
      ) : (
        project.image && <img src={project.image} alt="" className="project-image" />
      )}
      <Markdown html={project.html} />
      {/* No written sections yet (only the keywords line is left). */}
      {!/<h[2-6]\b/.test(project.html) && (
        <p className="notice under-construction">
          This page is under construction. A full write-up is coming soon.
        </p>
      )}
    </SinglePage>
  );
}
