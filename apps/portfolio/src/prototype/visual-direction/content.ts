/** PROTOTYPE: content shared by the visual directions (issue #8), drafted from Pete's CV. */
export const hero = {
  name: "Pete Smith",
  role: "Full-stack .NET developer",
  pitch: "I build full-stack .NET platforms.",
};

export const about =
  "I'm a full-stack .NET developer at C&C Group, where I worked my way up from 2nd-line support. I taught myself C# and SQL while in support, so production issues and root causes feel like home. I've been building PCs since I was 16, and lately I write the agent skills and guardrails that keep AI-generated code on our patterns.";

export const experiences = [
  {
    dates: "Nov 2021 to now",
    title: "Developer (Full Stack)",
    company: "C&C Group",
    summary: "Full-stack work on two regulated UK energy-market platforms. Designed and built the billing engines that charge customers for MHHS data, and the Excel add-in they use to pull it.",
    skills: ["C#", "ASP.NET Core", "Angular", "SQL Server", "Azure"],
  },
  {
    dates: "Aug 2018 to Nov 2021",
    title: "2nd Line Support Analyst",
    company: "C&C Group",
    summary: "Main 2nd-line support for iGT ITC. Built 20+ diagnostic and data-fix scripts, taught myself C# and SQL, and was promoted to developer.",
    skills: ["SQL Server", "T-SQL", "C#"],
  },
  {
    dates: "Jun 2012 to Aug 2018",
    title: "Senior Technical Support Analyst",
    company: "Viewpoint",
    summary: "Owned the hardest escalations on a cloud collaboration platform for UK construction, and coached 7 of the team's 10 analysts.",
    skills: ["Escalations", "Coaching", "Bug triage"],
  },
];

export const projects: { title: string; summary: string; skills: string[]; href?: string }[] = [
  {
    title: "Billing engines",
    summary: "Unity DIP and Vault turn pricing rules into automated monthly billing, reconciled to the byte before go-live.",
    skills: ["C#", "EF Core", "Azure Functions", "KQL"],
  },
  {
    title: "Excel add-in",
    summary: "Pulls supply-point data straight into Excel on both Edge and IE11 engines. In production with 5 customers since 2022.",
    skills: ["Office.js", "jQuery", ".NET"],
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

export const contacts = [
  { label: "GitHub", href: "https://github.com/PeteSmith84" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/peter-smith-10797732" },
  { label: "Email", href: "mailto:pete@petesmith.dev" },
];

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
    key: "F",
    name: "Spotlight statement",
    type: "Geist across the page",
    lead: "Statement first: the pitch is the headline, the name sits small above it, a glass top bar",
    motion: "The spotlight drifts on its own and follows the mouse or your finger, lighting the glass below",
  },
  {
    key: "L",
    name: "Orbit name",
    type: "Plus Jakarta Sans across the page",
    lead: "Name first: the name at the core of a tilted ring system of skills, the pitch below",
    motion: "The rings turn. The system tilts toward the mouse, or toward your finger while you drag",
  },
  {
    key: "FL",
    name: "Statement orbit",
    type: "Geist across the page",
    lead: "Statement first, as in F, with a glass top bar; a flatter orbit of skills turns behind the statement",
    motion: "The rings turn. The system tilts toward the mouse, or toward your finger while you drag",
  },
];
