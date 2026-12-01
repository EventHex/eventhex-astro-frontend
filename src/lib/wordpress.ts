import { sanitizeBodyHeadings } from "./html-sanitize";

const WP_URL = import.meta.env.WP_URL || "https://cms.eventhex.ai";
const WP_API = `${WP_URL}/wp-json/wp/v2`;

/**
 * Rewrite any old eventhex.ai/wp-content/ URLs in WordPress HTML content
 * to point at the CMS subdomain, so images always resolve correctly.
 */
export function rewriteContentUrls(html: string): string {
  return html.replaceAll("https://eventhex.ai/wp-content/", `${WP_URL}/wp-content/`);
}

export interface WPRenderedField {
  rendered: string;
}

export interface WPMedia {
  id: number;
  source_url: string;
  alt_text: string;
  media_details?: {
    width?: number;
    height?: number;
    sizes?: Record<string, { source_url: string; width: number; height: number }>;
  };
}

export interface WPAuthorRecord {
  id: number;
  name: string;
  slug?: string;
}

export interface WPTermRecord {
  id: number;
  name: string;
  slug: string;
  taxonomy?: string;
}

export interface WPEmbedded {
  author?: WPAuthorRecord[];
  "wp:featuredmedia"?: WPMedia[];
  "wp:term"?: WPTermRecord[][];
}

export interface WPFaqItem {
  question: string;
  answer: string;
}

export interface WPSeoData {
  title: string;
  description: string;
  focusKeyword: string;
  canonical: string;
  ogImage: string;
  twitterCard: string;
  faqs: WPFaqItem[];
}

export interface WPBaseEntry {
  id: number;
  date: string;
  modified: string;
  slug: string;
  status: string;
  link: string;
  title: WPRenderedField;
  content: WPRenderedField;
  excerpt?: WPRenderedField | null;
  author: number;
  featured_media: number;
  _embedded?: WPEmbedded;
  seo?: WPSeoData;
}

export interface WPPost extends WPBaseEntry {
  categories: number[];
  tags: number[];
}

export interface WPNews extends WPBaseEntry {}

export interface WPPage {
  id: number;
  date: string;
  slug: string;
  status: string;
  link: string;
  title: WPRenderedField;
  content: WPRenderedField;
  author: number;
  featured_media: number;
}

export interface WPCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
  description: string;
}

export interface WPTag {
  id: number;
  name: string;
  slug: string;
  count: number;
}

/**
 * Simple in-memory cache for WordPress API responses.
 * TTL-based: entries expire after the configured duration.
 */
const apiCache = new Map<string, { data: unknown; expires: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function getCached<T>(key: string): T | undefined {
  const entry = apiCache.get(key);
  if (entry && Date.now() < entry.expires) return entry.data as T;
  if (entry) apiCache.delete(key);
  return undefined;
}

function setCache(key: string, data: unknown): void {
  apiCache.set(key, { data, expires: Date.now() + CACHE_TTL });
}

async function fetchAPI<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${WP_API}${endpoint}`);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));

  // 5-minute rotating cache buster to prevent Cloudflare edge-caching old responses indefinitely
  url.searchParams.set("_cb", String(Math.floor(Date.now() / 300000)));

  const cacheKey = url.toString();
  const cached = getCached<T>(cacheKey);
  if (cached) return cached;

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`WordPress API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json() as T;
  setCache(cacheKey, data);
  return data;
}

export interface WPUserRecord {
  id: number;
  name: string;
  slug?: string;
}

// Posts
export async function getPosts(params: Record<string, string> = {}): Promise<WPPost[]> {
  return fetchAPI<WPPost[]>("/posts", { per_page: "10", _embed: "true", ...params });
}

export async function getUsers(params: Record<string, string> = {}): Promise<WPUserRecord[]> {
  return fetchAPI<WPUserRecord[]>("/users", { per_page: "100", _fields: "id,name,slug", ...params });
}

export async function getMediaList(params: Record<string, string> = {}): Promise<WPMedia[]> {
  return fetchAPI<WPMedia[]>("/media", {
    per_page: "100",
    _fields: "id,source_url,alt_text,media_details",
    ...params,
  });
}

