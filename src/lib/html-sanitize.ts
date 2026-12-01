const HTML_ENTITIES: Record<string, string> = {
  amp: "&",
  apos: "'",
  gt: ">",
  hellip: "...",
  ldquo: '"',
  lsquo: "'",
  lt: "<",
  mdash: "-",
  nbsp: " ",
  ndash: "-",
  quot: '"',
  rdquo: '"',
  rsquo: "'",
};

function decodeBasicEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number.parseInt(code, 10)))
    .replace(/&#x([\da-f]+);/gi, (_, code: string) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, entity: string) => HTML_ENTITIES[entity.toLowerCase()] ?? match);
}

function normalizeHeadingText(raw: string): string {
  return decodeBasicEntities(raw.replace(/<[^>]+>/g, " "))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Removes empty <h1> tags, removes redundant body <h1> elements matching pageTitle,
 * and downgrades any remaining body <h1> elements to <h2> so each page has one H1.
 */
export function sanitizeBodyHeadings(rawHtml: string, pageTitle?: string): string {
  if (!rawHtml) return "";

  const normalizedTitle = pageTitle ? normalizeHeadingText(pageTitle) : "";

  return rawHtml
    .replace(/<h1\b[^>]*>(?:\s|&nbsp;|&#160;|<br\s*\/?>)*<\/h1>/gi, "")
    .replace(/<h1(\b[^>]*)>([\s\S]*?)<\/h1>/gi, (_match, attrs: string, inner: string) => {
      const normalizedInner = normalizeHeadingText(inner);
      if (!normalizedInner) {
        return "";
      }
      if (normalizedTitle && normalizedInner === normalizedTitle) {
        return "";
      }
      return `<h2${attrs}>${inner}</h2>`;
    });
}
