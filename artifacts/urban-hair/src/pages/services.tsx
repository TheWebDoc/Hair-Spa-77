import { useEffect, useMemo, useRef, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { useListServices, useListServiceCategories, getListServicesQueryKey, getListServiceCategoriesQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function Services() {
  const { data: categories, isLoading: loadingCategories } = useListServiceCategories({ 
    query: { queryKey: getListServiceCategoriesQueryKey() } 
  });
  const { data: services, isLoading: loadingServices } = useListServices({ 
    query: { queryKey: getListServicesQueryKey() } 
  });

  const isLoading = loadingCategories || loadingServices;

  const groupedServices = useMemo(
    () =>
      categories?.map(cat => ({
        ...cat,
        slug: slugify(cat.category),
        items: services?.filter(s => s.category === cat.category) || []
      })).filter(cat => cat.items.length > 0) || [],
    [categories, services]
  );

  const [activeSlug, setActiveSlug] = useState<string>("");
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!activeSlug && groupedServices.length > 0) {
      setActiveSlug(groupedServices[0].slug);
    }
  }, [groupedServices, activeSlug]);

  useEffect(() => {
    if (groupedServices.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target instanceof HTMLElement) {
          setActiveSlug(visible[0].target.id);
        }
      },
      { rootMargin: "-180px 0px -65% 0px", threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [groupedServices]);

  return (
    <Layout>
      <section className="pt-32 pb-20 bg-background text-center">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
            The Menu
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-primary leading-tight mb-8">
            <span className="italic text-clay">Restorative</span> Treatments
          </h1>
          <p className="text-lg text-foreground/70 font-light leading-relaxed">
            Our specialized services are tailored to restore, strengthen, and beautify. We prioritize the structural integrity of your hair above all else.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {["Hijab Friendly", "Organic & Vegan Colours", "Curly Specialist", "All Textures", "Everyone Welcome"].map((tag) => (
              <span key={tag} className="text-[11px] uppercase tracking-widest border border-jade/30 text-jade px-3 py-1.5">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky category navigation */}
      {!isLoading && groupedServices.length > 0 && (
        <nav className="sticky top-[68px] z-30 bg-background/95 backdrop-blur-md border-y border-border">
          <div className="container mx-auto px-6 md:px-12">
            <ul className="flex gap-2 md:gap-3 overflow-x-auto py-4 no-scrollbar">
              {groupedServices.map((group) => (
                <li key={group.slug} className="shrink-0">
                  <a
                    href={`#${group.slug}`}
                    className={`inline-block whitespace-nowrap px-4 py-2 text-xs uppercase tracking-widest border transition-colors duration-300 ${
                      activeSlug === group.slug
                        ? "bg-secondary text-white border-secondary"
                        : "bg-transparent text-foreground/70 border-border hover:border-secondary hover:text-secondary"
                    }`}
                  >
                    {group.category}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      <section className="pt-16 pb-32 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          {isLoading ? (
            <div className="space-y-12 animate-pulse">
              {[1, 2, 3].map(i => (
                <div key={i} className="space-y-6">
                  <div className="h-10 bg-muted w-1/3"></div>
                  <div className="h-32 bg-muted w-full"></div>
                  <div className="h-32 bg-muted w-full"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-24">
              {groupedServices.map((group) => (
                <div
                  key={group.category}
                  id={group.slug}
                  ref={(el) => { sectionRefs.current[group.slug] = el; }}
                  className="scroll-mt-40"
                >
                  <div className="border-b border-jade/30 pb-4 mb-10 flex items-end justify-between">
                    <h2 className="text-3xl font-serif text-primary">{group.category}</h2>
                    <span className="text-sm font-medium tracking-widest text-secondary uppercase">
                      {group.count} {group.count === 1 ? 'Service' : 'Services'}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-8">
                    {group.items.map((service) => (
                      <div 
                        key={service.id} 
                        className={`p-8 bg-card border transition-all duration-300 ${
                          service.featured ? 'border-secondary shadow-md' : 'border-border hover:border-primary/30 hover:shadow-sm'
                        }`}
                      >
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                          <div className="flex-1">
                            <div className="flex items-center gap-4 mb-3">
                              <h3 className="text-2xl font-serif text-foreground">{service.name}</h3>
                              {service.featured && (
                                <span className="text-[10px] uppercase tracking-widest bg-clay/10 text-clay px-3 py-1 font-medium">
                                  Signature
                                </span>
                              )}
                            </div>
                            <p className="text-foreground/70 font-light leading-relaxed max-w-2xl">
                              {service.description}
                            </p>
                          </div>
                          
                          <div className="flex flex-col items-start md:items-end min-w-[120px] pt-2 md:pt-0">
                            {service.priceFrom && (
                              <span className="text-lg font-medium text-secondary mb-1">
                                {service.priceFrom === "Free" ? "Free" : `From ${service.priceFrom}`}
                              </span>
                            )}
                            {service.duration && (
                              <span className="text-sm text-foreground/50">
                                {service.duration}
                              </span>
                            )}
                            <Link href={`/booking?service=${encodeURIComponent(service.name)}`} className="mt-4 w-full md:w-auto">
                              <Button className="w-full rounded-none bg-secondary text-white hover:bg-secondary/90 uppercase tracking-widest text-xs h-auto py-2">
                                Book
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-24 p-12 bg-primary text-primary-foreground text-center">
            <h3 className="text-2xl font-serif mb-4 text-white">Not sure what your hair needs?</h3>
            <p className="text-primary-foreground/80 mb-8 font-light max-w-xl mx-auto">
              Book a consultation or reach out to us directly. We'll assess your hair's health and recommend the perfect treatment plan.
            </p>
            <Link href="/contact">
              <Button className="rounded-none bg-secondary hover:bg-secondary/90 text-white uppercase tracking-widest text-sm px-8 py-6 h-auto transition-colors">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
