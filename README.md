# nadegeooo.github.io

Nadège Oger's research website, built with React, TypeScript and Vite, and
published to GitHub Pages at https://nadegeooo.github.io.

## Editing content

All the text lives in Markdown files, so most edits don't touch any code.

| What | File |
|---|---|
| Home page | `content/pages/home.md` |
| Overview | `content/pages/overview.md` |
| CV | `content/pages/cv.md` |
| A project | `content/projects/<date>-<name>.md` |
| Sidebar (name, bio, links) and top menu | `src/site.ts` |
| Project filter buttons | `src/site.ts` (`projectFilters`) |

### Adding a project

Copy one of the files in `content/projects/` and change its front matter:

```yaml
title: "Project title"
date: 2026-06-01          # used for ordering, newest first
dates: "Jun 2026 – Aug 2026"
filters: ["Neuro", "AI & ML"]
excerpt: "One line shown on the project card."
keywords: "..."
image: /images/projects/my-project.jpg   # optional, put the file in public/images/projects/
```

Each `filters` entry must match a `tag` in `projectFilters` in `src/site.ts`.

### Images and files

Anything in `public/` is served as-is, so `public/images/profile.jpg` is at
`/images/profile.jpg`.

## Styles

`src/styles/main.scss` pulls in the Sass partials in `src/styles/sass/`
(from the AcademicPages theme the site used before). The site's own colours
are in `sass/theme/_nadege_light.scss`, and the custom layout pieces are in
`sass/layout/_custom.scss` and `sass/layout/_projects.scss`.

## Running it locally

```sh
npm install
npm run dev      # live preview at http://localhost:5173
npm run build    # type-check and build into dist/
```

Pushing to `master` builds and deploys the site with
`.github/workflows/deploy.yml`. Pull requests are built too, so a broken
change shows up before it's merged.
