import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/**
 * Articles are Markdown files in content/writing. The file name is the URL slug,
 * and the block between the opening `---` lines holds `key: value` pairs:
 *
 *   ---
 *   title: What I learned running a homelab
 *   date: 2027-01-15
 *   summary: One sentence for the list page, search results and link previews.
 *   draft: true        (optional; drafts are left out of the build)
 *   ---
 */
export interface Post {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  summary: string;
  html: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "writing");

/** Stands in for a slug while there are no articles, so the static export has a route to build. */
export const NO_POSTS_SLUG = "no-articles-yet";

function parse(slug: string, source: string): Post | null {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`content/writing/${slug}.md has no front matter block.`);

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const value = line.slice(separator + 1).trim();
    meta[line.slice(0, separator).trim()] = value.replace(/^(["'])(.*)\1$/, "$2");
  }

  if (meta.draft === "true") return null;
  for (const key of ["title", "date", "summary"]) {
    if (!meta[key]) throw new Error(`content/writing/${slug}.md is missing "${key}".`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) {
    throw new Error(`content/writing/${slug}.md: write the date as YYYY-MM-DD.`);
  }

  return {
    slug,
    title: meta.title,
    date: meta.date,
    summary: meta.summary,
    html: marked.parse(match[2], { async: false }),
  };
}

/** Published articles, newest first. */
export function getPosts(): Post[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => parse(file.slice(0, -3), fs.readFileSync(path.join(CONTENT_DIR, file), "utf8")))
    .filter((post): post is Post => post !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
