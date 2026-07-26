import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    stack: z.array(z.string()).default([]),
    repoUrl: z.url().optional(),
    demoUrl: z.url().optional(),
    featured: z.boolean().default(false),
    inProgress: z.boolean().default(false),
    openSource: z.boolean().default(false),
    orgName: z.string().optional(),
    orgUrl: z.url().optional(),
    orgLogo: z.url().optional(),
    pubDate: z.coerce.date(),
    lang: z.enum(["fr", "en"]),
    translationKey: z.string(),
  }),
});

export const collections = { projects };
