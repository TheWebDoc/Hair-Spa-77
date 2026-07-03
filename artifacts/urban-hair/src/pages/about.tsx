import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full bg-jade/20 blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-[30rem] h-[30rem] rounded-full bg-secondary/20 blur-3xl"></div>
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center max-w-3xl">
          <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
            Our Story
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-8">
            Craft. Care. <span className="italic text-clay">Authenticity</span>.
          </h1>
          <p className="text-lg text-primary-foreground/80 leading-relaxed">
            Hair Spa Salon Toronto is a high-end hair spa for people who treat their hair as something to be nurtured. We believe that true beauty stems from health, and our approach is rooted in restorative, results-driven care.
          </p>
        </div>
      </section>

      {/* Content Section 1 */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-5xl font-serif text-primary mb-8 leading-tight">
                An <span className="italic text-clay">escape</span> from the mainstream salons.
              </h2>
              <div className="space-y-6 text-foreground/70 leading-relaxed font-light text-lg">
                <p>
                  Located in the heart of Toronto's historic Cabbagetown, Hair Spa Salon Toronto was designed to be a calm, grounded place to be your authentic self. We drew inspiration from Moroccan spa culture—where warmth, intention, and craft take center stage.
                </p>
                <p>
                  We noticed that mainstream salons often felt rushed, loud, and impersonal. We wanted to create the exact opposite: a calm, grounded environment where you can truly exhale and be your authentic self while we restore your hair to its healthiest state.
                </p>
                <p>
                  Everyone is welcome in our chairs — all hair types and textures, all faiths, and our LGBTQ+ and transgender community. Hijab-friendly appointments are always available.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-24 rounded-full bg-[linear-gradient(90deg,#e40303,#ff8c00,#ffed00,#008026,#24408e,#732982)]"
                  ></span>
                  <span className="text-xs uppercase tracking-widest text-foreground/60">Everyone Welcome</span>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-[3/4] relative z-10 overflow-hidden shadow-2xl bg-jade flex items-center justify-center p-12">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_70%_20%,_var(--tw-gradient-stops))] from-secondary via-transparent to-transparent"></div>
                <blockquote className="relative z-10 text-center">
                  <p className="font-serif text-3xl md:text-4xl text-white leading-snug">"A calm, grounded place to truly be your authentic self."</p>
                  <footer className="mt-8 text-white/80 uppercase tracking-widest text-xs">Cabbagetown, Toronto</footer>
                </blockquote>
              </div>
              <div className="absolute -bottom-6 -right-6 w-1/2 aspect-square border border-secondary/40 z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Points */}
      <section className="py-24 bg-accent/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 border border-border bg-card">
              <span className="text-clay font-serif text-5xl block mb-6 opacity-60">01</span>
              <h3 className="text-xl font-serif text-primary mb-4">Premium Products</h3>
              <p className="text-foreground/70 font-light leading-relaxed">
                We use premium professional products, carefully chosen to deliver the results your hair needs without compromising its health.
              </p>
            </div>
            <div className="p-8 border border-border bg-card">
              <span className="text-clay font-serif text-5xl block mb-6 opacity-60">02</span>
              <h3 className="text-xl font-serif text-primary mb-4">Restorative Focus</h3>
              <p className="text-foreground/70 font-light leading-relaxed">
                Our treatments—like Nanoplastia and Hair Botox—are designed to rebuild the hair shaft, not just coat it. We focus on long-term health over quick, damaging fixes.
              </p>
            </div>
            <div className="p-8 border border-border bg-card">
              <span className="text-clay font-serif text-5xl block mb-6 opacity-60">03</span>
              <h3 className="text-xl font-serif text-primary mb-4">Sensorial Experience</h3>
              <p className="text-foreground/70 font-light leading-relaxed">
                From the moment you walk in, every detail is considered. The lighting, the aromas, the pacing—everything is calibrated to make you feel calm and cared for.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
