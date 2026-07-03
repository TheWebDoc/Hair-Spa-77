import { db, pool, servicesTable, type InsertService } from "./index";

const services: InsertService[] = [
  // Signature Treatments (featured)
  {
    name: "Nanoplastia",
    category: "Signature Treatments",
    description:
      "Our signature smoothing treatment. A blend of Amino and Tanino acids deeply nourishes and revitalizes hair from within — smoothing, glossing, and de-frizzing without harsh chemicals. Results last 4–6+ months.",
    duration: "1 hr 15 min",
    priceFrom: "$220",
    featured: true,
    sortOrder: 10,
  },
  {
    name: "Hair Botox",
    category: "Signature Treatments",
    description:
      "A deep-conditioning treatment that repairs and rejuvenates each strand. Ideal for dry, frizzy, or damaged hair — restoring softness and shine (no actual Botox involved).",
    duration: "1 hr 15 min",
    priceFrom: "$220",
    featured: true,
    sortOrder: 11,
  },
  {
    name: "Keratin Treatment",
    category: "Signature Treatments",
    description:
      "Reduces frizz and dramatically improves manageability for smoother, more polished hair. Typically recommended every 3–6 months.",
    duration: "1 hr 15 min",
    priceFrom: "$220",
    featured: true,
    sortOrder: 12,
  },
  {
    name: "Japanese Hair Straightening",
    category: "Signature Treatments",
    description:
      "Permanent thermal straightening for silky-smooth, pin-straight hair that lasts. Ideal for resistant curl or frizz.",
    duration: "3 hr",
    priceFrom: "$350",
    featured: false,
    sortOrder: 13,
  },
  {
    name: "Protein & Collagen Treatment",
    category: "Signature Treatments",
    description:
      "A strengthening protein and collagen treatment that rebuilds and fortifies weak, damaged strands.",
    duration: "45 min",
    priceFrom: "$110",
    featured: false,
    sortOrder: 14,
  },
  {
    name: "Deep Conditioning & Hair Treatment",
    category: "Signature Treatments",
    description:
      "An intensive conditioning treatment that hydrates, softens, and revives dry or stressed hair.",
    duration: "30 min",
    priceFrom: "$65",
    featured: false,
    sortOrder: 15,
  },

  // Haircuts & Styling
  {
    name: "Women's Haircut & Style",
    category: "Haircuts & Styling",
    description: "A tailored cut and style finished to suit your hair type and lifestyle.",
    duration: "1 hr",
    priceFrom: "$65+",
    featured: false,
    sortOrder: 20,
  },
  {
    name: "Men's Haircut",
    category: "Haircuts & Styling",
    description: "A precise men's cut shaped to your preference.",
    duration: "30 min",
    priceFrom: "$40+",
    featured: false,
    sortOrder: 21,
  },
  {
    name: "Men's Color & Cut",
    category: "Haircuts & Styling",
    description: "A full men's service combining colour and a fresh cut.",
    duration: "1 hr 30 min",
    priceFrom: "$110",
    featured: false,
    sortOrder: 22,
  },
  {
    name: "Kids Cut (3T–12)",
    category: "Haircuts & Styling",
    description: "A gentle, patient cut for children. From $35 to $55 depending on age.",
    duration: "1 hr",
    priceFrom: "$35",
    featured: false,
    sortOrder: 23,
  },
  {
    name: "Buzz Cut",
    category: "Haircuts & Styling",
    description: "A quick, clean all-over clipper cut.",
    duration: "30 min",
    priceFrom: "$35",
    featured: false,
    sortOrder: 24,
  },
  {
    name: "Bang Creation",
    category: "Haircuts & Styling",
    description: "Add or reshape bangs to refresh your style.",
    duration: "15 min",
    priceFrom: "$20",
    featured: false,
    sortOrder: 25,
  },
  {
    name: "Hair Candling",
    category: "Haircuts & Styling",
    description: "A traditional technique trimming the hair with a candle flame.",
    duration: "1 hr",
    priceFrom: "$70+",
    featured: false,
    sortOrder: 26,
  },
  {
    name: "Perm Curl",
    category: "Haircuts & Styling",
    description: "Add lasting curl and body with a professional perm.",
    duration: "2 hr",
    priceFrom: "$120",
    featured: false,
    sortOrder: 27,
  },
  {
    name: "Hair Relaxer",
    category: "Haircuts & Styling",
    description: "Smooth and soften your natural texture with a professional relaxer treatment.",
    duration: "1 hr 30 min",
    priceFrom: "$85+",
    featured: false,
    sortOrder: 28,
  },

  // Wash, Blow Dry & Updos
  {
    name: "Wash & Blow Dry",
    category: "Wash, Blow Dry & Updos",
    description: "A relaxing wash followed by a smooth, polished blow dry.",
    duration: "30 min",
    priceFrom: "$50+",
    featured: false,
    sortOrder: 30,
  },
  {
    name: "Dry Styling (No Wash)",
    category: "Wash, Blow Dry & Updos",
    description: "Straight or curled styling with no wash — perfect for a quick refresh.",
    duration: "30 min",
    priceFrom: "$40",
    featured: false,
    sortOrder: 31,
  },
  {
    name: "Up-do's & Pin-ups",
    category: "Wash, Blow Dry & Updos",
    description: "An elegant up-do or pin-up style for special occasions (no wash).",
    duration: "1 hr",
    priceFrom: "$55",
    featured: false,
    sortOrder: 32,
  },

  // Hair Coloring
  {
    name: "Full Color",
    category: "Hair Coloring",
    description: "All-over colour to refresh or transform your look. Includes a blowout / curls.",
    duration: "1 hr 30 min",
    priceFrom: "$125",
    featured: false,
    sortOrder: 40,
  },
  {
    name: "Root Color – Toner",
    category: "Hair Coloring",
    description: "Root colour with toner to keep your shade fresh. Blow dry $40 extra.",
    duration: "1 hr",
    priceFrom: "$85",
    featured: false,
    sortOrder: 41,
  },
  {
    name: "Root Touchup & Refresh Ends",
    category: "Hair Coloring",
    description: "Touch up your roots and refresh your ends. Add a blow dry for $25.",
    duration: "1 hr 30 min",
    priceFrom: "$110",
    featured: false,
    sortOrder: 42,
  },
  {
    name: "Root Touchup Bleach/Toner",
    category: "Hair Coloring",
    description: "Bleach root touch-up with toner for lifted, blended colour.",
    duration: "2 hr",
    priceFrom: "$185+",
    featured: false,
    sortOrder: 43,
  },
  {
    name: "Balayage / Ombré",
    category: "Hair Coloring",
    description: "Hand-painted balayage or ombré for a soft, dimensional, sun-kissed finish.",
    duration: "2 hr 30 min",
    priceFrom: "$220",
    featured: false,
    sortOrder: 44,
  },
  {
    name: "Full Highlights",
    category: "Hair Coloring",
    description: "Full-head highlights for maximum brightness and dimension. Add a haircut for $55.",
    duration: "2 hr 45 min",
    priceFrom: "$225",
    featured: false,
    sortOrder: 45,
  },
  {
    name: "Partial Highlights",
    category: "Hair Coloring",
    description: "Highlights through the top and sides to frame and brighten. Add a cut for $55.",
    duration: "1 hr 30 min",
    priceFrom: "$185",
    featured: false,
    sortOrder: 46,
  },
  {
    name: "Color Correction",
    category: "Hair Coloring",
    description: "Corrective colour and highlight work to fix or rebalance previous colour.",
    duration: "2 hr",
    priceFrom: "$175",
    featured: false,
    sortOrder: 47,
  },

  // Hair Extensions
  {
    name: "Tape Extensions",
    category: "Hair Extensions",
    description:
      "Tape-in extensions for added length and volume. Includes wash and style (hair not included).",
    duration: "2 hr",
    priceFrom: "$150",
    featured: false,
    sortOrder: 60,
  },
  {
    name: "Hair Extension Application (Clip-In)",
    category: "Hair Extensions",
    description: "Professional clip-in application. Includes wash and blow dry.",
    duration: "1 hr",
    priceFrom: "$95",
    featured: false,
    sortOrder: 61,
  },
  {
    name: "Great Length Extensions",
    category: "Hair Extensions",
    description: "Premium Great Lengths extensions for seamless length (hair not included).",
    duration: "4 hr",
    priceFrom: "$250",
    featured: false,
    sortOrder: 62,
  },
  {
    name: "Hair Extension Removal",
    category: "Hair Extensions",
    description: "Safe removal of existing extensions. Includes wash and blow dry.",
    duration: "1 hr 30 min",
    priceFrom: "$150",
    featured: false,
    sortOrder: 63,
  },

  // Consultation
  {
    name: "Hair Service Consultation",
    category: "Consultation",
    description:
      "A complimentary 15-minute consultation to assess your hair and recommend the right service.",
    duration: "15 min",
    priceFrom: "Free",
    featured: false,
    sortOrder: 1,
  },
];

async function seed(): Promise<void> {
  await db.delete(servicesTable);
  await db.insert(servicesTable).values(services);
  console.log(`Seeded ${services.length} services.`);
}

seed()
  .then(() => pool.end())
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seeding failed:", err);
    return pool.end().finally(() => process.exit(1));
  });
