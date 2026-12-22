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
      const html = String(await processor.process(body));
      return {
        code: `export const data = ${JSON.stringify(data)};\nexport const html = ${JSON.stringify(html)};\n`,
        map: null,
      };
    },
  };
}
