import { getPosts, postUrl } from "./posts";

/** The ten newest posts, with every link made absolute for feed readers */
export async function feedItems(base: URL) {
  const posts = (await getPosts()).slice(0, 10);

  return posts.map((post) => {
    const url = new URL(postUrl(post), base).href;
    const content = (post.rendered?.html ?? "").replace(
      /\s(href|src)="([^"]+)"/g,
      (_, attr: string, value: string) => ` ${attr}="${new URL(value, url).href}"`,
    );

    return { url, content, title: post.data.title, date: post.data.date, tags: post.data.tags };
  });
}
