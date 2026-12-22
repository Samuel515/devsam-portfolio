// Generates the share card, Apple touch icon and favicons in public/.
// Usage: npm run brand
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const bg = "#060606";
const accent = "#ff4d1f";
const font = "Segoe UI, Helvetica, Arial, sans-serif";

// S/ mark on a 64px grid. The S is an outlined path so it looks the same without the font.
const mark = (radius) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${bg}"/><path d="M34 22.5C32 18.5 28.5 17 24.5 17c-5.5 0-9.5 2.8-9.5 7.2 0 9.8 19.5 5.3 19.5 15.3 0 4.7-4.2 7.5-10 7.5-5 0-8.8-2-10.5-6.5" fill="none" stroke="#fff" stroke-width="6.5"/><path d="M49 12h7L45 52h-7z" fill="${accent}"/></svg>`.trim();

const lines = Array.from({ length: 7 }, (_, i) => `<path d="M${i * 200 + 80} 0V630" stroke="#fff" stroke-opacity="0.08"/>`).join("");
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <text x="72" y="300" font-family="${font}" font-size="138" font-weight="700" letter-spacing="-7" fill="#fff">Samuel</text>
  <text x="72" y="424" font-family="${font}" font-size="138" font-weight="700" letter-spacing="-7" fill="#fff">Ogbodo<tspan fill="${accent}" dx="6">/</tspan></text>
  <text x="78" y="500" font-family="${font}" font-size="32" font-weight="600" fill="#fff">Fullstack Software Engineer</text>
  <text x="78" y="544" font-family="${font}" font-size="28" fill="#b5b3b1">Co-Founder &amp; CTO, VerityWave</text>
</svg>`;

// Portrait fades out at the left and bottom, into the page black.
const size = { width: 700, height: 630 };
const fade = `
<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}">
  <defs>
    <linearGradient id="x"><stop offset="0" stop-opacity="0"/><stop offset="0.25"/><stop offset="0.85"/><stop offset="1" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#x)"/>
</svg>`;
const portrait = await sharp("src/assets/samuel-ogbodo.jpeg")
  .extract({ left: 90, top: 130, width: 778, height: 700 })
  .resize(size)
  .linear(1.12, -14)
  .ensureAlpha()
  .composite([{ input: Buffer.from(fade), blend: "dest-in" }])
  .png()
  .toBuffer();

await sharp({ create: { width: 1200, height: 630, channels: 3, background: bg } })
  .composite([
    { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${lines}</svg>`) },
    { input: portrait, left: 500, top: 0 },
    { input: Buffer.from(og) },
  ])
  .png()
  .toFile("public/og.png");

const png = (px, radius = 14) => sharp(Buffer.from(mark(radius)), { density: 72 * (px / 32) }).resize(px, px).png().toBuffer();

// ICO container around one 48px PNG.
const ico = async () => {
  const img = await png(48);
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(48, 6);
  head.writeUInt8(48, 7);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(img.length, 14);
  head.writeUInt32LE(22, 18);
  return Buffer.concat([head, img]);
};

await Promise.all([
  writeFile("public/favicon.svg", `${mark(14)}\n`),
  writeFile("public/favicon.ico", await ico()),
  writeFile("public/favicon-96x96.png", await png(96)),
  writeFile("public/apple-touch-icon.png", await png(180, 0)),
]);
console.log("wrote og.png, apple-touch-icon.png and favicons");
