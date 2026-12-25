// The free browser tools live at devsamtools.com/<slug>/ and are built from the devsam-tools repo.
import { toolsSite } from "./site";

// Shown on the home page and the 404 page.
export const featuredTools = [
  { slug: "bank-statement-converter", name: "Bank Statement Converter", tagline: "Turn PDF statements into Excel, with balances checked." },
  { slug: "video-compressor", name: "Video Compressor", tagline: "Make a video small enough to send, at the size you choose." },
  { slug: "background-remover", name: "Background Remover", tagline: "AI background removal that runs in the browser." },
  { slug: "screen-recorder", name: "Screen Recorder", tagline: "Record your screen with sound, with nothing to install." },
  { slug: "pdf-toolkit", name: "PDF Tools", tagline: "Edit, sign, merge, split and protect PDFs." },
  { slug: "logo-animator", name: "Logo Animator", tagline: "Make a logo pop, slide or spin, and save it as a GIF or video." },
];

// Read from the live site at build time. The fallback covers building offline.
const FALLBACK_COUNT = 60;
export const toolsCount = await fetch(`${toolsSite}/tools.json`, { signal: AbortSignal.timeout(5000) })
  .then((r) => r.json())
  .then((d): number => d.tools.length || FALLBACK_COUNT)
  .catch(() => {
    console.warn(`Couldn't read ${toolsSite}/tools.json, using ${FALLBACK_COUNT} as the tools count`);
    return FALLBACK_COUNT;
  });
