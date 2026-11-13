import { useEffect } from "react";
import { useLocation } from "wouter";
import { PAGE_META, SITE_URL } from "@/data/pageMetadata";

export function SEO() {
  const [pathname] = useLocation();
  const location = pathname.replace(/\/$/, "") || "/";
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