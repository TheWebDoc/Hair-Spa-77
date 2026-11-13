export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  published: string;
  readTime: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "keratin-hair-treatment-toronto",
    title: "Keratin Hair Treatment Toronto: Benefits & Aftercare",
    excerpt:
      "Explore keratin treatment benefits, suitability for different hair types, the salon process, and aftercare for smoother, more manageable hair.",
    category: "Hair Treatments",
    published: "November 2026",
    readTime: "7 min read",
  },
  {
    slug: "botox-hair-treatment-toronto",
    title: "Why Get a Botox Hair Treatment in Toronto?",
    excerpt:
      "Learn what hair Botox is, who may benefit, and how it compares with a keratin treatment for smoother, shinier, more manageable hair.",
    category: "Hair Treatments",
    published: "August 2026",
    readTime: "6 min read",
  },
  {
    slug: "hair-colour-treatment-toronto",
    title: "Hair Colour Treatment Toronto: A Complete Guide",
    excerpt:
      "How to choose a colour direction, prepare for your appointment, and maintain beautiful colour while respecting your hair’s condition.",
    category: "Hair Colour",
    published: "September 2026",
    readTime: "7 min read",
  },
];