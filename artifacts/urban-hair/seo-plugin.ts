import type { Plugin } from "vite";
import { PAGE_META, SITE_URL } from "./src/data/pageMetadata";

// Source-level metadata for the priority pages and newly added articles.
const PRIORITY_ROUTES = ["/", "/about", "/services", "/blog/keratin-hair-treatment-toronto"];

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function pageHtml(html: string, route: string) {
  const meta = PAGE_META[route];
  const canonical = `${SITE_URL}${route}`;
  let result = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
  const values: Record<string, string> = {
    description: meta.description,
    "og:title": meta.title,
    "og:description": meta.description,
    "og:url": canonical,
    "twitter:title": meta.title,
    "twitter:description": meta.description,
  };
  for (const [key, value] of Object.entries(values)) {
    result = result.replace(
      new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`, "i"),
      (_match, before, after) => `${before}${escapeHtml(value)}${after}`,
    );
  }
  return result.replace(
    /(<link rel="canonical" href=")[^"]*(")/i,
    (_match, before, after) => `${before}${escapeHtml(canonical)}${after}`,
  );
}

export function priorityPageSeo(basePath: string): Plugin {
  return {
    name: "priority-page-seo",
    enforce: "post",
    transformIndexHtml(html, context) {
      const pathname = new URL(context.originalUrl ?? context.path, "http://localhost").pathname;
      const route = pathname.slice(basePath.replace(/\/$/, "").length)
        .replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
      return PRIORITY_ROUTES.includes(route) ? pageHtml(html, route) : html;
    },
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (!index || index.type !== "asset" || typeof index.source !== "string") {
        throw new Error("The homepage HTML is required to build the priority SEO pages.");
      }
      for (const route of PRIORITY_ROUTES.filter((route) => route !== "/")) {
        this.emitFile({
          type: "asset",
          fileName: `${route.slice(1)}/index.html`,
          source: pageHtml(index.source, route),
        });
      }
    },
  };
}
