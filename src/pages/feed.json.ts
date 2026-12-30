import type { APIRoute } from "astro";
import { feedItems } from "../lib/feed";
import { site } from "../lib/site";

export const GET: APIRoute = async (context) => {
  const items = await feedItems(context.site!);

  return Response.json({
    version: "https://jsonfeed.org/version/1.1",
    title: site.name,
    description: site.description,
    language: site.lang,
    home_page_url: context.site!.href,
    feed_url: new URL("/feed.json", context.site).href,
    items: items.map((item) => ({
      id: item.url,
      url: item.url,
      title: item.title,
      content_html: item.content,
      date_published: item.date.toISOString(),
      tags: item.tags,
    })),
  });
};