async function getMediaByIds(ids: number[]): Promise<WPMedia[]> {
  const uniqueIds = [...new Set(ids.filter((id) => id > 0))];
  if (uniqueIds.length === 0) return [];
  const chunks: number[][] = [];
  for (let i = 0; i < uniqueIds.length; i += 100) {
    chunks.push(uniqueIds.slice(i, i + 100));
  }
  const results = await Promise.all(
    chunks.map((chunk) =>
      fetchAPI<WPMedia[]>("/media", {
        include: chunk.join(","),
        per_page: "100",
        _fields: "id,source_url,alt_text,media_details",
      }).catch(() => []),
    ),
  );
  return results.flat();
}

/**
 * Fetches blog post summaries without heavy body HTML or _embed expansion,
 * hydrating categories, authors, and featured images in lightweight parallel calls.
 */
export async function getPostSummaries(params: Record<string, string> = {}): Promise<WPPost[]> {
  type WPPostSummary = Omit<WPPost, "content"> & { content?: WPRenderedField };

  const [posts, categories, users, initialMedia] = await Promise.all([
    fetchAPI<WPPostSummary[]>("/posts", {
      per_page: "100",
      _fields: "id,date,modified,slug,status,link,title,excerpt,author,featured_media,categories,tags",
      ...params,
    }),
    getCategories().catch(() => []),
    getUsers().catch(() => []),
    getMediaList().catch(() => []),
  ]);

  const mediaMap = new Map<number, WPMedia>(initialMedia.map((m) => [m.id, m]));
  const missingMediaIds = posts
    .map((p) => p.featured_media)
    .filter((id) => id > 0 && !mediaMap.has(id));
  if (missingMediaIds.length > 0) {
    const extraMedia = await getMediaByIds(missingMediaIds);
    extraMedia.forEach((m) => mediaMap.set(m.id, m));
  }

  const catMap = new Map<number, WPCategory>(categories.map((c) => [c.id, c]));
  const userMap = new Map<number, WPUserRecord>(users.map((u) => [u.id, u]));

  return posts.map((raw) => {
    const authorRec = userMap.get(raw.author);
    const mediaRec = raw.featured_media ? mediaMap.get(raw.featured_media) : undefined;
    const catTerms: WPTermRecord[] = (raw.categories || [])
      .map((id) => catMap.get(id))
      .filter((c): c is WPCategory => Boolean(c))
      .map((c) => ({ id: c.id, name: c.name, slug: c.slug, taxonomy: "category" }));

    return {
      ...raw,
      content: raw.content ?? { rendered: "" },
      _embedded: {
        author: authorRec ? [{ id: authorRec.id, name: authorRec.name, slug: authorRec.slug }] : [],
        "wp:featuredmedia": mediaRec ? [mediaRec] : [],
        "wp:term": [catTerms],
      },
    };
  });
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const posts = await fetchAPI<WPPost[]>("/posts", { slug, _embed: "true" });
  return posts[0] ?? null;
}

export async function getPostById(id: number): Promise<WPPost> {
  return fetchAPI<WPPost>(`/posts/${id}`, { _embed: "true" });
}

// News
export async function getNews(params: Record<string, string> = {}): Promise<WPNews[]> {
  return fetchAPI<WPNews[]>("/news", { per_page: "10", _embed: "true", ...params });
}

export async function getNewsBySlug(slug: string): Promise<WPNews | null> {
  const newsEntries = await fetchAPI<WPNews[]>("/news", { slug, _embed: "true" });
  return newsEntries[0] ?? null;
}

// Pages
export async function getPages(params: Record<string, string> = {}): Promise<WPPage[]> {
  return fetchAPI<WPPage[]>("/pages", { per_page: "100", ...params });
}

export async function getPageBySlug(slug: string): Promise<WPPage | null> {
  const pages = await fetchAPI<WPPage[]>("/pages", { slug });
  return pages[0] ?? null;
}

