/** PROTOTYPE: placeholder content shared by the three visual directions (issue #8). */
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
    key: "B",
    name: "Editorial typographic",
    palette: "Cream paper #f5f1e8, ink #1c1917, one red #b91c1c",
    type: "Fraunces display serif, Newsreader body serif",
    spacing: "Dense like a newspaper: a 12-column grid, hairline rules, tight leading",
  },
  {
    key: "C",
    name: "Playful",
    palette: "Butter #fef3c7, black #111, pink #f472b6, blue #60a5fa, lime #a3e635",
    type: "Bricolage Grotesque, heavy and chunky",
    spacing: "Bouncy: a bento grid of tilted cards, thick borders, hard shadows",
  },
];
