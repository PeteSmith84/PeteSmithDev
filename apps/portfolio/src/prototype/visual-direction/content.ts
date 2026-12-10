/** PROTOTYPE: placeholder content shared by the visual directions (issue #8). */
export const hero = {
  name: "Pete Smith",
  role: "Software developer",
  pitch: "I build fast, accessible web apps and the platforms they run on.",
};

export const experience = {
  dates: "2021 to now",
  title: "Senior Developer",
  company: "Example Co",
  summary: "Led the move of a legacy Angular app to a typed, tested front end, and cut page load time by half.",
  skills: ["TypeScript", "Angular", "Node.js"],
};

export const project = {
  title: "PeteSmithDev",
  summary: "This site: an Astro monorepo with a shared Design System, self-hosted on a VPS behind nginx.",
  skills: ["Astro", "Tailwind", "Docker"],
  href: "https://github.com/PeteSmith84/PeteSmithDev",
};

export interface Direction {
  key: string;
  name: string;
  palette: string;
  type: string;
  spacing: string;
}

export const directions: Direction[] = [
  {
    key: "A",
    name: "Dark minimal",
    palette: "Navy #0b1220, slate text #94a3b8, one teal accent #5eead4",
    type: "Inter for everything, JetBrains Mono for small labels",
    spacing: "Calm and roomy: a fixed left column, long scrolling right column",
  },
  {
    key: "D",
    name: "Light mono",
    palette: "Warm off-white #fafaf9, ink #18181b, stone grey #57534e, one green #15803d",
    type: "IBM Plex Mono for everything, markdown-style ## headings",
    spacing: "Quiet and narrow: one 68ch README column, dashed rules, a boxed project",
  },
  {
    key: "E",
    name: "Swiss light",
    palette: "White #ffffff, black #0a0a0a, grey #737373, one signal orange #ff4f00",
    type: "Inter Tight, an oversized tight name, plain sans body",
    spacing: "Big and structured: an oversized stacked name, then a 4-column grid with thick top rules",
  },
  {
    key: "F",
    name: "Dark product",
    palette: "Near-black #0a0a0a, neutral greys #a3a3a3 / #fafafa, one amber #f59e0b",
    type: "Geist for text, Geist Mono for dates and chips",
    spacing: "Centred and focused: sticky top bar, centred statement hero, a timeline, a feature card",
  },
];
