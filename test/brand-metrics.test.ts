import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";
import { BRAND_METRICS } from "../src/data/brandMetrics.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const docs = await readFile(join(root, "docs/BRAND_METRICS.md"), "utf8");
const source = await readFile(join(root, "src/data/brandMetrics.ts"), "utf8");

/**
 * Removes CSS, inline style attributes, SVG geometry and comments so the
 * retired-claim scan only looks at human-visible copy and data strings.
 */
function stripNonContent(content: string): string {
  return content
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\sstyle="[^"]*"/g, "")
    .replace(/\sd="[^"]*"/g, "")
    .replace(/\s(?:fill|stroke|stroke-width|stop-color|stop-opacity)="[^"]*"/g, "")
    .split("\n")
    .filter((line) => !/^\s*(\.|@|\/\/|\*|\/\*|--)/.test(line))
    .join("\n");
}

async function collectSourceFiles(directory: string, files: string[] = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const child = join(directory, entry.name);
    if (entry.isDirectory()) await collectSourceFiles(child, files);
    else if (/\.(astro|ts)$/.test(entry.name)) files.push(child);
  }
  return files;
}

test("brand metrics docs contain every exported canonical value", () => {
  for (const [key, value] of Object.entries(BRAND_METRICS)) {
    assert.ok(docs.includes(value), `docs/BRAND_METRICS.md is missing ${key} = ${value}`);
    assert.ok(docs.includes(`\`${key}\``), `docs/BRAND_METRICS.md is missing the ${key} row`);
  }
  assert.match(source, /export const BRAND_METRICS/);
});

test("retired EventHex claims are absent from source copy", async () => {
  const patterns = [
    String.raw`4\.8/5`,
    String.raw`\b400\+`,
    String.raw`\b200\+`,
    String.raw`50\+\s*[Cc]ountries`,
    String.raw`15\+\s*[Cc]ountries`,
    String.raw`25\+\s*[Ff]eatures`,
    String.raw`25\+\s*[Ll]anguages`,
    String.raw`15\+\s*[Ll]anguages`,
    String.raw`\b4M\+`,
    String.raw`\b100K\+`,
    String.raw`\b50K\+`,
    String.raw`\b20K\+`,
    String.raw`\b500K\+`,
    String.raw`2,000\+`,
    String.raw`100\+\s*(?:[Bb]adge\s+)?[Tt]emplates`,
    String.raw`50\+\s*(?:[Bb]adge\s+)?[Tt]emplates`,
    String.raw`40\+\s*[Tt]emplates`,
    String.raw`40\+\s*[Ww]ebsite`,
    String.raw`20\+\s*[Pp]rinter`,
    String.raw`50\+\s*[Pp]rinter`,
    String.raw`\b78%`,
    String.raw`\b85%`,
    String.raw`\b98%`,
    String.raw`98%\s*open\s*rates?`,
    String.raw`99%\+`,
    String.raw`99\.9%`,
    String.raw`\b3x\b`,
    String.raw`3\.2x`,
    String.raw`<\s*3s`,
    String.raw`<\s*10s`,
    String.raw`<\s*30s`,
    String.raw`<\s*2min`,
    String.raw`under\s+(?:3|10|30)\s*seconds`,
    String.raw`Free plan available`,
    String.raw`200\+\s*Events Gamified`,
    String.raw`200\+\s*Gamified`,
    String.raw`80\+\s*Trade Shows`,
    String.raw`500\+\s*Exhibitors`,
    String.raw`500\+\s*Artists`,
    String.raw`400\+\s*Websites`,
    String.raw`1K\+\s*Recapped`,
    String.raw`50\+\s*Reports`,
    String.raw`90%\s*Time Saved`,
    String.raw`80%\s*Fewer`,
    String.raw`90%\s*Less`,
    String.raw`3x\s+(?:Engagement|Faster)`,
    String.raw`85%\s*Avg`,
    String.raw`98%\s*WhatsApp`,
    String.raw`99%\+\s*deliverability`,
  ];
  const retired = new RegExp(patterns.join("|"), "i");
  const files = await collectSourceFiles(join(root, "src"));
  const matches: string[] = [];
  for (const file of files) {
    const rel = relative(root, file).replaceAll("\\", "/");
    // Canonical values live here, and this file's Qatar expatriate demographic
    // figure is a third-party fact rather than an EventHex proof point.
    if (rel === "src/data/brandMetrics.ts" || rel === "src/data/locations.ts") continue;
    const content = stripNonContent(await readFile(file, "utf8"));
    const hit = content.split("\n").find((line) => retired.test(line));
    if (hit) matches.push(`${rel}: ${hit.trim().slice(0, 140)}`);
  }
  assert.deepEqual(matches, []);
});

test("every BRAND_METRICS import is actually used", async () => {
  const files = await collectSourceFiles(join(root, "src"));
  const dead: string[] = [];
  for (const file of files) {
    const content = await readFile(file, "utf8");
    if (!/import\s*\{[^}]*BRAND_METRICS[^}]*\}\s*from\s*["'][^"']*brandMetrics["']/.test(content)) continue;
    if (!/BRAND_METRICS\./.test(content)) dead.push(relative(root, file));
  }
  assert.deepEqual(dead, []);
});

test("homepage key components use the metrics single source of truth", async () => {
  for (const component of ["HeaderNew.astro", "DashboardSection.astro", "AITestimonials.astro"]) {
    const content = await readFile(join(root, "src/components/home-new", component), "utf8");
    assert.match(content, /import\s*\{[^}]*BRAND_METRICS[^}]*\}\s*from\s*["'][^"']*brandMetrics["']/, `${component} must import BRAND_METRICS`);
    assert.match(content, /BRAND_METRICS\./, `${component} must reference BRAND_METRICS`);
  }
});
