/** PROTOTYPE: placeholder content shared by the visual directions (issue #8). Not Pete's real history. */
export const hero = {
  name: "Pete Smith",
  role: "Software developer",
  pitch: "I build fast, accessible web apps and the platforms they run on.",
};

export const experiences = [
  {
    dates: "2021 to now",
    title: "Senior Developer",
    company: "Example Co",
    summary: "Led the move of a legacy Angular app to a typed, tested front end, and cut page load time by half.",
    skills: ["TypeScript", "Angular", "Node.js"],
  },
  {
    dates: "2018 to 2021",
    title: "Developer",
    company: "Placeholder Ltd",
    summary: "Built the customer portal and its design system, used by four product teams.",
    skills: ["React", "Storybook", "CSS"],
  },
  {
    dates: "2015 to 2018",
    title: "Junior Developer",
    company: "Sample Studio",
    summary: "Shipped marketing sites and internal tools, and set up the team's first CI pipeline.",
    skills: ["JavaScript", "PHP", "Jenkins"],
  },
];

export const projects = [
  {
    title: "PeteSmithDev",
    summary: "This site: an Astro monorepo with a shared Design System, self-hosted on a VPS behind nginx.",
    skills: ["Astro", "Tailwind", "Docker"],
    href: "https://github.com/PeteSmith84/PeteSmithDev",
  },
  {
    title: "Placeholder project",
    summary: "A small tool that does one useful thing well. Stands in for a real project.",
    skills: ["Python", "uv", "SQLite"],
    href: "#",
  },
  {
    title: "Another placeholder",
    summary: "An experiment with a short write-up. Stands in for a real project.",
    skills: ["Go", "WebSockets"],
    href: "#",
  },
];

/** Every skill once, for directions that show them together. */
export const skills = [...new Set([...experiences, ...projects].flatMap((x) => x.skills))];

export const palette = "Shared: slate greys (#070b14 base, #0f172a surface, #94a3b8 text, #f1f5f9 strong), teal #2dd4bf and orange #fb923c; the toggle swaps which leads";

export interface Direction {
  key: string;
  name: string;
  type: string;
  spacing: string;
  motion: string;
}

export const directions: Direction[] = [
  {
    key: "F",
    name: "Dark product",
    type: "Geist for text, Geist Mono for dates and chips",
    spacing: "Centred and focused: glass top bar, big centred statement, a timeline, a grid of glass project cards",
    motion: "The spotlight drifts on its own; it follows the mouse or your finger. Project cards tilt toward the pointer",
  },
  {
    key: "J",
    name: "Marquee",
    type: "Archivo at weight 900, normal width, for the outlined scrolling name and numbers",
    spacing: "Loud and edge to edge: a moving name band, then full-width numbered rows",
    motion: "The marquee runs and speeds up while you scroll. The row in the middle of the screen (or under the mouse) inverts",
  },
  {
    key: "L",
    name: "Orbit",
    type: "Plus Jakarta Sans, bold tight name, regular body",
    spacing: "Centred: the name at the core of a tilted ring system, skills as glass pills in orbit, then centred glass cards",
    motion: "The rings turn. The system tilts toward the mouse, or toward your finger while you drag",
  },
];
