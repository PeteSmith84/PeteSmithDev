/** PROTOTYPE: content shared by the visual directions (issue #8), drafted from Pete's CV. */
export const hero = {
  name: "Pete Smith",
  role: "Full-stack .NET developer",
  pitch: "I build full-stack .NET platforms.",
};

export const about =
  "I'm a full-stack .NET developer at C&C Group, where I worked my way up from 2nd-line support. I taught myself C# and SQL while in support, so production issues and root causes feel like home. I've been building PCs since I was 16, and lately I write the agent skills and guardrails that keep AI-generated code on our patterns.";

export const facts = ["Newcastle upon Tyne", "In tech since 2012", "Developer since 2021"];

export const experiences = [
  {
    dates: "Nov 2021 to now",
    title: "Developer (Full Stack)",
    company: "C&C Group",
    summary: "Full-stack work on two regulated UK energy-market platforms. Designed and built the billing engines that charge customers for MHHS data, and the Excel add-in they use to pull it.",
    skills: ["C#", "ASP.NET Core", "Angular", "SQL Server", "Azure"],
    promoted: true,
    highlights: [
      "Designed and built two billing engines that turn pricing rules into automated monthly billing worth tens of thousands of pounds.",
      "Built an Office.js Excel add-in and the .NET API behind it, in production with 5 customers since 2022.",
      "Cut legacy search times from 4 to 5 minutes to under 30 seconds by rewriting T-SQL stored procedures.",
    ],
  },
  {
    dates: "Aug 2018 to Nov 2021",
    title: "2nd Line Support Analyst",
    company: "C&C Group",
    summary: "Main 2nd-line support for iGT ITC, where I taught myself C# and SQL and began fixing bugs in the codebase.",
    skills: ["SQL Server", "T-SQL", "C#"],
    highlights: [
      "Handled 40 to 50 tickets a week under contractual SLAs.",
      "Built 20+ diagnostic and data-fix scripts, cutting common tickets from hours to minutes.",
      "Ran production data fixes under strict change control: dry runs, rollback scripts and a second reviewer.",
    ],
  },
  {
    dates: "Jun 2012 to Aug 2018",
    title: "Senior Technical Support Analyst",
    company: "Viewpoint",
    summary: "Supported a cloud collaboration platform for UK construction firms, in a team handling 100+ tickets a day.",
    skills: ["Escalations", "Coaching", "Bug triage"],
    highlights: [
      "Owned the hardest escalations, debugging through the application and its logs.",
      "Coached 7 of the team's 10 analysts on the most complex areas of the product.",
      "Represented support at the weekly bug triage with the Head of Support and the developers.",
    ],
  },
];

export const projects: { title: string; summary: string; skills: string[]; href?: string; featured?: boolean }[] = [
  {
    title: "Billing engines",
    summary: "Unity DIP and Vault charge customers for their use of MHHS data. I designed the SQL Server schema, the billing calculations and the Azure Function that runs them, and proved every bill against a stakeholder-signed reference calculator before go-live.",
    skills: ["C#", "EF Core", "Azure Functions", "KQL"],
    featured: true,
  },
  {
    title: "Excel add-in",
    summary: "Customers pick lists of meter points and pull supply-point data straight into Excel. I built the Office.js task pane and the .NET API behind it, and rewrote it for IE11-based Excel when QA found the gap.",
    skills: ["Office.js", "jQuery", ".NET"],
    featured: true,
  },
  {
    title: "ADHD home hub",
    summary: "A calm, single place to organise the day and stay focused, built agentically with Claude.",
    skills: ["React", "Claude"],
  },
  {
    title: "Home lab",
    summary: "Self-hosted Docker services behind an Nginx reverse proxy, with n8n and Obsidian integrations in progress.",
    skills: ["Docker", "Nginx", "n8n"],
  },
  {
    title: "PeteSmithDev",
    summary: "This site: an Astro monorepo with a shared Design System, self-hosted behind a Cloudflare Tunnel.",
    skills: ["Astro", "Tailwind", "Docker"],
    href: "https://github.com/PeteSmith84/PeteSmithDev",
  },
];

/** Orbit order: the first 7 fill the two inner rings, which are all phones show. */
export const skills = ["C#", ".NET", "Angular", "SQL Server", "Azure", "TypeScript", "ASP.NET Core", "EF Core", "Playwright", "Docker", "KQL", "Agentic AI"];

export const email = { label: "Email me", href: "mailto:pete@petesmith.dev" };

export const contacts = [
  { label: "GitHub", href: "https://github.com/PeteSmith84" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/peter-smith-10797732" },
];

export const repo = "https://github.com/PeteSmith84/PeteSmithDev";

export const palette = "Shared: slate greys (#070b14 base, #0f172a surface, #94a3b8 text, #f1f5f9 strong), teal #2dd4bf and orange #fb923c; the toggle swaps which leads";

export interface Direction {
  key: string;
  name: string;
  type: string;
  lead: string;
  motion: string;
}

export const directions: Direction[] = [
  {
    key: "FL",
    name: "Statement orbit",
    type: "Geist across the page",
    lead: "Statement first with a glass top bar; a flatter orbit of skills turns behind the statement (below it on phones)",
    motion: "The rings turn. The system tilts toward the mouse, or toward your finger while you drag",
  },
  {
    key: "L",
    name: "Orbit name",
    type: "Plus Jakarta Sans across the page",
    lead: "Name first: the name at the core of a tilted ring system of skills, the pitch below",
    motion: "The rings turn. The system tilts toward the mouse, or toward your finger while you drag",
  },
];
