import { defineHastPlugin } from "satteri";
import { slugify } from "../lib/slug";

/** Gives each heading a stable id and makes the heading link to itself. */
export const headingLinks = () => {
  const used = new Set<string>();

  return defineHastPlugin({
    name: "heading-links",
    element: {
      filter: ["h2", "h3", "h4", "h5", "h6"],
      visit(node, ctx) {
        let id = slugify(ctx.textContent(node));
        while (used.has(id)) id += "-1";
        used.add(id);

        ctx.replaceNode(node, {
          type: "element",
          tagName: node.tagName,
          properties: { ...node.properties, id, tabindex: "-1" },
          children: [
            {
              type: "element",
              tagName: "a",
              properties: { href: `#${id}`, className: ["header-anchor"] },
              children: [...node.children],
            },
          ],
        });
      },
    },
  });
};
