// Turns guide text into safe HTML. Supports `code`, **bold** and [text](url). Everything else is escaped.

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const linkClass = "text-fg underline decoration-line-strong underline-offset-4 hover:text-accent";
const codeClass = "rounded bg-elev px-1.5 py-0.5 font-mono text-[0.9em] text-fg";

export function inline(text: string): string {
  // Code spans first, held aside so their contents aren't read as bold or links.
  const codes: string[] = [];
  const held = text.replace(/`([^`]+)`/g, (_, c: string) => `\u0000${codes.push(c) - 1}\u0000`);
  return escape(held)
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-medium text-fg">$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, href: string) => {
      const external = /^https?:\/\//.test(href);
      const attrs = external ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${href}" class="${linkClass}"${attrs}>${label}</a>`;
    })
    .replace(/\u0000(\d+)\u0000/g, (_, i: string) => `<code class="${codeClass}">${escape(codes[Number(i)]!)}</code>`);
}

/** Plain text with the inline marks removed, for word counts and meta tags. */
export const plain = (text: string) =>
  text.replace(/`([^`]+)`/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
