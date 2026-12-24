// Every Markdown file under /content is rendered to HTML at build time
// (see build/markdown-plugin.ts).
interface MdModule {
  data: Record<string, unknown>;
  html: string;
}

const files = import.meta.glob<MdModule>("/content/**/*.md", { eager: true });

export function getPage(name: string): MdModule {
  const mod = files[`/content/pages/${name}.md`];
  if (!mod) throw new Error(`Missing page: content/pages/${name}.md`);
  return mod;
}

export interface Project {
  slug: string;
  title: string;
  date: string;
  dates?: string;
  role?: string;
  place?: string;
  filters: string[];
  excerpt: string;
  keywords: string[];
  image?: string;
  teaser?: string;
  gallery: Slide[];
  html: string;
}

// One slide of a project's photo slideshow (front matter `gallery:`).
export interface Slide {
  src: string;
  caption?: string;
  video?: boolean;
  poster?: string;
}

function toGallery(value: unknown): Slide[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    const s = item as Record<string, unknown>;
    const src = str(s?.src);
    if (!src) return [];
    return [{
      src,
      caption: curly(str(s.caption)),
      video: s.video === true || /\.(mp4|webm)$/i.test(src),
      poster: str(s.poster),
    }];
  });
}

const str = (v: unknown) => (v === undefined || v === null ? undefined : String(v));

// Curly apostrophes in titles and summaries, matching the page text.
const curly = (text: string | undefined) => text?.replace(/(\w)'(\w)/g, "$1\u2019$2");

function toProject(path: string, { data, html }: MdModule): Project {
  const slug = path.split("/").pop()!.replace(/\.md$/, "");
  const gallery = toGallery(data.gallery);
  return {
    slug,
    title: curly(str(data.title)) ?? slug,
    date: str(data.date) ?? "",
    dates: str(data.dates),
    role: str(data.role),
    place: str(data.place),
    filters: Array.isArray(data.filters) ? data.filters.map(String) : [],
    excerpt: curly(str(data.excerpt)) ?? "",
    keywords: (str(data.keywords) ?? "").split(",").map((k) => k.trim()).filter(Boolean),
    image: str(data.image),
    teaser: str(data.teaser) ?? str(data.image) ?? gallery.find((g) => !g.video)?.src,
    gallery,
    html,
  };
}

// Newest first, like the old Projects page.
export const projects: Project[] = Object.entries(files)
  .filter(([path]) => path.startsWith("/content/projects/"))
  .map(([path, mod]) => toProject(path, mod))
  .sort((a, b) => b.date.localeCompare(a.date));

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
