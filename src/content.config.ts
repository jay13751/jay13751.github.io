import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const statusSchema = z.enum(["draft", "ready", "published", "archived"])
const visibilitySchema = z.enum(["public", "private"]).default("public")

const blog = defineCollection({
  loader: glob({ base: "./content/blog", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    status: statusSchema,
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    visibility: visibilitySchema,
  }),
})

const research = defineCollection({
  loader: glob({ base: "./content/research", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    status: statusSchema,
    tags: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    sources: z.array(z.string()).default([]),
    confidence: z.enum(["low", "medium", "high"]).default("medium"),
    visibility: visibilitySchema,
  }),
})

const wiki = defineCollection({
  loader: glob({ base: "./content/wiki", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    status: statusSchema,
    category: z.string().default(""),
    tags: z.array(z.string()).default([]),
    lastUpdated: z.coerce.date(),
    visibility: visibilitySchema,
  }),
})

const projects = defineCollection({
  loader: glob({ base: "./content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    year: z.number().int(),
    category: z.string(),
    client: z.string().default(""),
    role: z.string().default(""),
    contribution: z.string().default(""),
    tools: z.array(z.string()).default([]),
    links: z.record(z.string(), z.string()).default({}),
    featured: z.boolean().default(false),
    status: statusSchema,
    visibility: visibilitySchema,
    summary: z.string(),
  }),
})

const routeSchema = z.enum(["/about/", "/portfolio/", "/research/", "/wiki/", "/blog/", "/contact/"])
const sectionHeadingSchema = z.object({ kicker: z.string(), title: z.string() })

const site = defineCollection({
  loader: glob({ base: "./content/site", pattern: "site.yml" }),
  schema: z.object({
    name: z.string(),
    brand: z.object({ code: z.string(), name: z.string() }),
    footer: z.object({ line: z.string(), tagline: z.string() }),
  }),
})

const home = defineCollection({
  loader: glob({ base: "./content/site", pattern: "home.yml" }),
  schema: z.object({
    description: z.string(),
    hero: z.object({
      kicker: z.string(),
      title: z.string(),
      lead: z.string(),
      body: z.string(),
      primaryLabel: z.string(),
      secondaryLabel: z.string(),
      blocks: z.array(z.object({ label: z.string(), detail: z.string() })).length(4),
    }),
    selectedWork: sectionHeadingSchema.extend({
      items: z
        .array(
          z.object({
            category: z.string(),
            title: z.string(),
            summary: z.string(),
            tools: z.array(z.string()).default([]),
            href: routeSchema,
          }),
        )
        .min(1),
    }),
    method: sectionHeadingSchema.extend({
      steps: z.array(z.object({ title: z.string(), meta: z.string(), copy: z.string() })).length(5),
    }),
    practice: sectionHeadingSchema.extend({
      areas: z.array(z.object({ title: z.string(), copy: z.string() })).min(1),
    }),
    journal: sectionHeadingSchema.extend({ empty: z.string() }),
    contact: sectionHeadingSchema.extend({
      copy: z.string(),
      primaryLabel: z.string(),
      secondaryLabel: z.string(),
    }),
  }),
})

const about = defineCollection({
  loader: glob({ base: "./content/site", pattern: "about.yml" }),
  schema: z.object({
    description: z.string(),
    title: z.string(),
    copy: z.string(),
    cards: z.array(z.object({ label: z.string(), title: z.string(), copy: z.string() })).min(1),
  }),
})

const contact = defineCollection({
  loader: glob({ base: "./content/site", pattern: "contact.yml" }),
  schema: z.object({
    description: z.string(),
    title: z.string(),
    copy: z.string(),
    channels: z
      .array(z.object({ label: z.string(), title: z.string(), copy: z.string(), url: z.url().optional() }))
      .min(1),
  }),
})

const listPages = defineCollection({
  loader: glob({ base: "./content/site/lists", pattern: "*.yml" }),
  schema: z.object({
    description: z.string(),
    title: z.string(),
    copy: z.string(),
    countLabel: z.string(),
    listNote: z.string(),
    empty: z.string(),
  }),
})

export const collections = {
  blog,
  research,
  wiki,
  projects,
  site,
  home,
  about,
  contact,
  listPages,
}
