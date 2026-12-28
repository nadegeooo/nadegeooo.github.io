import { parse as parseYaml } from "yaml";
import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import remarkSmartypants from "remark-smartypants";
import { unified } from "unified";
import type { Plugin } from "vite";

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkSmartypants)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeStringify);

// Drops notes left in HTML comments, then any heading with nothing under it
// before the next heading of the same or higher level (or the end), so an
// unfinished project page shows only the parts that have been written.
export function hideEmptySections(html: string): string {
  let out = html.replace(/<!--[\s\S]*?-->/g, "");
  // The heading's own text may not contain a closing tag of the same level,
  // otherwise a lazy match would stretch across a written section to reach the
  // next heading and delete that section with it.
  const empty = /<h([1-6])\b[^>]*>(?:(?!<\/h\1>)[\s\S])*<\/h\1>\s*(?=<h([1-6])\b|$)/g;
  let prev;
  do {
    prev = out;
    out = out.replace(empty, (match, level: string, next?: string) =>
      next === undefined || Number(next) <= Number(level) ? "" : match,
    );
  } while (out !== prev);
  return out.trim();
}

// Turns each Markdown file into a module exporting its front matter and
// rendered HTML, so the site doesn't ship a Markdown parser to visitors.
export function markdown(): Plugin {
  return {
    name: "site-markdown",
    async transform(code, id) {
      if (!id.endsWith(".md")) return null;
      const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(code);
      const data = match ? (parseYaml(match[1]) ?? {}) : {};
      const body = match ? match[2] : code;
      const html = hideEmptySections(String(await processor.process(body)));
      return {
        code: `export const data = ${JSON.stringify(data)};\nexport const html = ${JSON.stringify(html)};\n`,
        map: null,
      };
    },
  };
}
