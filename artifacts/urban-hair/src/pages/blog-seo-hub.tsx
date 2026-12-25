import { Link, useParams } from "wouter";
import { Layout } from "@/components/layout/Layout";
import NotFound from "@/pages/not-found";
import posts from "@/data/seoHubPosts.json";

export default function SeoHubBlog() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((item) => item.slug === slug);
  if (!post) return <NotFound />;
  return (
    <Layout>
      <article className="pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <header className="text-center mb-16">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">Hair Care Journal</span>
            <h1 className="text-5xl md:text-6xl font-serif text-primary leading-tight mb-8">{post.title}</h1>
            <p className="text-lg text-foreground/70 font-light leading-relaxed">{post.excerpt}</p>
          </header>
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-primary prose-p:text-foreground/75 prose-li:text-foreground/75 prose-strong:text-primary"
            dangerouslySetInnerHTML={{ __html: post.html }} />
          <p className="mt-10"><Link href="/booking" className="text-clay underline underline-offset-4">Book a consultation</Link></p>
        </div>
      </article>
    </Layout>
  );
}
