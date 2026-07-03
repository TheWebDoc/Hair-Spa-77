import { Layout } from "@/components/layout/Layout";

export default function Booking() {
  return (
    <Layout>
      <section className="pt-32 pb-24 bg-background min-h-[80vh]">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
              Reserve Your Time
            </span>
            <h1 className="text-5xl font-serif text-primary mb-6">
              Book an <span className="italic text-clay">Appointment</span>
            </h1>
            <p className="text-foreground/70 font-light max-w-xl mx-auto">
              Pick a time that suits you using our live booking calendar below. If you'd rather not wait, text your request to{" "}
              <strong className="font-medium text-foreground">(647) 995-5467</strong>.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-10 text-xs uppercase tracking-widest text-foreground/60">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-jade"></span> No payment to book</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-jade"></span> Real-time availability</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-jade"></span> Free consultation</span>
          </div>

          <div className="bg-card border border-border shadow-sm overflow-hidden relative">
            <span
              aria-hidden="true"
              className="hidden md:block absolute top-[102px] left-[65px] text-[13px] text-[#5f6368] pointer-events-none"
            >
              Hair Spa Salon
            </span>
            <iframe
              title="Book an appointment at Hair Spa Salon Toronto"
              src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0bT10ewg6AFAsb8yV3WdNc-0T-5aX0WF3s_iAzBdTTB_pZw6wJLsf1GvLqqARyfTbbRDfE9nvw?gv=true"
              width="100%"
              height="750"
              style={{ border: 0, display: "block" }}
              loading="lazy"
            ></iframe>
          </div>

          <p className="text-sm text-foreground/70 font-light bg-accent/40 border-l-2 border-jade px-4 py-3 mt-8">
            If you don't find a time and day that works for you, just reach out via text at{" "}
            <strong className="font-medium text-foreground">(647) 995-5467</strong>.
          </p>
        </div>
      </section>
    </Layout>
  );
}
