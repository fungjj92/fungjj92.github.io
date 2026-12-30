import type { APIRoute } from "astro";
import { archivePages } from "../lib/archive";
import { getPosts, postUrl } from "../lib/posts";
import { slugify } from "../lib/slug";

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const { pages, allTags } = await archivePages();
  const authors = [...new Set(posts.map((post) => post.data.author))];

  const entries: { path: string; lastmod?: Date }[] = [
    { path: "/" },
    { path: "/posts/" },
    { path: "/archive/" },
    ...pages.slice(1).map((_, i) => ({ path: `/archive/${i + 2}/` })),
    ...allTags.map((tag) => ({ path: `/archive/${slugify(tag)}/` })),
    ...authors.map((author) => ({ path: `/author/${slugify(author)}/` })),
    ...posts.map((post) => ({ path: postUrl(post), lastmod: post.data.date })),
  ];

  const urls = entries.map(({ path, lastmod }) => {
    const modified = lastmod ? `<lastmod>${lastmod.toISOString()}</lastmod>` : "";
    return `  <url><loc>${new URL(path, site).href}</loc>${modified}</url>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
