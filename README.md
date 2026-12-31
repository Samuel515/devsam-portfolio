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

Content lives in `src/data/site.ts`. The free tools live at [devsamtools.com](https://devsamtools.com), built from [devsam-tools](https://github.com/Samuel515/devsam-tools). The featured ones are listed in `src/data/tools-hub.ts`, and the total is read from `devsamtools.com/tools.json` at build time, so redeploy after adding tools.

```sh
npm run screenshots  # project screenshots from the live sites (uses Edge)
npm run brand        # share card, touch icon and favicons
```

## Notes

- When a game goes public on Google Play, set `live: true` for it in `src/data/site.ts`. Its card on `/work/` then links to the store.
- Section links use a query (`/?about`) rather than a hash. `Base.astro` scrolls to the section and clears the query once it's reached.
- The hero screen is `src/assets/verityscan-review-queue.png`, captured from the review queue on veritywave.com. The portrait in About is also cropped into the share card by `scripts/brand.mjs`.
- With a mouse, the page scrollbar is replaced by a floating marker (`src/scripts/scroll-marker.ts`). Touch screens and no-JS visitors keep the real one.

## Deploy

Cloudflare Worker `devsam-portfolio` (`wrangler.jsonc`), serving `dist/` with `404.html` for unknown routes.

| | |
| --- | --- |
| Build | `npm run build` |
| Deploy | `npx wrangler deploy` |
