import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { BLOG_POSTS } from "@/data/blogPosts";

export default function BlogIndex() {
  return (
    <Layout>
      <section className="pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <header className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
              Hair Care Journal
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-primary leading-tight mb-8">
              Hair Care <span className="italic text-clay">Blog</span>
            </h1>
            <p className="text-lg text-foreground/70 font-light leading-relaxed">
              Practical guidance from Hair Spa Salon Toronto on treatments, healthy hair, styling, and caring for every texture.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="bg-card border border-border p-8 md:p-10 flex flex-col">
                <div className="flex items-center justify-between gap-4 mb-8 text-xs uppercase tracking-widest text-secondary">
                  <span>{post.category}</span>
                  <span className="text-foreground/50">{post.published}</span>
                </div>
                <h2 className="text-3xl font-serif text-primary leading-tight mb-5">
                  {post.title}
                </h2>
                <p className="text-foreground/70 font-light leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="mt-8 pt-6 border-t border-border flex items-center justify-between gap-4">
                  <span className="text-sm text-foreground/50">{post.readTime}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-clay uppercase tracking-widest text-sm font-medium hover:text-clay/80 transition-colors"
                  >
                    Read Article <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}