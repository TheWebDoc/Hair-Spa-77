# Hair Spa Salon Toronto

A luxury hair spa website for Hair Spa Salon Toronto, a salon in Toronto's Cabbagetown, with online service browsing, appointment booking, and contact — a refreshed site for the hairspa77.com business.

> Note: the artifact dir/slug is still `urban-hair` (internal only; all user-facing branding is "Hair Spa Salon Toronto" — formerly "Hair Spa 77"). The only contact email is hairspa77@gmail.com (kept as-is even though the display name changed), and there is no Instagram link. Copy rules (per Nano's July 2026 meeting): NEVER use "retreat", "clinical", or "sanctuary" in user-facing copy (they imply spa, not salon) — use "tailored", "personalized", "restorative", "authentic self", "escape from the mainstream salons" instead. Do NOT describe products generically as "organic" — EXCEPTION: the "Organic & Vegan Colours" service tag is explicitly requested and allowed. Do NOT call it a "Moroccan spa" or "Moroccan-inspired salon" — the owner just uses Moroccan oil products; referencing the Moroccan-oil products themselves (e.g. hero image alt text) is fine. The old no-photo rule was lifted: the home hero now shows an AI-generated Moroccan-oil products image (`src/assets/hero-moroccan-oil.png`, person with hair down, hidden on mobile); the rest of the site remains color/shape-driven.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server
- `pnpm --filter @workspace/urban-hair run dev` — run the web frontend
- `pnpm --filter @workspace/urban-hair run typecheck` — typecheck the frontend
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind v4, shadcn/ui, React Hook Form + Zod, React Query
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)

## Where things live

- API contract (source of truth): `lib/api-spec/openapi.yaml`
- DB schema (source of truth): `lib/db/src/schema/{services,bookings,contactMessages}.ts`
- API routes: `artifacts/api-server/src/routes/{services,bookings,contact}.ts`
- Frontend pages: `artifacts/urban-hair/src/pages/` (home, about, services, booking, contact, faq)
- Real Google reviews: data in `artifacts/urban-hair/src/data/reviews.ts`; Google-styled card + summary badge in `artifacts/urban-hair/src/components/GoogleReview.tsx` (auto initial avatar, gold stars, "Verified" badge, multicolor Google "G" SVG). Used on the home testimonials section.
- Theme/tokens: `artifacts/urban-hair/src/index.css`
- Generated API hooks: import from `@workspace/api-client-react` (useListServices, useListServiceCategories, useCreateBooking, useCreateContactMessage)

## Architecture decisions

- Contract-first: endpoints defined in OpenAPI, then hooks + Zod schemas generated via codegen. Server validates with the generated Zod schemas; client uses the generated React Query hooks.
- Services/categories are stored in the DB and seeded (31 services across 6 categories, pulled from hairspa77.com with prices), so the menu is data-driven rather than hardcoded. A `sortOrder` integer column on `services` controls both category order (categories sorted by `min(sort_order)`) and service order within a category — alphabetical category order is NOT used.
- Contact messages persist to Postgres. The booking page no longer uses the custom form/API — it embeds the salon's Google Calendar appointment-schedule iframe (the bookings API endpoint still exists but is unused by the frontend). The embed's displayed name ("Urban Hair Cabbagetown") and timezone come from the owner's Google Calendar settings, not our code. A "Hair Spa Salon" label is absolutely positioned over the iframe (desktop only, pointer-events-none) to appear directly under that name — fragile if Google changes the embed layout; the permanent fix is renaming the schedule in Google Calendar.

## Product

