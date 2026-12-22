import { ArchivePage } from "../components/Layout";
import { Markdown } from "../components/Markdown";
import { getPage } from "../content";

export function Cv() {
  const { data, html } = getPage("cv");
  return (
    <ArchivePage title={String(data.title ?? "CV")}>
      <Markdown html={html} />
    </ArchivePage>
  );
}
