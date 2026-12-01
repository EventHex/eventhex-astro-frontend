import { getLegacyBlogRedirect } from "./blog-redirects.ts";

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

const SKIP_LINK_PREFIXES = [
  "/wp-admin/",
  "/wp-content/",
  "/wp-json/",
  "/api/",
  "/_astro/",
  "/cdn-cgi/",
  "/.well-known/",
  "/favicon",
];

const LEGACY_INTERNAL_PATHS: Record<string, string> = {
  "/ai-smart-connect": "/enhance-networking-ai-smart-connect/",
  "/home-new": "/",
  "/contact": "/contact-en/",
  "/event-management": "/features/",
  "/features/registration": "/event-registration/",
  "/event-registration": "/event-registration/",
  "/centralized-dashboard": "/centralized-dashboard/",
  "/features/live-transcription": "/ai-session-recap/",
  "/badge-certificate-designer": "/badge-builder/",
  "/pricing": "/book-a-demo/",
  "/ai-event-tech": "/ai-event-copilot/",
};

const FILE_EXT_RE = /\.[a-z0-9]{1,8}$/i;
const INTERNAL_HREF_RE =
  /href=(["'])(https?:\/\/(?:www\.|cms\.)?eventhex\.ai(?:[/?#][^"']*)?|\/(?!\/)[^"']*)\1/gi;

const OPTIMIZED_CMS_IMAGES: Record<string, string> = {
  "/wp-content/uploads/2024/12/retention-rate-scaled.jpg": "/blog-images/retention-rate.webp",
  "/wp-content/uploads/2025/02/output-1.png": "/blog-images/output-1.webp",
  "/wp-content/uploads/2025/01/free_ticket_mockup_1-copy-1.png": "/blog-images/free-ticket-mockup.webp",
};
const OPTIMIZED_CMS_WEBP_PATHS = new Set(Object.values(OPTIMIZED_CMS_IMAGES));

/**
 * Replaces known multi-hundred-KB WordPress CMS uploads with locally hosted,
 * compressed WebP assets served directly from Cloudflare Assets.
 */
export function rewriteOptimizedImageUrl(url: string): string {
  if (!url) return "";
  return url.replace(
    /(?:https?:)?\/\/(?:www\.|cms\.)?eventhex\.ai(\/wp-content\/uploads\/[^"'\s),]+)/gi,
    (full, wpPath: string) => OPTIMIZED_CMS_IMAGES[wpPath.toLowerCase()] ?? full
  );
}

/**
 * Normalizes WordPress HTML media URLs to wpUrl and rewrites internal eventhex.ai
 * links (legacy slugs + missing trailing slashes) so rendered posts avoid 301 hops.
 */
export function normalizeContentLinks(html: string, wpUrl = "https://cms.eventhex.ai"): string {
  if (!html) return "";

  const cleanWpUrl = wpUrl.replace(/\/+$/, "");
  const withOptimizedImgs = rewriteOptimizedImageUrl(html).replace(
    /<img\b[^>]*>/gi,
    (imgTag) => {
      const srcMatch = imgTag.match(/\bsrc=(["'])([^"']+)\1/i);
      if (!srcMatch || !OPTIMIZED_CMS_WEBP_PATHS.has(srcMatch[2])) {
        return imgTag;
      }
      return imgTag
        .replace(/\s+\bsrcset=(["'])[^"']*\1/gi, "")
        .replace(/\s+\bsizes=(["'])[^"']*\1/gi, "");
    }
  );
  const withCmsAssets = withOptimizedImgs.replace(
    /https?:\/\/(?:www\.)?eventhex\.ai\/wp-content\//gi,
    `${cleanWpUrl}/wp-content/`
  );

  return withCmsAssets.replace(INTERNAL_HREF_RE, (_match, quote: string, rawUrl: string) => {
    const originMatch = rawUrl.match(/^https?:\/\/(?:www\.|cms\.)?eventhex\.ai/i);
    const hasOrigin = Boolean(originMatch);
    const rest = originMatch ? rawUrl.slice(originMatch[0].length) : rawUrl;

    const hashIdx = rest.indexOf("#");
    const beforeHash = hashIdx >= 0 ? rest.slice(0, hashIdx) : rest;
    const hash = hashIdx >= 0 ? rest.slice(hashIdx) : "";
    const queryIdx = beforeHash.indexOf("?");
    const rawPath = queryIdx >= 0 ? beforeHash.slice(0, queryIdx) : beforeHash;
    const search = queryIdx >= 0 ? beforeHash.slice(queryIdx) : "";

    const pathname = rawPath || "/";
    if (SKIP_LINK_PREFIXES.some((p) => pathname === p.slice(0, -1) || pathname.startsWith(p))) {
      return `href=${quote}${rawUrl}${quote}`;
    }

    const key = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    let normalizedPath: string;
    if (LEGACY_INTERNAL_PATHS[key]) {
      normalizedPath = LEGACY_INTERNAL_PATHS[key];
    } else if (pathname === "/") {
      normalizedPath = "/";
    } else if (FILE_EXT_RE.test(pathname)) {
      normalizedPath = pathname;
    } else {
      normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    }

    // Consolidated / renamed WordPress articles: link straight to the survivor
    // instead of sending readers through a 301 hop.
    normalizedPath = getLegacyBlogRedirect(normalizedPath) ?? normalizedPath;

    const prefix = hasOrigin ? "https://eventhex.ai" : "";
    return `href=${quote}${prefix}${normalizedPath}${search}${hash}${quote}`;
  });
}
