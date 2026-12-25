# devsam-portfolio

Source for [devsamc.xyz](https://devsamc.xyz).

## Stack

- Astro 7, static output
- Tailwind CSS v4, dark only
- Geist and Geist Mono via Fontsource
- Cloudflare Workers (static assets)

## Development

Node 22+.

```sh
npm install
npm run dev
npm run build        # astro check + build
npm run preview
```

Content lives in `src/data/site.ts`. The tools index is in `src/data/tools-hub.ts`; the tools themselves, at `/tools/<slug>/`, are separate Workers in [devsam-tools](https://github.com/Samuel515/devsam-tools). Adding a tool to that file also adds its pages to the sitemaps, so deploy the tool first: the build reads its live sitemap.

```sh
npm run screenshots  # project screenshots from the live sites (uses Edge)
npm run brand        # share card, touch icon and favicons
```

## Notes

- Section links use a query (`/?about`) rather than a hash. `Base.astro` scrolls to the section and clears the query once it's reached.
- The hero screen is `src/assets/verityscan-review-queue.png`, captured from the review queue on veritywave.com. The portrait in About is also cropped into the share card by `scripts/brand.mjs`.
- With a mouse, the page scrollbar is replaced by a floating marker (`src/scripts/scroll-marker.ts`). Touch screens and no-JS visitors keep the real one.

## Deploy

Cloudflare Worker `devsam-portfolio` (`wrangler.jsonc`), serving `dist/` with `404.html` for unknown routes.

| | |
| --- | --- |
| Build | `npm run build` |
| Deploy | `npx wrangler deploy` |
