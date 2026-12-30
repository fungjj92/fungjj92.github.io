import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";
import { headingLinks } from "./src/plugins/heading-links";

export default defineConfig({
  site: "https://hellojfung.com",
  trailingSlash: "always",
  markdown: {
    // smartPunctuation is off so quotes and dashes appear exactly as written
    processor: satteri({
      features: { smartPunctuation: false },
      hastPlugins: [headingLinks],
    }),
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
    },
  },
});
