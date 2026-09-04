import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";

export default function ColourBlog() {
  return (
    <Layout>
      <article className="pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <header className="text-center mb-16">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-6 block">
              Hair Colour
            </span>
            <h1 className="text-5xl md:text-6xl font-serif text-primary leading-tight mb-8">
              Your Guide to a Hair Colour Treatment in Toronto
            </h1>
            <p className="text-lg text-foreground/70 font-light leading-relaxed">
              How to choose a colour direction, prepare for your appointment, and care for your result.
            </p>
          </header>

          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-primary prose-p:text-foreground/75 prose-p:font-light prose-p:leading-relaxed prose-li:text-foreground/75 prose-li:font-light prose-strong:text-primary">
            <p>
              A professional hair colour treatment Toronto clients can feel confident about is about more than changing the shade of your hair. The right colour should complement your skin tone, suit your lifestyle, respect your hair’s current condition, and grow out in a way that feels manageable.
            </p>
            <p>
              Whether you are considering subtle dimension, bright blonde, rich brunette, grey blending, or a complete colour transformation, a thoughtful consultation and personalized plan make a meaningful difference. At Hair Spa 77, colour is customized around your starting point and your goals.
            </p>

            <h2>Start With a Personal Consultation</h2>
            <p>
              No two heads of hair respond to colour in exactly the same way. Your natural base, previous colour history, texture, porosity, density, and overall hair health all influence the approach a colourist may recommend.
            </p>
            <p>A detailed consultation is especially important if you have:</p>
            <ul>
              <li>Previously coloured hair, including box dye.</li>
              <li>Highlights, balayage, bleaching, or corrective colour in your history.</li>
              <li>Very dark hair and a goal of becoming significantly lighter.</li>
              <li>A sensitive scalp or known product sensitivities.</li>
              <li>Hair that feels dry, fragile, or chemically processed.</li>
              <li>A major event, photoshoot, vacation, or wedding coming up.</li>
            </ul>
            <p>
              Bring inspiration photos, but use them as a starting point rather than a guarantee. Lighting, filters, texture, and a model’s natural base can dramatically affect how a reference image appears. A skilled colourist can identify what you like about the photo and adapt that idea to your features and hair.
            </p>

            <h2>Be Honest About Your Colour History</h2>
            <p>
              Mention at-home colour, temporary sprays, toning shampoos, henna, highlights, keratin services, and other treatments you have used. Even colour applied months ago can affect how hair lifts or absorbs new pigment.
            </p>
            <p>
              Honesty helps your colourist select an appropriate formula, set realistic expectations, and determine whether your desired result is achievable in one visit or should be approached over several appointments. Protecting the integrity of your hair should always be part of the plan.
            </p>

            <h2>Choose Colour for Your Look and Lifestyle</h2>
            <p>
              The best hair colour is not always the most dramatic option. It is the shade and technique that make you feel polished while fitting the amount of maintenance you are comfortable with. A colourist may consider the warmth or coolness in your complexion, eye colour, brows, and natural hair level to guide the balance of tones.
            </p>
            <p>
              Someone seeking a lighter look may prefer beige, golden, neutral, or ash-inspired tones. A brunette may choose soft caramel ribbons for warmth, espresso dimension for richness, or a gloss to enhance shine without a major change. The goal is a result that looks intentional and flattering, not one-size-fits-all.
            </p>

            <h2>Match the Technique to Your Maintenance Preferences</h2>
            <ul>
              <li><strong>Root touch-ups:</strong> Cover greys or maintain a consistent all-over shade as new growth appears.</li>
              <li><strong>Highlights:</strong> Create brightness and contrast, with maintenance based on placement and desired brightness.</li>
              <li><strong>Balayage or lived-in colour:</strong> Offer a softer grow-out by blending colour away from the root.</li>
              <li><strong>Gloss or toner:</strong> Refresh tone, add shine, and reduce unwanted brassiness between larger services.</li>
              <li><strong>Grey blending:</strong> Uses strategic dimension to soften contrast between natural grey and coloured hair.</li>
            </ul>

            <h2>Preparing for Your Hair Colour Appointment</h2>
            <p>
              Arrive with hair that is reasonably clean and free from excessive buildup unless your colourist gives different instructions. Heavy oils, dry shampoo, styling waxes, and tinted root products can make it harder to assess your true colour and scalp condition.
            </p>
            <p>
              Avoid scheduling a completely new look immediately before a high-pressure event. Major lightening or colour correction may take longer than a standard appointment because the process can include sectioning, lifting, rinsing, toning, treating, drying, and styling. Rushing a chemical service is not the route to better results.
            </p>

            <h2>Have Realistic Expectations About Going Lighter</h2>
            <p>
              Moving from dark colour to pale blonde or a bright fashion shade can be a journey. Artificial pigment may need to be lifted gradually, and hair health can limit how much lightening is advisable in one appointment. A staged plan is often the most reliable way to create beautiful colour while helping maintain softness, shine, and strength.
            </p>

            <h2>Maintain Your Hair Colour Between Appointments</h2>
            <p>
              Professional colour care does not end when you leave the salon. Use shampoo and conditioner suited to colour-treated hair, apply heat protectant before styling, keep hot tools at a reasonable temperature, and wash with lukewarm rather than very hot water.
            </p>
            <p>
              Toronto’s seasonal changes can also affect hair. Summer sun, pool water, and humidity may contribute to dryness or brassiness, while winter indoor heating can make hair feel dehydrated. A consistent conditioning routine and professional refreshes can help your colour look polished through every season.
            </p>
            <p>
              You do not need to wait until your colour is completely faded. A gloss, toner, trim, or conditioning service can revive your look between larger appointments and give your colourist an opportunity to reassess your hair condition.
            </p>

            <h2>When to Book a Professional Colour Service</h2>
            <p>
              Professional colour is especially valuable when you want to lighten your hair, cover uneven colour, shift from warm to cool tones, blend greys, or make a substantial change. If you are unsure what to request, describe the outcome you want—brighter, richer, softer, lower maintenance, or more dramatic—and let your colourist translate those goals into a service recommendation.
            </p>

            <h2>Invest in a Colour Plan That Feels Like You</h2>
            <p>
              The right hair colour treatment Toronto clients choose should enhance individual style while respecting hair condition and daily routine. From a subtle gloss to dimensional highlights or a full transformation, successful results begin with clear communication, realistic expectations, and professional aftercare.
            </p>
            <p>
              Ready for your next colour change?{" "}
              <Link href="/booking" className="text-clay underline underline-offset-4">
                Book your appointment
              </Link>{" "}
              at Hair Spa 77 and bring your inspiration to a personalized consultation.
            </p>
          </div>
        </div>
      </article>
    </Layout>
  );
}