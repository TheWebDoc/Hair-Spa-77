import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Layout } from "@/components/layout/Layout";
import { useCreateBooking, useListServiceCategories, getListServiceCategoriesQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Link, useSearch } from "wouter";

const bookingSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  serviceCategory: z.string().min(1, "Please select a service category"),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function Booking() {
  const [isSuccess, setIsSuccess] = useState(false);
  const search = useSearch();
  const searchParams = new URLSearchParams(search);
  const categoryParam = searchParams.get('category');

  const { data: categories } = useListServiceCategories({ 
    query: { queryKey: getListServiceCategoriesQueryKey() } 
  });

  const { mutate: submitBooking, isPending } = useCreateBooking();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      serviceCategory: "",
      preferredDate: "",
      preferredTime: "",
      notes: ""
    }
  });

  useEffect(() => {
    if (categoryParam) {
      setValue("serviceCategory", categoryParam);
    }
  }, [categoryParam, setValue]);

  const onSubmit = (data: BookingFormValues) => {
    submitBooking({ data }, {
      onSuccess: () => {
        setIsSuccess(true);
        window.scrollTo(0, 0);
      }
    });
  };

  return (
    <Layout>
      <section className="pt-32 pb-24 bg-background min-h-[80vh]">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          
          {isSuccess ? (
            <div className="bg-card border border-border p-12 text-center animate-in fade-in slide-in-from-bottom-8">
              <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-8">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h1 className="text-4xl font-serif text-primary mb-4">Request Received</h1>
              <p className="text-lg text-foreground/70 font-light mb-8 max-w-lg mx-auto">
                Thank you for choosing Hair Spa 77. We have received your booking request and will contact you shortly to confirm your appointment time.
              </p>
              <Link href="/">
                <Button className="rounded-none bg-secondary hover:bg-primary text-white uppercase tracking-widest text-sm px-8 py-6 h-auto">
                  Return to Home
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-16">
                <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
                  Reserve Your Time
                </span>
                <h1 className="text-5xl font-serif text-primary mb-6">Book an Appointment</h1>
                <p className="text-foreground/70 font-light">
                  For bookings, please complete the form below. If you don't find a time you want, text your request to <strong className="font-medium text-foreground">647-995-5467</strong>.
                </p>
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
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Service Category *</label>
                      <select 
                        {...register("serviceCategory")}
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light text-foreground"
                      >
                        <option value="">Select a service category</option>
                        {categories?.map(cat => (
                          <option key={cat.category} value={cat.category}>{cat.category}</option>
                        ))}
                      </select>
                      {errors.serviceCategory && <span className="text-xs text-destructive">{errors.serviceCategory.message}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-medium tracking-wider uppercase text-foreground/80">Preferred Date</label>
                      <input 
                        type="date"
                        {...register("preferredDate")} 
                        className="w-full bg-transparent border-b border-border/60 focus:border-secondary transition-colors outline-none py-3 font-light"
                      />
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
                      className="w-full md:w-auto rounded-none bg-secondary hover:bg-primary text-white uppercase tracking-widest text-sm px-12 py-6 h-auto disabled:opacity-50"
                    >
                      {isPending ? "Submitting..." : "Submit Request"}
                    </Button>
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
