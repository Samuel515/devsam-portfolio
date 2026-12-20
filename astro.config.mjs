// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
const site = "https://devsamc.xyz";

/**
 * Writes /sitemap.xml: one plain list of every page, the address submitted to Search Console.
 * The tools have their own sitemap on devsamtools.com.
 * @returns {import("astro").AstroIntegration}
 */
function sitemapXml() {
  return {
    name: "sitemap-xml",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const urls = (await readFile(`${out}/sitemap-0.xml`, "utf8")).match(/<url>[\s\S]*?<\/url>/g);
        if (!urls) throw new Error("No pages in sitemap-0.xml");
        await writeFile(
          `${out}/sitemap.xml`,
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  ${u}`).join("\n")}\n</urlset>\n`,
        );
        logger.info(`sitemap.xml written with ${urls.length} URLs`);
      },
    },
  };
}

export default defineConfig({
  site,
  integrations: [react(), sitemap(), sitemapXml()],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: "auto" },
});
