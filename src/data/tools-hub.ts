// The free browser tools live at devsamtools.com/<slug>/ and are built from the devsam-tools repo.
import { toolsSite } from "./site";

// Shown on the home page and the 404 page.
export const featuredTools = [
  { slug: "bank-statement-converter", name: "Bank Statement Converter", tagline: "Turn PDF statements into Excel, with balances checked." },
  { slug: "pdf-toolkit", name: "PDF Tools", tagline: "Edit, sign, merge, split and protect PDFs." },
  { slug: "background-remover", name: "Background Remover", tagline: "AI background removal that runs in the browser." },
  { slug: "image-converter", name: "Image Converter", tagline: "HEIC, WebP, PNG, JPG, AVIF and more." },
  { slug: "photo-inspector", name: "Photo Inspector", tagline: "See where a photo has been and remove its metadata." },
  { slug: "qr-code-generator", name: "QR Code Generator", tagline: "Styled QR codes for links, Wi-Fi and WhatsApp." },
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
