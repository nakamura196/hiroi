import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// Published at https://nakamura196.github.io/hiroi/
export default defineConfig({
  site: "https://nakamura196.github.io",
  base: "/hiroi",
  integrations: [
    starlight({
      title: "Hiroi",
      description: "A static site generator for annotated IIIF images.",
      favicon: "/favicon.svg",
      components: { Hero: "./src/components/Hero.astro" },
      customCss: ["./src/styles/landing.css", "./src/styles/flow.css"],
      defaultLocale: "root",
      locales: { root: { label: "English", lang: "en" }, ja: { label: "日本語", lang: "ja" } },
      sidebar: [{ label: "About", translations: { ja: "このプロジェクトについて" }, slug: "about" }],
    }),
  ],
});
