import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const posts = defineCollection({
  loader: glob({
    base: "./src/content/posts",
    // Top-level files only, so anything in _drafts/ is never published
    pattern: "*.md",
    // The file name is the URL: my_post.md -> /posts/my-post/
    generateId: ({ entry }) =>
      entry.replace(/\.md$/, "").toLowerCase().replace(/_/g, "-").replace(/-+$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string().default("Jenny Fung"),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
