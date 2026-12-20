// Sends the old tool addresses to devsamtools.com with a permanent redirect, in one hop.
//   devsamc.xyz/tools/<rest>        -> devsamtools.com/<rest>   (/tools/ itself -> the home page)
//   devsamc.xyz/terms/              -> devsamtools.com/terms/   (the terms cover the tools)
//   <sub>.devsamc.xyz/<rest>        -> devsamtools.com/<tool path>/<rest>
// Deployed on its own (redirects/wrangler.jsonc) to the devsamc.xyz account.

export const target = "https://devsamtools.com";

/** Old subdomain -> the tool's path on devsamtools.com. */
export const subdomains: Record<string, string> = {
  md: "markdown-reader",
  image: "image-converter",
  pdf2img: "pdf-to-image",
  compress: "image-compressor",
  pdf: "pdf-toolkit",
  qr: "qr-code-generator",
  qrscan: "qr-code-scanner",
  dev: "dev-formatter",
  minify: "code-minifier",
  obfuscate: "javascript-obfuscator",
  bg: "background-remover",
  resize: "image-resizer",
  pdfcompress: "pdf-compressor",
  words: "word-counter",
  password: "password-generator",
  photo: "photo-inspector",
};

/** Where an old URL now lives, or null if it isn't one of ours. */
export function destination(url: URL): string | null {
  const { hostname, pathname, search } = url;

  if (hostname === "devsamc.xyz" || hostname === "www.devsamc.xyz") {
    if (/^\/terms\/?$/.test(pathname)) return `${target}/terms/`;
    if (pathname !== "/tools" && !pathname.startsWith("/tools/")) return null;
    const rest = pathname.slice("/tools".length) || "/";
    return target + rest + search;
  }

  const sub = hostname.endsWith(".devsamc.xyz") ? hostname.slice(0, -".devsamc.xyz".length) : "";
  const path = subdomains[sub];
  if (!path) return null;
  if (/^\/(ads|robots)\.txt$/.test(pathname)) return target + pathname;
  if (/^\/privacy\/?$/.test(pathname)) return `${target}/privacy/`;
  return `${target}/${path}${pathname}${search}`;
}

export default {
  fetch(request: Request): Response {
    const to = destination(new URL(request.url));
    return to ? Response.redirect(to, 301) : new Response("Not found", { status: 404 });
  },
};