// Media
export async function getMedia(id: number): Promise<WPMedia> {
  return fetchAPI<WPMedia>(`/media/${id}`);
}

// Categories
export async function getCategories(params: Record<string, string> = {}): Promise<WPCategory[]> {
  return fetchAPI<WPCategory[]>("/categories", { per_page: "100", ...params });
}

export async function getCategoryBySlug(slug: string): Promise<WPCategory | null> {
  const cats = await fetchAPI<WPCategory[]>("/categories", { slug });
  return cats[0] ?? null;
}

// Tags
export async function getTags(params: Record<string, string> = {}): Promise<WPTag[]> {
  return fetchAPI<WPTag[]>("/tags", { per_page: "100", ...params });
}

// Sitemap helpers — fetch all entries with pagination
async function fetchAllEntries<T>(endpoint: string, fields: string): Promise<T[]> {
  const all: T[] = [];
  let page = 1;

  while (true) {
    const url = new URL(`${WP_API}${endpoint}`);
    url.searchParams.set("per_page", "100");
    url.searchParams.set("page", String(page));
    url.searchParams.set("_fields", fields);

    const response = await fetch(url.toString());
    if (!response.ok) break;

    const entries = (await response.json()) as T[];
    if (entries.length === 0) break;

    all.push(...entries);
    const totalPages = Number(response.headers.get("X-WP-TotalPages") ?? "1");
    if (page >= totalPages) break;
    page++;
  }

  return all;
}

export interface WPSitemapEntry {
  slug: string;
  modified: string;
}

// Case Studies

export interface WPCaseStudyMeta {
  cs_client_name: string;
  cs_industry: string;
  cs_result_headline: string;
  cs_quote: string;
  cs_quote_author: string;
  cs_metrics: string; // JSON string: [{label:string,value:string}]
  cs_logo_url: string;
}

export interface WPCaseStudy extends WPBaseEntry {
  meta: WPCaseStudyMeta;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  image: { src: string; alt: string } | null;
  clientName: string;
  industry: string;
  resultHeadline: string;
  quote: string;
  quoteAuthor: string;
  metrics: CaseStudyMetric[];
  logoUrl: string;
}

function normalizeCaseStudy(raw: WPCaseStudy): CaseStudy {
  const media = raw._embedded?.["wp:featuredmedia"]?.[0];
  const image = media ? { src: media.source_url, alt: media.alt_text || raw.title.rendered } : null;

  let metrics: CaseStudyMetric[] = [];
  try {
    metrics = JSON.parse(raw.meta.cs_metrics || "[]");
  } catch {
    metrics = [];
  }

  return {
    id: raw.id,
    slug: raw.slug,
    title: raw.title.rendered,
    excerpt: raw.excerpt?.rendered ?? "",
    contentHtml: sanitizeBodyHeadings(rewriteContentUrls(raw.content?.rendered ?? ""), raw.title.rendered),
    image,
    clientName: raw.meta.cs_client_name || "",
    industry: raw.meta.cs_industry || "",
    resultHeadline: raw.meta.cs_result_headline || "",
    quote: raw.meta.cs_quote || "",
    quoteAuthor: raw.meta.cs_quote_author || "",
    metrics,
    logoUrl: raw.meta.cs_logo_url || "",
  };
}

export async function getCaseStudies(params: Record<string, string> = {}): Promise<CaseStudy[]> {
  const raw = await fetchAPI<WPCaseStudy[]>("/case-studies", { per_page: "100", _embed: "true", ...params });
  return raw.map(normalizeCaseStudy);
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  const raw = await fetchAPI<WPCaseStudy[]>("/case-studies", { slug, _embed: "true" });
  return raw[0] ? normalizeCaseStudy(raw[0]) : null;
}

export async function getAllPostSlugs(): Promise<WPSitemapEntry[]> {
  return fetchAllEntries<WPSitemapEntry>("/posts", "slug,modified");
}

export async function getAllNewsSlugs(): Promise<WPSitemapEntry[]> {
  return fetchAllEntries<WPSitemapEntry>("/news", "slug,modified");
}
