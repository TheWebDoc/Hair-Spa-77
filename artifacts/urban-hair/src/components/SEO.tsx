import { useEffect } from "react";

const SITE_URL = "https://hairspa77.com";

const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Luxury Hair Spa Salon in Toronto, ON | Hair Spa 77",
    description: "Luxury hair spa salon in Toronto's Cabbagetown for restorative treatments, cuts, colour, styling, and personalized hair care.",
  },
  "/about": {
    title: "About Hair Spa 77 | Luxury Hair Salon Toronto",
    description: "Discover the story and restorative hair-care philosophy behind Hair Spa Salon Toronto in Cabbagetown.",
  },
  "/services": {
    title: "Hair Spa Services in Toronto | Hair Spa 77",
    description: "Explore restorative hair treatments, haircuts, colour, styling, extensions, and consultations at our Toronto hair salon.",
  },
  "/booking": {
    title: "Book a Hair Appointment in Toronto | Hair Spa Salon",
    description: "Book your next hair treatment, haircut, colour, or consultation at Hair Spa Salon Toronto in Cabbagetown.",
  },
  "/contact": {
    title: "Contact Hair Spa Salon Toronto | Cabbagetown",
    description: "Find Hair Spa Salon Toronto at 200A Carlton Street in Cabbagetown, view hours, and get in touch with our salon team.",
  },
  "/faq": {
    title: "Toronto Hair Salon FAQs | Hair Spa Salon",
    description: "Answers to common questions about hair treatments, booking, deposits, consultations, and visiting Hair Spa Salon Toronto.",
  },
  "/blog": {
    title: "Hair Care Blog | Hair Spa Salon Toronto",
    description: "Helpful hair-care advice from Hair Spa Salon Toronto, including guidance on Botox hair treatments, frizz, shine, and manageability.",
  },
  "/blog/botox-hair-treatment-toronto": {
    title: "Why Get a Botox Hair Treatment in Toronto? | Hair Spa Salon",
    description: "Learn what hair Botox is, who may benefit, and how it compares with keratin treatments at Hair Spa Salon Toronto.",
  },
  "/blog/hair-colour-treatment-toronto": {
    title: "Hair Colour Treatment Toronto: A Complete Guide | Hair Spa 77",
    description: "A practical guide to choosing, preparing for, and maintaining a personalized hair colour treatment in Toronto.",
  },
};

export function SEO() {
  const [location] = window.location.pathname ? [window.location.pathname.replace(/\/$/, "") || "/"] : ["/"];
  const meta = PAGE_META[location] ?? {
    title: "Hair Spa Salon Toronto",
    description: "Hair Spa Salon Toronto in Cabbagetown offers restorative treatments, cuts, colour, and styling.",
  };
  const canonical = `${SITE_URL}${location === "/" ? "/" : location}`;

  useEffect(() => {
    document.title = meta.title;

    const setMeta = (selector: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[property="og:url"]', canonical);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [canonical, meta.description, meta.title]);

  return null;
}