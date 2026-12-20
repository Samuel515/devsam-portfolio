// The free browser tools, listed on the home page. Each one lives at devsamtools.com/<slug>/ and is built and deployed from the devsam-tools repo.
// Slugs must match `path` in its packages/ui/src/tools.ts. Hues match each tool's accent colour.

export type HubTool = {
  slug: string;
  name: string;
  tagline: string;
  hue: number;
  glyph: string;
  category: string;
  description: string;
};

export const hubTools: HubTool[] = [
  {
    slug: "bank-statement-converter",
    name: "Bank Statement Converter",
    tagline: "Turn PDF statements into Excel, with balances checked.",
    hue: 200,
    glyph: "ST",
    category: "Money",
    description:
      "Bank Statement Converter turns a PDF statement into Excel or CSV and checks that every balance adds up. Tested with OPay, PalmPay, Moniepoint and UBA statements, and the file never leaves your device.",
  },
  {
    slug: "markdown-reader",
    name: "Markdown Reader",
    tagline: "Read, edit and export Markdown files.",
    hue: 255,
    glyph: "MD",
    category: "Writing & text",
    description:
      "Markdown Reader opens .md files in a clean reading view, lets you edit them, and exports to PDF or HTML. It runs in your browser, so notes, READMEs, and docs stay on your device.",
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    tagline: "HEIC, WebP, PNG, JPG, AVIF and more.",
    hue: 45,
    glyph: "IM",
    category: "Images",
    description:
      "Image Converter changes images between formats like PNG, JPG, WebP, AVIF, GIF, BMP, ICO, and HEIC. It handles conversion in the browser, which is useful for quick format fixes without uploading files to a server.",
  },
  {
    slug: "pdf-to-image",
    name: "PDF to Image",
    tagline: "Turn PDF pages into high-quality images.",
    hue: 25,
    glyph: "P→",
    category: "PDF",
    description:
      "PDF to Image turns PDF pages into PNG, JPG, or WebP images. It's useful when you need a page as an image for sharing, previews, slides, or social posts.",
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    tagline: "Shrink images by up to 80% with mozjpeg.",
    hue: 185,
    glyph: "CP",
    category: "Images",
    description:
      "Image Compressor reduces image file size while keeping visual quality. It supports bulk compression and target file sizes, making it useful for web uploads, email attachments, and faster pages.",
  },
  {
    slug: "pdf-toolkit",
    name: "PDF Tools",
    tagline: "Edit, sign, merge, split and protect PDFs.",
    hue: 350,
    glyph: "PDF",
    category: "PDF",
    description:
      "PDF Tools covers everyday document work in one place: edit and sign PDFs, fill in forms, merge, split, crop, add page numbers or a watermark, redact private details, and add or remove passwords. Everything runs in the browser without uploading files.",
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    tagline: "Styled QR codes for links, Wi-Fi and WhatsApp.",
    hue: 295,
    glyph: "QR",
    category: "QR & sharing",
    description:
      "QR Code Generator creates QR codes for links, Wi-Fi details, WhatsApp messages, contacts, and more. You can style the code and download it for print or digital use.",
  },
  {
    slug: "qr-code-scanner",
    name: "QR Code Scanner",
    tagline: "Scan QR codes with your camera or an image.",
    hue: 280,
    glyph: "SC",
    category: "QR & sharing",
    description:
      "QR Code Scanner reads QR codes from your camera or from an image you drop in. It gives you the decoded content quickly, with actions like opening links, copying text, and scanning again without leaving the page.",
  },
  {
    slug: "dev-formatter",
    name: "Dev Formatter",
    tagline: "JSON, Base64, URL encoding and JWTs.",
    hue: 85,
    glyph: "{}",
    category: "Developer tools",
    description:
      "Dev Formatter is a set of small developer utilities for formatting JSON, encoding and decoding Base64, encoding URLs, and decoding JWTs. It's handy for quick debugging and data checks in the browser.",
  },
  {
    slug: "code-minifier",
    name: "Code Minifier",
    tagline: "Minify JavaScript, CSS, HTML and JSON.",
    hue: 215,
    glyph: "MN",
    category: "Developer tools",
    description:
      "Code Minifier shrinks JavaScript, CSS, HTML, and JSON by removing unnecessary characters. It's useful when you want smaller assets or quick minified output for testing and delivery.",
  },
  {
    slug: "javascript-obfuscator",
    name: "JavaScript Obfuscator",
    tagline: "Protect JavaScript from copying.",
    hue: 140,
    glyph: "OB",
    category: "Developer tools",
    description:
      "JavaScript Obfuscator makes JavaScript harder to read and copy by transforming code structure and identifiers. It's useful for client-side code you want to add friction to, while keeping in mind that browser code can still be inspected.",
  },
  {
    slug: "background-remover",
    name: "Background Remover",
    tagline: "AI background removal that runs in the browser.",
    hue: 320,
    glyph: "BG",
    category: "Images",
    description:
      "Background Remover cuts out image backgrounds in the browser using AI for photos and a dedicated mode for signatures or logos. It's useful for product photos, profile pictures, and clean transparent assets.",
  },
  {
    slug: "image-resizer",
    name: "Image Resizer",
    tagline: "Social, passport and custom sizes, perfectly framed.",
    hue: 60,
    glyph: "RS",
    category: "Images",
    description:
      "Image Resizer crops and resizes images for common sizes like social posts, profile photos, passports, and custom dimensions. It helps you get the right size without stretching or guessing.",
  },
  {
    slug: "pdf-compressor",
    name: "PDF Compressor",
    tagline: "Shrink PDFs for email and upload limits.",
    hue: 10,
    glyph: "PC",
    category: "PDF",
    description:
      "PDF Compressor reduces PDF file size for email, portals, and upload limits. It can also aim for a target size, which is useful when a form requires a strict maximum.",
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    tagline: "Words, characters, reading time and keywords.",
    hue: 235,
    glyph: "WC",
    category: "Writing & text",
    description:
      "Word Counter counts words, characters, sentences, paragraphs, and reading time. It's useful for essays, posts, scripts, and any writing where length matters.",
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    tagline: "Strong passwords and memorable passphrases.",
    hue: 165,
    glyph: "PW",
    category: "QR & sharing",
    description:
      "Password Generator creates strong random passwords and memorable passphrases. It uses cryptographic randomness in the browser, so you can generate credentials without sending them anywhere.",
  },
  {
    slug: "photo-inspector",
    name: "Photo Inspector",
    tagline: "See where a photo has been and remove its metadata.",
    hue: 110,
    glyph: "PI",
    category: "Images",
    description:
      "Photo Inspector shows what a photo says about itself: when and where it was taken, the camera, the app that saved it, AI labels and Content Credentials, and clues about how it was shared. It can then remove the metadata, without re-saving the image, before you share it.",
  },
];

export const getHubTool = (slug: string) => hubTools.find((t) => t.slug === slug);

export const hubCategories = [...new Set(hubTools.map((t) => t.category))];
