import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    stack: z.array(z.string()).default([]),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    inProgress: z.boolean().default(false),
    openSource: z.boolean().default(false),
    orgName: z.string().optional(),
    orgUrl: z.string().url().optional(),
    orgLogo: z.string().url().optional(),
    pubDate: z.coerce.date(),
    lang: z.enum(["fr", "en"]),
    translationKey: z.string(),
  }),
});

export const collections = { projects };
