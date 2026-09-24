import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import heroImage from "@/assets/hero-moroccan-oil.png";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { useListServices, getListServicesQueryKey } from "@workspace/api-client-react";
import { GoogleReviewCard, GoogleReviewsBadge } from "@/components/GoogleReview";
import { REVIEWS } from "@/data/reviews";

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
          <div className="absolute bottom-24 right-1/3 hidden lg:block w-24 h-24 bg-clay/20"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
                Toronto's Restorative Hair Salon
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-[1.1] mb-8">
                Luxury Hair Spa Salon in Toronto
              </h1>
              <p className="text-lg text-foreground/80 mb-10 max-w-xl leading-relaxed">
                Welcome to Hair Spa 77, a luxury hair and scalp care salon in Toronto's Cabbagetown. Our personalized, unhurried approach is designed for guests seeking healthier hair, expert colour, restorative treatments, and thoughtful care for every texture.
              </p>
              <div className="inline-flex items-center gap-3 border border-clay/40 bg-clay/5 px-5 py-3 mb-8">
                <span className="font-serif text-3xl text-clay leading-none">15%</span>
                <span className="text-xs md:text-sm uppercase tracking-widest text-primary">
                  Off your first visit
                </span>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/booking">
                  <Button className="rounded-none bg-secondary hover:bg-secondary/90 text-white tracking-widest uppercase text-sm px-8 py-6 h-auto">
                    Book an Appointment
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white tracking-widest uppercase text-sm px-8 py-6 h-auto">
                    Explore Treatments
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap gap-2 mt-10">
                {["Hijab Friendly", "Organic & Vegan Colours", "Curly Specialist", "All Textures", "Everyone Welcome"].map((tag) => (
                  <span key={tag} className="text-[11px] uppercase tracking-widest border border-jade/30 text-jade px-3 py-1.5">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative hidden lg:block animate-in fade-in duration-1000">
              <div className="relative z-10 overflow-hidden shadow-2xl max-w-md ml-auto">
                <img
                  src={heroImage}
                  alt="Moroccan argan oil hair products beside long, healthy hair worn down"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 right-[26rem] w-28 h-28 bg-clay/20 z-0"></div>
              <div className="absolute -top-8 -right-6 w-44 h-44 border border-jade/40 z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Band */}
      <section className="bg-primary text-white py-14 md:py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-center md:text-left">
            <div className="flex items-center gap-4">
              <span className="font-serif text-6xl md:text-7xl leading-none text-white">5.0</span>
              <div className="flex flex-col items-start gap-2">
                <div className="flex gap-1 text-clay">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-current" strokeWidth={0} />
                  ))}
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-white/50">Google Rating</span>
              </div>
            </div>
            <div className="hidden md:block w-px h-16 bg-white/15" />
            <p className="text-lg md:text-2xl font-serif font-light tracking-wide text-white/85">
              Rated by <span className="text-clay font-medium not-italic">90+ happy clients</span> in Cabbagetown
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-[4/5] relative z-10 overflow-hidden shadow-2xl bg-primary flex items-center justify-center p-12">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-secondary via-transparent to-transparent"></div>
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_80%_90%,_var(--tw-gradient-stops))] from-jade via-transparent to-transparent"></div>
                <div className="relative z-10 text-center w-full">
                  <span className="text-secondary uppercase tracking-[0.2em] text-xs">Our Signature Rituals</span>
                  <div className="mt-7 space-y-3.5">
                    {[
                      "Nanoplastia",
                      "Hair Botox",
                      "Keratin Treatment",
                      "Japanese Hair Straightening",
                      "Protein & Collagen Treatment",
                      "Deep Scalp & Hair Conditioning",
                    ].map((name) => (
                      <p key={name} className="font-serif text-xl md:text-2xl text-white leading-tight">
                        {name}
                      </p>
                    ))}
                  </div>
                  <div className="mt-7 mx-auto w-12 h-px bg-secondary/60" />
                  <p className="mt-5 text-white/70 text-sm font-light tracking-wide">Restorative treatments, made with care</p>
                </div>
              </div>
              <div className="absolute -bottom-8 -left-8 w-2/3 aspect-square bg-jade z-0"></div>
              <div className="absolute -top-8 -right-8 w-1/2 aspect-square border border-secondary/30 z-20"></div>
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-4 block">
                Our Philosophy
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8 leading-tight">
                Tailored to You. Always <span className="italic text-clay">Restorative</span>.
              </h2>
              <div className="space-y-6 text-foreground/70 leading-relaxed text-lg font-light">
                <p>
                  Hair Spa Salon Toronto was born from a simple belief: hair care should be an act of self-care. We've moved away from the rushed, mainstream salon experience to create a salon that's personal, unhurried, and welcoming to everyone.
                </p>
                <p>
                  Our signature treatments—Nanoplastia, Hair Botox, and Keratin—are performed using premium professional products that restore your hair from the inside out, leaving it visibly healthier, stronger, and effortlessly beautiful.
                </p>
              </div>
              <div className="mt-10">
                <Link href="/about" className="inline-flex items-center text-clay hover:text-clay/80 font-medium uppercase tracking-widest text-sm transition-colors group">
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
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">What to <span className="italic text-clay">Expect</span></h2>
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
                title: "A Tailored Consultation",
                body: "Your stylist hand-selects the right products and a treatment plan made for your hair — never rushed, never one-size-fits-all.",
              },
              {
                step: "03",
                title: "Lasting Results",
                body: "Leave with visibly healthier, glossier hair and simple aftercare guidance to keep that just-left-the-spa feeling at home.",
              },
            ].map((item) => (
              <div key={item.step} className="relative bg-card border border-border p-10 overflow-hidden">
                <div className="absolute -top-6 -right-2 font-serif text-8xl text-clay/15 select-none">{item.step}</div>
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

      {/* Explore */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-4 block">
              Plan Your Visit
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
              Explore Hair Care at Hair Spa 77
            </h2>
            <p className="text-foreground/70 font-light leading-relaxed">
              Learn about our restorative approach, compare salon services, find answers to common questions, or reserve dedicated time with a Toronto stylist.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { href: "/services", title: "Hair Spa Treatments", text: "Explore Hair Botox, Nanoplastia, keratin, colour, cuts, styling, and scalp care." },
              { href: "/about", title: "Our Salon Story", text: "Discover the care, values, and restorative philosophy behind Hair Spa 77." },
              { href: "/faq", title: "Salon FAQs", text: "Find clear answers about consultations, treatments, appointments, and deposits." },
              { href: "/booking", title: "Book Your Appointment", text: "View live availability and reserve your personalized salon appointment." },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group border border-border bg-card p-7 hover:border-secondary transition-colors"
              >
                <h3 className="text-xl font-serif text-primary group-hover:text-secondary transition-colors mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground/65 font-light leading-relaxed">{item.text}</p>
                <span className="inline-block mt-5 text-xs uppercase tracking-widest text-clay">
                  Explore <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/booking">
              <Button className="rounded-none bg-secondary hover:bg-secondary/90 text-white tracking-widest uppercase text-sm px-10 py-6 h-auto">
                Book Your Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-4 block">
              Kind Words
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6"><span className="italic text-clay">Loved</span> by Our Guests</h2>
            <p className="text-foreground/70 font-light mb-8">
              A few notes from the people who trust us with their hair.
            </p>
            <GoogleReviewsBadge rating={5} count={90} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {REVIEWS.map((review) => (
              <GoogleReviewCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* Local details */}
      <section className="py-20 bg-accent/30">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-4 block">
                Cabbagetown, Toronto
              </span>
              <h2 className="text-4xl font-serif text-primary mb-6">Your Local Toronto Hair Spa</h2>
              <p className="text-foreground/70 font-light leading-relaxed mb-6">
                Visit Hair Spa 77 at 200A Carlton Street in Toronto's Cabbagetown neighbourhood. Our salon welcomes clients looking for restorative hair and scalp care, personalized colour, precision cuts, and a calm alternative to rushed mainstream salons.
              </p>
              <address className="not-italic text-foreground/80 leading-relaxed">
                200A Carlton St, Toronto, ON M5A 2L1<br />
                <a href="tel:+16479955467" className="text-clay hover:text-clay/80">(647) 995-5467</a>
              </address>
            </div>
            <div className="border border-border bg-card p-8 md:p-10">
              <h3 className="text-2xl font-serif text-primary mb-6">Salon Hours</h3>
              <dl className="space-y-3 text-sm text-foreground/70">
                <div className="flex justify-between gap-6"><dt>Monday</dt><dd>Closed</dd></div>
                <div className="flex justify-between gap-6"><dt>Tuesday</dt><dd>10 AM – 6 PM</dd></div>
                <div className="flex justify-between gap-6"><dt>Wednesday</dt><dd>By Appointment</dd></div>
                <div className="flex justify-between gap-6"><dt>Thursday – Saturday</dt><dd>10 AM – 6 PM</dd></div>
                <div className="flex justify-between gap-6"><dt>Sunday</dt><dd>11 AM – 3 PM</dd></div>
              </dl>
              <Link href="/booking" className="inline-block mt-8 text-clay uppercase tracking-widest text-sm font-medium">
                Book Your Appointment <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-8 text-white">Ready for a <span className="italic text-clay">transformation</span>?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-10 text-lg">
            Experience the ultimate in hair care and relaxation. Appointments are highly recommended to ensure we can provide the dedicated attention your hair deserves.
          </p>
          <Link href="/booking">
            <Button className="rounded-none bg-secondary hover:bg-secondary/90 text-white tracking-widest uppercase text-sm px-10 py-6 h-auto transition-all duration-300">
              Book Your Appointment
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
