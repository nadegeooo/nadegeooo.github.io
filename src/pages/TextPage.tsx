import { Markdown } from "../components/Markdown";
import { SinglePage } from "../components/Layout";
import { getPage } from "../content";

// Used for the Home and Overview pages, whose text lives in content/pages/.
export function TextPage({ name }: { name: string }) {
  const { data, html } = getPage(name);
  return (
    <SinglePage title={String(data.title ?? "")}>
      <Markdown html={html} />
    </SinglePage>
  );
}
