import { getPosts, type Post } from "./posts";

const PAGE_SIZE = 10;

export async function archivePages(): Promise<{ pages: Post[][]; allTags: string[] }> {
  const posts = await getPosts();
  const pages = Array.from({ length: Math.ceil(posts.length / PAGE_SIZE) }, (_, i) =>
    posts.slice(i * PAGE_SIZE, (i + 1) * PAGE_SIZE),
  );
  const allTags = [...new Set(posts.flatMap((post) => post.data.tags))].sort((a, b) =>
    a.localeCompare(b),
  );

  return { pages, allTags };
}
