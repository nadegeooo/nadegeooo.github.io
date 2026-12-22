// Markdown files are turned into { data, html } by build/markdown-plugin.ts.
declare module "*.md" {
  export const data: Record<string, unknown>;
  export const html: string;
}
