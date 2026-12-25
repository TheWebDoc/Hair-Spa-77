// Title and description for a page. Used by the browser and the Netlify build.
// The .ts extensions let Node load this file directly during the build.
import { BLOG_POSTS } from "./blogPosts.ts";
import { PAGE_META } from "./pageMetadata.ts";

export function getRouteMeta(route: string) {
  if (PAGE_META[route]) return PAGE_META[route];
  // A blog post without its own PAGE_META entry uses its title and excerpt.
  const post = BLOG_POSTS.find((p) => route === `/blog/${p.slug}`);
  if (post) return { title: `${post.title} | Hair Spa 77`, description: post.excerpt };
  return undefined;
}
