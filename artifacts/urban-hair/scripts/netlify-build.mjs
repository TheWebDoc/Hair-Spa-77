// Netlify build: builds the site, writes one HTML file per page, and adds the
// services menu as static data.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { BLOG_POSTS } from "../src/data/blogPosts.ts";
import { SITE_URL } from "../src/data/pageMetadata.ts";
import { getRouteMeta } from "../src/data/routeMeta.ts";

const appDir = path.resolve(import.meta.dirname, "..");
const outDir = path.join(appDir, "dist/public");

execFileSync("pnpm", ["run", "build"], {
  cwd: appDir,
  stdio: "inherit",
  env: {
    ...process.env,
    NODE_ENV: "production",
    BASE_PATH: "/",
    PORT: "5000", // required by vite.config.ts; no server is started
    VITE_NETLIFY_FORMS: "true",
  },
});

// Every fixed route in App.tsx, plus every blog post.
const appSource = readFileSync(path.join(appDir, "src/App.tsx"), "utf8")
  .replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
const appRoutes = [...appSource.matchAll(/<Route\s[^>]*?path=["']([^"']+)["']/g)]
  .map((match) => match[1]);
if (!appRoutes.includes("/")) throw new Error("No routes found in App.tsx.");

const routes = new Set([
  ...appRoutes.filter((route) => !route.includes(":")),
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
]);

for (const post of BLOG_POSTS) {
  if (!appRoutes.includes(`/blog/${post.slug}`) && !appRoutes.includes("/blog/:slug")) {
    console.warn(`WARNING: blog post "${post.slug}" has no route in App.tsx.`);
  }
}

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Fails the build if the tag is missing, so a page never ships with wrong SEO.
function replaceTag(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`);
  return html.replace(pattern, (_match, before, after) => `${before}${escapeHtml(value)}${after}`);
}

const template = readFileSync(path.join(outDir, "index.html"), "utf8");

for (const route of routes) {
  const meta = getRouteMeta(route);
  if (!meta) throw new Error(`Add a title and description for "${route}" to PAGE_META.`);

  const url = `${SITE_URL}${route}`;
  let html = replaceTag(template, /(<title>)[\s\S]*?(<\/title>)/, meta.title);
  for (const [name, value] of Object.entries({
    description: meta.description,
    "og:title": meta.title,
    "og:description": meta.description,
    "og:url": url,
    "twitter:title": meta.title,
    "twitter:description": meta.description,
  })) {
    html = replaceTag(html, new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*(")`), value);
  }
  html = replaceTag(html, /(<link rel="canonical" href=")[^"]*(")/, url);

  const file = path.join(outDir, route.slice(1), "index.html");
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, html);
}

mkdirSync(path.join(outDir, "api"), { recursive: true });
copyFileSync(path.join(appDir, "data/services.json"), path.join(outDir, "api/services.json"));

console.log(`Netlify build ready: ${routes.size} pages and the services menu.`);
