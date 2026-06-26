import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import aboutImg from "@/assets/images/about.png";
import textureImg from "@/assets/images/texture.png";

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img 
            src={textureImg} 
            alt="Moroccan texture" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center max-w-3xl">
          <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
            Our Story
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-8">
            Craft. Care. Sanctuary.
          </h1>
          <p className="text-lg text-primary-foreground/80 leading-relaxed">
            Hair Spa 77 is a high-end hair spa for people who treat their hair as something to be nurtured. We believe that true beauty stems from health, and our approach is rooted in organic, restorative care.
          </p>
        </div>
      </section>

      {/* Content Section 1 */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-5xl font-serif text-primary mb-8 leading-tight">
                An escape from the clinical salon.
              </h2>
              <div className="space-y-6 text-foreground/70 leading-relaxed font-light text-lg">
                <p>
                  Located in the heart of Toronto's historic Cabbagetown, Hair Spa 77 was designed to be a sensorial retreat. We drew inspiration from Moroccan spa culture—where warmth, intention, and natural ingredients take center stage.
                </p>
                <p>
                  We noticed that traditional salons often felt rushed, loud, and clinical. We wanted to create the exact opposite: a calm, grounded environment where you can truly exhale while we restore your hair to its healthiest state.
                </p>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <div className="aspect-[3/4] relative z-10 overflow-hidden shadow-2xl">
                <img 
                  src={aboutImg} 
                  alt="Serene treatment room" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Points */}
      <section className="py-24 bg-accent/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 border border-border bg-card">
              <span className="text-secondary font-serif text-5xl block mb-6 opacity-50">01</span>
              <h3 className="text-xl font-serif text-primary mb-4">Organic Ingredients</h3>
              <p className="text-foreground/70 font-light leading-relaxed">
                We strictly use premium, organically derived products. No harsh chemicals, no unnecessary additives. Just pure, potent ingredients that genuinely nourish your hair.
              </p>
            </div>
            <div className="p-8 border border-border bg-card">
              <span className="text-secondary font-serif text-5xl block mb-6 opacity-50">02</span>
              <h3 className="text-xl font-serif text-primary mb-4">Restorative Focus</h3>
              <p className="text-foreground/70 font-light leading-relaxed">
                Our treatments—like Nanoplastia and Hair Botox—are designed to rebuild the hair shaft, not just coat it. We focus on long-term health over quick, damaging fixes.
              </p>
            </div>
            <div className="p-8 border border-border bg-card">
              <span className="text-secondary font-serif text-5xl block mb-6 opacity-50">03</span>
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
