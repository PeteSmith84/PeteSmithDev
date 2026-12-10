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
    key: "F",
    name: "Dark product",
    palette: "Near-black #0a0a0a, neutral greys #a3a3a3 / #fafafa, one amber #f59e0b, also the cursor spotlight",
    type: "Geist for text, Geist Mono for dates and chips",
    spacing: "Centred and focused: sticky top bar, centred statement hero, a timeline, a feature card",
  },
  {
    key: "H",
    name: "Spotlight",
    palette: "Black #050505, stone text #a8a29e, one teal #2dd4bf as the cursor spotlight",
    type: "Syne 600 for the huge name and headings, Inter for body",
    spacing: "Cinematic: a full-screen hero, then two large panels side by side that stack on mobile",
  },
  {
    key: "J",
    name: "Marquee",
    palette: "Charcoal #111111, bone #f4f4f0, one electric lime #d9ff4a",
    type: "Archivo at weight 900, normal width, for the outlined scrolling name and numbers",
    spacing: "Loud and bold: a moving name band, then full-width numbered rows that invert on hover",
  },
  {
    key: "K",
    name: "Aurora glass",
    palette: "Deep space #04060c under green, lime and magenta aurora light, pink accent #f9a8d4",
    type: "Sora, semibold and tightly tracked for the name, regular for body",
    spacing: "Airy and layered: a cover-style hero, then frosted glass panels overlapping off-grid",
  },
  {
    key: "L",
    name: "Orbit",
    palette: "Plum-black #0b0a10, zinc text #a1a1aa, one gold #e9c46a for the core, rings and labels",
    type: "Plus Jakarta Sans, bold tight name, regular body",
    spacing: "Balanced: name beside a slowly turning ring system with the skills in orbit, then two plain columns",
  },
  {
    key: "M",
    name: "Split-flap",
    palette: "Board black #0a0a0a, tile grey #1c1c1c, white letters, one signal yellow #facc15",
    type: "Martian Mono for the flip tiles and board labels, DM Sans for body",
    spacing: "Ordered and tabular: the name flips in on tiles, then departure-board rows (time, destination, info)",
  },
  {
    key: "N",
    name: "Scroll reveal",
    palette: "Graphite #0f0f10, dim words #2e2e33 that light to white #fafafa, one coral #ff7a59",
    type: "Instrument Sans, huge semibold statement, regular body",
    spacing: "Story-paced: a slim top bar, a pinned, screen-filling pitch that lights up word by word as you scroll, sections rising in",
  },
  {
    key: "O",
    name: "Horizon",
    palette: "Pure black #000, white grid lines at 22%, one green #4ade80 on the horizon line",
    type: "Manrope 800 for the name, regular body",
    spacing: "Spatial: a centred name above an animated grid floor running to a glowing horizon, then two bordered slabs",
  },
  {
    key: "P",
    name: "Tilt cards",
    palette: "Steel #0c0d10, card #15171c, grey text #9ca3af, one electric blue #3b82f6 for the sheen",
    type: "Figtree 800 for the name and titles, regular body",
    spacing: "Tactile: a left-aligned statement hero, then two big cards that tilt in 3D toward the cursor",
  },
];
