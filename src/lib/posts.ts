import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

/** All posts, newest first (same-day posts in file name order) */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("posts");

  return posts.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

/** Tag and author pages list posts in the order they were written */
export function oldestFirst(posts: Post[]): Post[] {
  return posts.toSorted(
    (a, b) => a.data.date.getTime() - b.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

export function postUrl(post: Post): string {
  return `/posts/${post.id}/`;
}

/** Splits the rendered post at <!--more--> */
export function excerpt(post: Post): { html: string; truncated: boolean } {
  const parts = (post.rendered?.html ?? "").split(/<!--\s*more\s*-->/i);

  // Headings in an excerpt don't need the self-links they have on the post page
  const html = (parts[0] ?? "")
    .replace(/<a href="#[^"]*" class="header-anchor">(.*?)<\/a>/g, "$1")
    .replace(/ id="[^"]*" tabindex="-1"/g, "");

  return { html, truncated: parts.length > 1 };
}

/** The first local image in a post, used for social previews */
export function firstImage(post: Post): string | undefined {
  return post.body?.match(/!\[[^\]]*\]\((\/[^)\s]+)/)?.[1];
}

export function readingMinutes(post: Post): number {
  const segmenter = new Intl.Segmenter("en", { granularity: "word" });
  const words = [...segmenter.segment(post.body ?? "")].filter((part) => part.isWordLike);

  return Math.ceil(words.length / 275);
}

/** For example: March 23rd, 2025 */
export function formatDate(date: Date): string {
  const month = date.toLocaleString("en-US", { month: "long", timeZone: "UTC" });
  const day = date.getUTCDate();
  const rule = new Intl.PluralRules("en-US", { type: "ordinal" }).select(day);
  const suffix = { one: "st", two: "nd", few: "rd" }[rule as "one" | "two" | "few"] ?? "th";

  return `${month} ${day}${suffix}, ${date.getUTCFullYear()}`;
}
