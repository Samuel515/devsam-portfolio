// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { readdir, readFile, writeFile } from "node:fs/promises";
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

/**
 * Makes every link to devsamtools.com open in a new tab, so visitors keep the portfolio open.
 * Done on the built HTML so no link can be missed.
 * @returns {import("astro").AstroIntegration}
 */
function toolsLinksNewTab() {
  const anchor = /<a\b[^>]*\bhref="https:\/\/devsamtools\.com[^"]*"[^>]*>/g;
  return {
    name: "tools-links-new-tab",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        let count = 0;
        for (const file of await readdir(out, { recursive: true })) {
          if (!file.endsWith(".html")) continue;
          const path = `${out}/${file}`;
          const html = await readFile(path, "utf8");
          const next = html.replace(anchor, (tag) => {
            count++;
            let t = tag.replace(/\s(target|rel)="[^"]*"/g, "");
            return t.replace(/^<a\b/, '<a target="_blank" rel="noopener"');
          });
          if (next !== html) await writeFile(path, next);
        }
        logger.info(`${count} devsamtools.com links open in a new tab`);
      },
    },
  };
}

export default defineConfig({
  site,
  // The default drops line breaks between text and links.
  compressHTML: true,
  integrations: [react(), sitemap(), sitemapXml(), toolsLinksNewTab()],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: "auto" },
});
