import { file, glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { isIconKey, type IconKey } from "./lib/icons";

const text = z.string().trim().min(1);
const day = z.iso.date().pipe(z.coerce.date());
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const webUrl = z.url({ protocol: /^https?$/ });
const contactUrl = z.union([webUrl, z.string().startsWith("mailto:")]);
const iconKey = z.custom<IconKey>(
  (value) => typeof value === "string" && isIconKey(value),
  "登録されていないアイコンキーです",
);

const works = defineCollection({
  loader: glob({ base: "./src/content/works", pattern: "*.md" }),
  schema: ({ image }) => z.object({
    title: text,
    summary: text,
    category: z.enum(["hackathon", "conference", "research", "personal"]),
    date: z.union([month, z.iso.date()]),
    techs: z.array(iconKey),
    thumbnail: image().optional(),
    thumbnailAlt: text.optional(),
    award: text.optional(),
    links: z.array(z.object({ label: text, url: webUrl })).optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const about = defineCollection({
  loader: glob({ base: "./src/content/profile", pattern: "about.md" }),
  schema: z.object({
    name: text,
    handle: text,
    birthday: day,
    hometown: text,
    tagline: text,
    affiliation: text,
    research: text,
    hobbies: z.array(text),
  }),
});

const links = defineCollection({
  loader: file("src/content/profile/links.yaml"),
  schema: z.object({ iconKey, name: text, url: contactUrl }),
});

const skills = defineCollection({
  loader: file("src/content/profile/skills.yaml"),
  schema: z.object({ iconKey }),
});

const datedItem = z.object({
  type: text,
  title: text,
  description: text.optional(),
});

const awards = defineCollection({
  loader: file("src/content/profile/awards.yaml"),
  schema: datedItem.extend({ date: month, url: webUrl.optional() }),
});

const jobs = defineCollection({
  loader: file("src/content/profile/jobs.yaml"),
  schema: datedItem.extend({ start: month, end: month.optional() }),
});

const experiences = defineCollection({
  loader: file("src/content/profile/experiences.yaml"),
  schema: z.object({
    description: text,
    organization: text.optional(),
    url: webUrl.optional(),
    start: month,
    end: month.optional(),
    overview: text.optional(),
  }),
});

const life = defineCollection({
  loader: file("src/content/profile/life.yaml"),
  schema: ({ image }) => z.object({
    id: z.enum(["travel", "motorcycle", "food", "training"]),
    title: text,
    description: text,
    photos: z.array(z.object({ src: image(), alt: text, caption: text })),
  }),
});

export const collections = { works, about, links, skills, awards, jobs, experiences, life };
