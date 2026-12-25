import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Layout } from "@/components/layout/Layout";
import { useCreateContactMessage } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  notes: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

// Set by the Netlify build, which has no API server.
const useNetlifyForms = import.meta.env.VITE_NETLIFY_FORMS === "true";

async function sendToNetlify(data: ContactFormValues) {
  const response = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ "form-name": "contact", ...data, notes: data.notes ?? "" }).toString(),
  });
  if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
}

export default function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);
  const { mutate: submitMessage, isPending: isSavingMessage } = useCreateContactMessage();
  const [isSending, setIsSending] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const isPending = isSavingMessage || isSending;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      notes: ""
    }
  });

  const onSuccess = () => {
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };
  const onError = () => setHasFailed(true);

  const onSubmit = (data: ContactFormValues) => {
    setHasFailed(false);
    if (useNetlifyForms) {
      setIsSending(true);
      sendToNetlify(data).then(onSuccess, onError).finally(() => setIsSending(false));
      return;
    }
    submitMessage({ data: { ...data, notes: data.notes || undefined } }, { onSuccess, onError });
  };

  return (
    <Layout>
      <section className="pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
              Get in Touch
            </span>
            <h1 className="text-5xl font-serif text-primary mb-6">Contact Hair Spa Salon Toronto</h1>
            <p className="text-foreground/70 font-light max-w-2xl mx-auto">
              We look forward to welcoming you to Hair Spa Salon Toronto. Whether you have questions about our services or need assistance booking, our team is here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            
            {/* Contact Details */}
            <div className="bg-accent/20 p-10 md:p-14 border border-border">
              <h2 className="text-2xl font-serif text-primary mb-8">Salon Information</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-medium tracking-widest uppercase text-secondary mb-2">Location</h3>
                  <p className="text-foreground/80 font-light leading-relaxed">
                    200A Carlton St<br />
                    Toronto ON, M5A 2L1<br />
                    (Cabbagetown)
                  </p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium tracking-widest uppercase text-secondary mb-2">Contact</h3>
                  <div className="text-foreground/80 font-light space-y-1">
                    <p>
                      <a href="tel:+16479955467" className="hover:text-secondary transition-colors">(647) 995-5467</a>
                    </p>
                    <p className="pt-2">
                      <a href="mailto:hairspa77@gmail.com" className="hover:text-secondary transition-colors underline underline-offset-4">hairspa77@gmail.com</a>
                    </p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium tracking-widest uppercase text-secondary mb-2">Hours</h3>
                  <ul className="text-foreground/80 font-light space-y-1 w-full max-w-[250px]">
                    <li className="flex justify-between"><span>Mon</span> <span>Closed</span></li>
                    <li className="flex justify-between"><span>Tue</span> <span>10 AM – 6 PM</span></li>
                    <li className="flex justify-between"><span>Wed</span> <span>By Appt Only</span></li>
                    <li className="flex justify-between"><span>Thu - Sat</span> <span>10 AM – 6 PM</span></li>
                    <li className="flex justify-between"><span>Sun</span> <span>11 AM – 3 PM</span></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-serif text-primary mb-8">Send a Message</h2>
              
              {isSuccess ? (
                <div className="bg-secondary/10 border border-secondary/20 p-8 text-center animate-in fade-in slide-in-from-bottom-4">
                  <h3 className="text-xl font-serif text-secondary mb-2">Message Sent</h3>
                  <p className="text-foreground/70 font-light">
                    Thank you for reaching out. We will get back to you within 24-48 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">First Name *</label>
                      <input 
                        {...register("firstName")} 
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light placeholder:text-muted-foreground"
                        placeholder="Jane"
                      />
                      {errors.firstName && <span className="text-xs text-destructive">{errors.firstName.message}</span>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Last Name *</label>
                      <input 
                        {...register("lastName")} 
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light placeholder:text-muted-foreground"
                        placeholder="Doe"
                      />
                      {errors.lastName && <span className="text-xs text-destructive">{errors.lastName.message}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Email Address *</label>
                      <input 
                        type="email"
                        {...register("email")} 
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light placeholder:text-muted-foreground"
                        placeholder="jane@example.com"
                      />
                      {errors.email && <span className="text-xs text-destructive">{errors.email.message}</span>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Phone Number *</label>
                      <input 
                        type="tel"
                        {...register("phone")} 
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light placeholder:text-muted-foreground"
                        placeholder="647-555-0198"
                      />
                      {errors.phone && <span className="text-xs text-destructive">{errors.phone.message}</span>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Other Notes</label>
                    <textarea 
                      {...register("notes")} 
                      className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light placeholder:text-muted-foreground resize-none h-32"
                      placeholder="How can we help you today?"
                    ></textarea>
                    {errors.notes && <span className="text-xs text-destructive">{errors.notes.message}</span>}
                  </div>

                  {hasFailed && (
                    <p role="alert" className="text-sm text-destructive">
                      Your message could not be sent. Please try again, or call or text (647) 995-5467.
                    </p>
                  )}

                  <Button 
                    type="submit" 
                    disabled={isPending}
                    className="rounded-none bg-secondary hover:bg-secondary/90 text-white uppercase tracking-widest text-sm px-10 py-6 h-auto disabled:opacity-50"
                  >
                    {isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>

          </div>

          {/* Map */}
          <div className="mt-16 md:mt-24">
            <div className="border border-border overflow-hidden shadow-sm">
              <iframe
                title="Map to Hair Spa Salon Toronto at 200A Carlton St, Toronto"
                src="https://www.google.com/maps?q=200A%20Carlton%20St%2C%20Toronto%2C%20ON%20M5A%202L1&output=embed"
                width="100%"
                height="420"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
