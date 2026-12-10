// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { hubTools } from "./src/data/tools-hub.ts";

const site = "https://devsamc.xyz";
// The tools are separate Workers, each with its own sitemap. /sitemap-index.xml lists them all.
const toolSitemaps = hubTools.map((t) => `${site}/tools/${t.slug}/sitemap.xml`);

/**
 * Writes /sitemap.xml: one plain list of every page on the domain, tools included.
 * Tool pages come from the live tool sitemaps, so a missing one fails the build rather than dropping pages.
 * @returns {import("astro").AstroIntegration}
 */
function sitemapXml() {
  return {
    name: "sitemap-xml",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const tools = await Promise.all(
          toolSitemaps.map(async (url) => {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`${url} returned ${res.status}. Deploy the tool before the portfolio.`);
            return res.text();
          }),
        );
        const urls = [await readFile(`${out}/sitemap-0.xml`, "utf8"), ...tools].flatMap((xml, i) => {
          const found = xml.match(/<url>[\s\S]*?<\/url>/g);
          if (!found) throw new Error(`No pages in ${i ? toolSitemaps[i - 1] : "sitemap-0.xml"}`);
          return found;
        });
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
  integrations: [react(), sitemap({ customSitemaps: toolSitemaps }), sitemapXml()],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: "auto" },
});
