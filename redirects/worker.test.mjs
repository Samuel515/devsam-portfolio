// npm test   (node --test redirects/worker.test.mjs)
import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { destination } from "./worker.ts";

const cases = [
  ["https://devsamc.xyz/tools", "https://devsamtools.com/"],
  ["https://devsamc.xyz/tools/", "https://devsamtools.com/"],
  ["https://devsamc.xyz/tools/guides/", "https://devsamtools.com/guides/"],
  ["https://devsamc.xyz/tools/guides/compress-pdf-under-1mb-2mb/", "https://devsamtools.com/guides/compress-pdf-under-1mb-2mb/"],
  ["https://devsamc.xyz/tools/privacy/", "https://devsamtools.com/privacy/"],
  ["https://devsamc.xyz/tools/image-converter/heic-to-jpg/", "https://devsamtools.com/image-converter/heic-to-jpg/"],
  ["https://devsamc.xyz/tools/markdown-reader/?url=https://x.test/a.md", "https://devsamtools.com/markdown-reader/?url=https://x.test/a.md"],
  ["https://devsamc.xyz/terms/", "https://devsamtools.com/terms/"],
  ["https://devsamc.xyz/terms", "https://devsamtools.com/terms/"],
  ["https://image.devsamc.xyz/", "https://devsamtools.com/image-converter/"],
  ["https://image.devsamc.xyz/heic-to-jpg/", "https://devsamtools.com/image-converter/heic-to-jpg/"],
  ["https://dev.devsamc.xyz/base64/", "https://devsamtools.com/dev-formatter/base64/"],
  ["https://photo.devsamc.xyz/exif-viewer/", "https://devsamtools.com/photo-inspector/exif-viewer/"],
  ["https://pdf.devsamc.xyz/privacy/", "https://devsamtools.com/privacy/"],
  ["https://qr.devsamc.xyz/ads.txt", "https://devsamtools.com/ads.txt"],
  ["https://md.devsamc.xyz/?url=https://x.test/a.md", "https://devsamtools.com/markdown-reader/?url=https://x.test/a.md"],
];

test("old addresses map to their new page", () => {
  for (const [from, to] of cases) assert.equal(destination(new URL(from)), to, from);
});

test("other addresses are left alone", () => {
  for (const u of ["https://devsamc.xyz/", "https://devsamc.xyz/toolsx", "https://devsamc.xyz/studio/", "https://devsamc.xyz/about/", "https://devsamc.xyz/contact/", "https://devsamc.xyz/privacy/", "https://unknown.devsamc.xyz/"])
    assert.equal(destination(new URL(u)), null, u);
});

test("responds with a single 301", () => {
  const res = worker.fetch(new Request("https://bg.devsamc.xyz/white-background/"));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("Location"), "https://devsamtools.com/background-remover/white-background/");
  assert.equal(worker.fetch(new Request("https://nope.devsamc.xyz/")).status, 404);
});
