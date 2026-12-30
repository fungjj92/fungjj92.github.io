import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { feedItems } from "../lib/feed";
import { site } from "../lib/site";

export const GET: APIRoute = async (context) => {
  const items = await feedItems(context.site!);

  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    customData: `<language>${site.lang}</language>`,
    items: items.map((item) => ({
      title: item.title,
      link: item.url,
      pubDate: item.date,
      content: item.content,
      categories: item.tags,
    })),
  });
};
