// Site-wide settings: the sidebar profile and the top menu.
export const site = {
  title: "Nadège Oger",
  author: {
    name: "Nadège Oger",
    avatar: "/images/profile.jpg",
    bio: "M2 student, Computational Neuroscience and Artificial Intelligence (CNIA)",
    location: "Paris, France & Vancouver, Canada",
    employer: "Université Paris Cité and Sorbonne Université",
    email: "nadege.bondoger@gmail.com",
    github: "nadegeooo",
    linkedin: "nadege-oger",
  },
  nav: [
    { title: "Research interests", url: "/overview/" },
    { title: "Projects", url: "/portfolio/" },
    { title: "CV", url: "/cv/" },
  ],
};

// Project filters. `tag` must match the `filters` list in a project's
// front matter; `slug` is what appears in the address, e.g. ?filter=neuro.
export const projectFilters = [
  { tag: "Molecular & cellular", slug: "molecular" },
  { tag: "Neuro", slug: "neuro" },
  { tag: "Signal processing", slug: "signal" },
  { tag: "AI & ML", slug: "ai" },
] as const;
