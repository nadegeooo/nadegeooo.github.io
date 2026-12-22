// GitHub Pages serves static files only. Copy index.html into a folder for
// every route so links like /cv/ or /portfolio/<project>/ load the app
// directly instead of returning a 404. 404.html catches anything else.
import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const index = join(dist, "index.html");
const projects = readdirSync("content/projects")
  .filter((f) => f.endsWith(".md"))
  .map((f) => `portfolio/${f.replace(/\.md$/, "")}`);
const routes = ["overview", "portfolio", "cv", ...projects];

for (const route of routes) {
  mkdirSync(join(dist, route), { recursive: true });
  copyFileSync(index, join(dist, route, "index.html"));
}
copyFileSync(index, join(dist, "404.html"));
console.log(`Wrote ${routes.length} route pages and 404.html`);
