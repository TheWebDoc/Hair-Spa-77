import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useListServices, getListServicesQueryKey } from "@workspace/api-client-react";

export default function Home() {
  const { data: services } = useListServices({
    query: { queryKey: getListServicesQueryKey() }
  });

  const featuredServices = services?.filter(s => s.featured) || [];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90dvh] flex items-center pt-20 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-24 -right-24 w-[40rem] h-[40rem] rounded-full bg-jade/10 blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-[34rem] h-[34rem] rounded-full bg-secondary/10 blur-3xl"></div>
          <div className="absolute top-1/4 right-12 hidden lg:block w-48 h-48 border border-jade/30 rotate-12"></div>
          <div className="absolute bottom-24 right-1/3 hidden lg:block w-24 h-24 bg-secondary/15"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
              Toronto's Luxury Hair Retreat
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-[1.1] mb-8">
              Treat your hair as something to be nurtured.
            </h1>
            <p className="text-lg text-foreground/80 mb-10 max-w-xl leading-relaxed">
              A calm, sensorial retreat where craft and care come first. We specialize in healthy, organic, and restorative hair treatments in the heart of Cabbagetown.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/booking">
                <Button className="rounded-none bg-secondary hover:bg-primary text-white tracking-widest uppercase text-sm px-8 py-6 h-auto">
                  Book an Appointment
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white tracking-widest uppercase text-sm px-8 py-6 h-auto">
                  Explore Treatments
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-[4/5] relative z-10 overflow-hidden shadow-2xl bg-primary flex items-center justify-center p-12">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-secondary via-transparent to-transparent"></div>
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_80%_90%,_var(--tw-gradient-stops))] from-jade via-transparent to-transparent"></div>
                <blockquote className="relative z-10 text-center">
                  <p className="font-serif text-3xl md:text-4xl text-white leading-snug">"Hair care should be an act of self-care."</p>
                  <footer className="mt-8 text-secondary uppercase tracking-widest text-xs">Hair Spa 77</footer>
                </blockquote>
              </div>
              <div className="absolute -bottom-8 -left-8 w-2/3 aspect-square bg-jade z-0"></div>
              <div className="absolute -top-8 -right-8 w-1/2 aspect-square border border-secondary/30 z-20"></div>
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-4 block">
                Our Philosophy
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8 leading-tight">
                Never Clinical. Always Restorative.
              </h2>
              <div className="space-y-6 text-foreground/70 leading-relaxed text-lg font-light">
                <p>
                  Hair Spa 77 was born from a simple belief: hair care should be an act of self-care. We've moved away from the clinical, rushed salon experience to create a Moroccan-inspired sanctuary.
                </p>
                <p>
                  Our signature treatments—Nanoplastia, Hair Botox, and Keratin—are performed using premium organic ingredients that restore your hair from the inside out, leaving it visibly healthier, stronger, and effortlessly beautiful.
                </p>
              </div>
              <div className="mt-10">
                <Link href="/about" className="inline-flex items-center text-secondary hover:text-primary font-medium uppercase tracking-widest text-sm transition-colors group">
                  Read Our Story 
                  <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-4 block">
              Your Visit
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">What to Expect</h2>
            <p className="text-foreground/70 font-light">
              From the moment you arrive, every detail is designed to help you slow down, breathe, and feel cared for.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "A Warm Welcome",
                body: "Settle in with a warm drink while we talk through your hair, your history, and how you'd like to feel walking out the door.",
              },
              {
                step: "02",
                title: "A Tailored Ritual",
                body: "Your stylist hand-selects organic products and a treatment plan made for your hair — never rushed, never one-size-fits-all.",
              },
              {
                step: "03",
                title: "Lasting Results",
                body: "Leave with visibly healthier, glossier hair and simple aftercare guidance to keep that just-left-the-spa feeling at home.",
              },
            ].map((item) => (
              <div key={item.step} className="relative bg-card border border-border p-10 overflow-hidden">
                <div className="absolute -top-6 -right-2 font-serif text-8xl text-jade/10 select-none">{item.step}</div>
                <div className="relative z-10">
                  <span className="text-xs uppercase tracking-widest text-secondary font-medium">Step {item.step}</span>
                  <h3 className="text-2xl font-serif text-primary mt-3 mb-4">{item.title}</h3>
                  <p className="text-foreground/70 font-light leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Treatments */}
      <section className="py-24 md:py-32 bg-accent/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-4 block">
              The Experience
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">Signature Treatments</h2>
            <p className="text-foreground/70">
              Transformative treatments designed to restore health, shine, and manageability to your hair.
            </p>
          </div>

          {featuredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredServices.map((service, i) => (
                <div key={service.id} className="bg-card p-10 shadow-sm hover:shadow-xl transition-shadow duration-500 border border-border group animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${i * 100}ms`}}>
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-8 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                    <span className="font-serif text-xl">{i + 1}</span>
                  </div>
                  <h3 className="text-2xl font-serif text-primary mb-4">{service.name}</h3>
                  <p className="text-foreground/70 mb-6 line-clamp-3 font-light leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
                    <span className="text-sm font-medium text-foreground">
                      {service.priceFrom ? `From ${service.priceFrom}` : "Price varies"}
                    </span>
                    <span className="text-sm text-foreground/50">
                      {service.duration || "Duration varies"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="text-center text-muted-foreground">Loading treatments...</div>
          )}

          <div className="text-center mt-16">
            <Link href="/services">
              <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white tracking-widest uppercase text-sm px-8 py-6 h-auto">
                View Full Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-4 block">
              Kind Words
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">Loved by Our Guests</h2>
            <p className="text-foreground/70 font-light">
              A few notes from the people who trust us with their hair.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "I came in with damaged, over-processed hair and left feeling brand new. The Nanoplastia treatment completely transformed it — soft, shiny, and so easy to manage.",
                name: "Sarah M.",
                detail: "Nanoplastia",
              },
              {
                quote:
                  "The most relaxing salon experience I've had in Toronto. They actually listen, and they never rush you. My Hair Botox results lasted for months.",
                name: "Priya K.",
                detail: "Hair Botox",
              },
              {
                quote:
                  "Warm, welcoming, and genuinely skilled. You can tell they care about the health of your hair first. I won't go anywhere else now.",
                name: "Daniela R.",
                detail: "Keratin Treatment",
              },
            ].map((t) => (
              <figure key={t.name} className="bg-card border border-border p-10 flex flex-col">
                <div className="text-secondary mb-6" aria-hidden="true">
                  {"★★★★★"}
                </div>
                <blockquote className="text-foreground/80 font-light leading-relaxed italic flex-1">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-8 pt-6 border-t border-border">
                  <span className="block font-medium text-foreground">{t.name}</span>
                  <span className="text-xs uppercase tracking-widest text-secondary">{t.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-8 text-white">Ready for a transformation?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-10 text-lg">
            Experience the ultimate in hair care and relaxation. Appointments are highly recommended to ensure we can provide the dedicated attention your hair deserves.
          </p>
          <Link href="/booking">
            <Button className="rounded-none bg-white hover:bg-secondary text-primary hover:text-white tracking-widest uppercase text-sm px-10 py-6 h-auto transition-all duration-300">
              Book Your Retreat
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
