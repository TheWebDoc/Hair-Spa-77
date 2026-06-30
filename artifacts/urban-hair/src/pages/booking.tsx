import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Layout } from "@/components/layout/Layout";
import {
  useCreateBooking,
  useListServices,
  useListServiceCategories,
  getListServicesQueryKey,
  getListServiceCategoriesQueryKey,
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Link, useSearch } from "wouter";

function parseLocalDate(value: string): Date | null {
  const parts = value.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  const [y, m, d] = parts;
  return new Date(y, m - 1, d);
}

const bookingSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  service: z.string().min(1, "Please select a service"),
  preferredDate: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        const date = parseLocalDate(val);
        if (!date) return true;
        return date.getDay() !== 1;
      },
      { message: "We're closed on Mondays — please choose another day." },
    ),
  preferredTime: z.string().optional(),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function Booking() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitted, setSubmitted] = useState<{
    service: string;
    serviceCategory: string;
    preferredDate?: string;
    preferredTime?: string;
  } | null>(null);

  const search = useSearch();
  const searchParams = new URLSearchParams(search);
  const serviceParam = searchParams.get("service");

  const { data: services } = useListServices({
    query: { queryKey: getListServicesQueryKey() },
  });
  const { data: categories } = useListServiceCategories({
    query: { queryKey: getListServiceCategoriesQueryKey() },
  });

  const groupedServices = useMemo(() => {
    if (!categories || !services) return [];
    return categories
      .map((cat) => ({
        category: cat.category,
        items: services.filter((s) => s.category === cat.category),
      }))
      .filter((g) => g.items.length > 0);
  }, [categories, services]);

  const { mutate: submitBooking, isPending } = useCreateBooking();

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    watch,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      preferredDate: "",
      preferredTime: "",
      notes: "",
    },
  });

  const selectedServiceName = watch("service");
  const selectedService = useMemo(
    () => services?.find((s) => s.name === selectedServiceName),
    [services, selectedServiceName],
  );

  useEffect(() => {
    if (serviceParam && services?.some((s) => s.name === serviceParam)) {
      setValue("service", serviceParam);
    }
  }, [serviceParam, services, setValue]);

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const onSubmit = (data: BookingFormValues) => {
    const match = services?.find((s) => s.name === data.service);
    if (!match) {
      setError("service", { message: "Please select a service from the list." });
      return;
    }
    const serviceCategory = match.category;
    submitBooking(
      {
        data: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          serviceCategory,
          service: data.service,
          preferredDate: data.preferredDate || undefined,
          preferredTime: data.preferredTime || undefined,
          notes: data.notes || undefined,
        },
      },
      {
        onSuccess: () => {
          setSubmitted({
            service: data.service,
            serviceCategory,
            preferredDate: data.preferredDate || undefined,
            preferredTime: data.preferredTime || undefined,
          });
          setIsSuccess(true);
          window.scrollTo(0, 0);
        },
      },
    );
  };

  const prettyDate = (val?: string) => {
    if (!val) return null;
    const d = parseLocalDate(val);
    if (!d) return val;
    return d.toLocaleDateString("en-CA", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Layout>
      <section className="pt-32 pb-24 bg-background min-h-[80vh]">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          {isSuccess ? (
            <div className="bg-card border border-border p-10 md:p-12 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-8">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h1 className="text-4xl font-serif text-primary mb-4">Request Received</h1>
              <p className="text-lg text-foreground/70 font-light mb-8 max-w-lg mx-auto">
                Thank you for choosing Hair Spa Salon Toronto. We'll personally reach out within 24 hours to confirm your appointment time.
              </p>

              {submitted && (
                <div className="bg-accent/30 border border-border text-left max-w-md mx-auto p-6 mb-8 space-y-2">
                  <div className="flex justify-between gap-4">
                    <span className="text-xs uppercase tracking-widest text-foreground/50">Service</span>
                    <span className="font-medium text-foreground text-right">{submitted.service}</span>
                  </div>
                  {submitted.preferredDate && (
                    <div className="flex justify-between gap-4">
                      <span className="text-xs uppercase tracking-widest text-foreground/50">Preferred Date</span>
                      <span className="font-light text-foreground text-right">{prettyDate(submitted.preferredDate)}</span>
                    </div>
                  )}
                  {submitted.preferredTime && (
                    <div className="flex justify-between gap-4">
                      <span className="text-xs uppercase tracking-widest text-foreground/50">Preferred Time</span>
                      <span className="font-light text-foreground text-right">{submitted.preferredTime}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="text-left max-w-md mx-auto mb-10">
                <h3 className="text-sm font-medium tracking-widest uppercase text-secondary mb-4 text-center">What Happens Next</h3>
                <ol className="space-y-3 text-foreground/70 font-light text-sm">
                  <li className="flex gap-3"><span className="text-secondary font-medium">1.</span> We review your request and check availability.</li>
                  <li className="flex gap-3"><span className="text-secondary font-medium">2.</span> We text or email you within 24 hours to confirm the exact time.</li>
                  <li className="flex gap-3"><span className="text-secondary font-medium">3.</span> You relax — payment happens in-salon after your service.</li>
                </ol>
              </div>

              <Link href="/">
                <Button className="rounded-none bg-clay hover:bg-clay/90 text-white uppercase tracking-widest text-sm px-8 py-6 h-auto">
                  Return to Home
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-12">
                <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
                  Reserve Your Time
                </span>
                <h1 className="text-5xl font-serif text-primary mb-6">Book an <span className="italic text-clay">Appointment</span></h1>
                <p className="text-foreground/70 font-light max-w-xl mx-auto">
                  Choose your service and preferred time, and we'll confirm the details with you personally. If you'd rather not wait, text your request to <strong className="font-medium text-foreground">(647) 995-5467</strong>.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-10 text-xs uppercase tracking-widest text-foreground/60">
                <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-jade"></span> No payment to request</span>
                <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-jade"></span> Reply within 24 hours</span>
                <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-jade"></span> Free consultation</span>
              </div>

              <div className="bg-card border border-border p-8 md:p-12 shadow-sm">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Full Name *</label>
                      <input
                        {...register("name")}
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light placeholder:text-muted-foreground"
                        placeholder="Jane Doe"
                      />
                      {errors.name && <span className="text-xs text-destructive">{errors.name.message}</span>}
                    </div>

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
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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

                    <div className="space-y-2">
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Service *</label>
                      <select
                        {...register("service")}
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light text-foreground"
                      >
                        <option value="">Select a service</option>
                        {groupedServices.map((group) => (
                          <optgroup key={group.category} label={group.category}>
                            {group.items.map((s) => (
                              <option key={s.id} value={s.name}>
                                {s.name}
                                {s.priceFrom ? ` — ${s.priceFrom === "Free" ? "Free" : `from ${s.priceFrom}`}` : ""}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      {errors.service && <span className="text-xs text-destructive">{errors.service.message}</span>}
                    </div>
                  </div>

                  {selectedService && (
                    <div className="bg-accent/30 border border-border p-5 flex flex-wrap items-center gap-x-8 gap-y-2 animate-in fade-in duration-300">
                      <span className="text-sm font-medium text-foreground">{selectedService.name}</span>
                      <span className="text-xs uppercase tracking-widest text-foreground/50">{selectedService.category}</span>
                      {selectedService.priceFrom && (
                        <span className="text-sm text-secondary font-medium ml-auto">
                          {selectedService.priceFrom === "Free" ? "Free" : `From ${selectedService.priceFrom}`}
                        </span>
                      )}
                      {selectedService.duration && (
                        <span className="text-sm text-foreground/50">{selectedService.duration}</span>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Preferred Date</label>
                      <input
                        type="date"
                        min={minDate}
                        {...register("preferredDate")}
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light"
                      />
                      {errors.preferredDate ? (
                        <span className="text-xs text-destructive">{errors.preferredDate.message}</span>
                      ) : (
                        <span className="text-xs text-foreground/50">Closed Mondays · Wed by appointment</span>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Preferred Time</label>
                      <select
                        {...register("preferredTime")}
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light text-foreground"
                      >
                        <option value="">Any time</option>
                        <option value="Morning (10AM - 12PM)">Morning (10AM - 12PM)</option>
                        <option value="Afternoon (12PM - 4PM)">Afternoon (12PM - 4PM)</option>
                        <option value="Late Afternoon (4PM - 6PM)">Late Afternoon (4PM - 6PM)</option>
                      </select>
                    </div>
                  </div>

                  <p className="text-sm text-foreground/70 font-light bg-accent/40 border-l-2 border-jade px-4 py-3">
                    If you don't find a time and day that works for you, just reach out via text at <strong className="font-medium text-foreground">(647) 995-5467</strong>.
                  </p>

                  <div className="space-y-2">
                    <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Additional Notes</label>
                    <textarea
                      {...register("notes")}
                      className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light placeholder:text-muted-foreground resize-none h-24"
                      placeholder="Tell us about your hair type, current condition, or any specific requests..."
                    ></textarea>
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      disabled={isPending}
                      className="w-full md:w-auto rounded-none bg-clay hover:bg-clay/90 text-white uppercase tracking-widest text-sm px-12 py-6 h-auto disabled:opacity-50"
                    >
                      {isPending ? "Submitting..." : "Request Appointment"}
                    </Button>
                    <p className="text-xs text-foreground/50 mt-4 font-light">
                      This sends a request only — no payment is taken now. We'll confirm your exact time before anything is booked.
                    </p>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
}
