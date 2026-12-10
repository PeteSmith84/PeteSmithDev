import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const experience = defineCollection({
  loader: glob({ pattern: "*.{yaml,yml}", base: "./src/content/experience" }),
  schema: z.object({
    role: z.string(),
    organisation: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    highlights: z.array(z.string()).min(1),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.{yaml,yml}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tech: z.array(z.string()),
    links: z.array(z.object({ label: z.string(), url: z.url({ protocol: /^https?$/ }) })),
  }),
});

export const collections = { experience, projects };
