import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "What is Nanoplastia?",
    answer: "Nanoplastia is an innovative hair treatment that restores and straightens hair simultaneously. Unlike traditional keratin treatments that coat the hair, Nanoplastia works at a cellular level (using nanotechnology) to heal the hair from the inside out, providing deep hydration, incredible shine, and long-lasting smoothness without harsh chemicals like formaldehyde."
  },
  {
    question: "How long do your treatments last?",
    answer: "The longevity depends on your hair type, the specific treatment, and your home care routine. Generally, Hair Botox lasts 2-3 months, while Nanoplastia and premium Keratin treatments can last 4-6 months with proper sulfate-free aftercare."
  },
  {
    question: "Are your treatments safe for colored or bleached hair?",
    answer: "Yes! In fact, treatments like Hair Botox are highly recommended for chemically treated hair as they restore lost moisture and repair structural damage. We customize the formula and heat levels to ensure the utmost safety for your specific hair history."
  },
  {
    question: "How do I know which treatment is right for me?",
    answer: "If you're unsure, you can select any treatment when booking and leave a note, or simply contact us. We always perform a thorough consultation before beginning any service to assess your hair's elasticity, porosity, and history, ensuring we choose the perfect treatment for your goals."
  },
  {
    question: "Do you only do treatments, or do you cut and color as well?",
    answer: "While we specialize in restorative treatments, we offer a full suite of services including haircuts and styling, blow dries and updos, full hair coloring, balayage and highlights, and hair extensions. A healthy foundation makes any cut or color look infinitely better."
  },
  {
    question: "How does booking work?",
    answer: "Simply choose your service on our booking page and send us a request with your preferred day and time. We'll personally reach out within 24 hours to confirm the exact appointment time that works best for both of us. No payment is required to request an appointment, you only pay in-salon after your service."
  },
  {
    question: "What is your cancellation policy?",
    answer: "We kindly request 48 hours' notice for cancellations or rescheduling. Because our specialty treatments require dedicating several hours of our stylists' time exclusively to you, late cancellations affect our ability to accommodate other clients."
  },
  {
    question: "Do you require a deposit?",
    answer: "Most appointments do not require a deposit. For longer specialty services such as Nanoplastia, full highlights, or extensions, we may request a small deposit to secure your spot, which is applied directly to your final bill. We'll always let you know when we confirm your booking."
  }
];

export default function FAQ() {
  return (
    <Layout>
      <section className="pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <div className="text-center mb-16">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
              Knowledge
            </span>
            <h1 className="text-5xl font-serif text-primary mb-6">Frequently <span className="italic text-clay">Asked</span> Questions</h1>
            <p className="text-foreground/70 font-light text-lg">
              Everything you need to know about our treatments, booking, and philosophy.
            </p>
          </div>

          <div className="bg-card border border-border p-8 md:p-12">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                  <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-secondary hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground/70 font-light leading-relaxed text-base pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="mt-16 text-center">
            <p className="text-foreground/70 font-light mb-6">
              Still have questions? We're happy to help.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/contact">
                <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white uppercase tracking-widest text-xs px-8 py-5 h-auto">
                  Contact Us
                </Button>
              </Link>
              <Link href="/booking">
                <Button className="rounded-none bg-secondary hover:bg-secondary/90 text-white uppercase tracking-widest text-xs px-8 py-5 h-auto">
                  Book Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