Pages: Home, About (Our Story), Services, Booking (Google Calendar embed), Contact, FAQ. The nav label for the services page is "Services" (route still `/services`); the page's decorative heading remains "Restorative Treatments". Service categories (in order): Consultation FIRST (sortOrder 1, free 15-min), Signature Treatments (Nanoplastia/Hair Botox/Keratin — featured $220 each; plus Japanese Hair Straightening $350, Protein & Collagen $110, Deep Conditioning & Hair Treatment $65 — consolidated here, not featured), Haircuts & Styling (includes Bang Creation, Hair Candling, Perm Curl $120 — moved from the removed Specialty Services category — and Hair Relaxer $85+), Wash/Blow Dry & Updos, Hair Coloring (Root Touchup & Refresh Ends $110, Root Color–Toner $85, Root Touchup Bleach/Toner $185+), Hair Extensions. There is NO Specialty Services category. Inclusivity: service-tag badge strips ("Hijab Friendly", "Organic & Vegan Colours", "Curly Specialist", "All Textures", "Everyone Welcome") on the home hero and services header; About has an everyone-welcome paragraph (LGBTQ+/transgender, hijab-friendly) and a pride-gradient "Everyone Welcome" bar, repeated in the footer. The contact form collects First Name, Last Name, Email, Phone (all required) and Other Notes (optional); these map to the `contact_messages` columns first_name/last_name/email/phone/notes. Palette is jade + copper on cream: jade green is BOTH `--secondary` and `--jade` (≈ HSL 158 54% 27%), near-black is `--primary`, and `--clay` is a warm COPPER accent (≈ HSL 30 60% 50% = #CC8033). Jade is the structural color (eyebrows, footer, gradients/blobs/shapes, soft `--accent` section tint, form focus borders, the services sticky category-nav active pill, review-section accents); near-black for headings/body and dark feature sections. Copper (`--clay`) is the TEXT accent layer only (per user request, CTA buttons were reverted to jade `bg-secondary` — do NOT make buttons copper): italic serif accent words inside major headings (e.g. "nurtured", "Restorative", "Authenticity", "Appointment", "Loved", "Expect", "transformation" — wrapped in `<span className="italic text-clay">`), the "Read Our Story" link, the "What to Expect" decorative step numbers, the About philosophy numerals (01/02/03), the Signature badge, and one hero decorative square. All primary/booking CTA buttons are jade (`bg-secondary hover:bg-secondary/90 text-white`). Note: white text on copper buttons is ~3:1 contrast (passes WCAG AA only as large/bold) — acceptable for the uppercase tracked button style; italic copper heading accents are large serif text so they pass. Footer links stay white (copper on the green footer is low-contrast). Background is cream (`--background` ≈ HSL 38 36% 97%). One photographic image only: the AI-generated Moroccan-oil home-hero image (desktop only); everything else is color/shape-driven. Mobile responsive. The Treatments page has a sticky category nav (anchor links → category sections, smooth scroll, active-pill highlight via IntersectionObserver).

Business details: 200A Carlton St, Toronto ON M5A 2L1 (Cabbagetown); only ONE phone shown site-wide, formatted (647) 995-5467 (the old 647-438-8115 "Work" number was removed); hairspa77@gmail.com (only email; no Instagram); Hours Mon closed, Tue/Thu/Fri/Sat 10-6, Wed by appointment, Sun 11-3.

Footer is a clean 3-column layout (brand+contact, hours, Visit Us) with an embedded Google Maps iframe showing the pin + a separate "Open in Google Maps" link (iframe is NOT nested in an anchor — invalid HTML). Interactions: global `cursor: pointer` on buttons/links/labels in index.css; clicking the current page's nav tab (or logo) smooth-scrolls to top via `handleNavClick` in Layout.tsx.

## Netlify (live site hairspa77.com)

- `netlify.toml` runs `artifacts/urban-hair/scripts/netlify-build.mjs`, which builds one HTML file per App.tsx route and BLOG_POSTS entry.
- The live services menu is `artifacts/urban-hair/data/services.json`. Netlify has no database, so menu changes must be made in this file as well as `lib/db/src/seed.ts`.
- The contact form uses Netlify Forms on Netlify only (`public/__forms.html` field names must match `contact.tsx`); the Replit app still uses the API. Booking is the Google Calendar embed.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Drizzle timestamp columns return `Date` objects, but the generated Zod response schemas expect ISO strings — call `.createdAt.toISOString()` before `.parse()` in route handlers.
- The font `@import` in `index.css` must precede all other `@import`/statements or PostCSS errors.
- `--jade`/`--color-jade` are registered theme tokens — use Tailwind classes like `bg-jade`, `text-jade`, `border-jade/30`.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
