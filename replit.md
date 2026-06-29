# Hair Spa 77

A luxury hair spa website for Hair Spa 77, a salon in Toronto's Cabbagetown, with online service browsing, appointment booking, and contact — a refreshed site for the hairspa77.com business.

> Note: the artifact dir/slug is still `urban-hair` (internal only; all user-facing branding is "Hair Spa 77"). All "Urban Hair" references have been removed — the only contact email is hairspa77@gmail.com, and there is no Instagram link. The site uses NO photographic images by request; visual interest comes from brand-colored panels, gradients, and geometric shapes.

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
- Services/categories are stored in the DB and seeded (27 real services across 7 categories, pulled from hairspa77.com with prices), so the menu is data-driven rather than hardcoded. A `sortOrder` integer column on `services` controls both category order (categories sorted by `min(sort_order)`) and service order within a category — alphabetical category order is NOT used.
- Bookings and contact messages persist to Postgres.

## Product

Pages: Home, About (Our Story), Services (Treatments), Booking, Contact, FAQ. Service categories (in order): Signature Treatments (Nanoplastia, Hair Botox, Keratin — featured), Haircuts & Styling, Wash/Blow Dry & Updos, Hair Coloring, Specialty Services, Hair Extensions, Consultation. Palette is jade-led on cream: jade green is BOTH `--secondary` and `--jade` (≈ HSL 158 54% 27%), near-black is `--primary`, and `--clay` (≈ HSL 25 82% 53%, the former orange) is a sparing warm accent only. Jade dominates CTAs/buttons/footer/eyebrows/gradients/shapes and the soft `--accent` section tint; near-black for headings/body and dark feature sections; clay appears only on testimonial stars, the "Signature" badge, and one hero decorative square. Background is cream (`--background` ≈ HSL 38 36% 97%). No photographic images — purely color/shape-driven. Mobile responsive. The Treatments page has a sticky category nav (anchor links → category sections, smooth scroll, active-pill highlight via IntersectionObserver).

Business details: 200A Carlton St, Toronto ON M5A 2L1 (Cabbagetown); only ONE phone shown site-wide, formatted (647) 995-5467 (the old 647-438-8115 "Work" number was removed); hairspa77@gmail.com (only email; no Instagram); Hours Mon closed, Tue/Thu/Fri/Sat 10-6, Wed by appointment, Sun 11-3.

Footer is a clean 3-column layout (brand+contact, hours, Visit Us) with an embedded Google Maps iframe showing the pin + a separate "Open in Google Maps" link (iframe is NOT nested in an anchor — invalid HTML). Interactions: global `cursor: pointer` on buttons/links/labels in index.css; clicking the current page's nav tab (or logo) smooth-scrolls to top via `handleNavClick` in Layout.tsx.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Drizzle timestamp columns return `Date` objects, but the generated Zod response schemas expect ISO strings — call `.createdAt.toISOString()` before `.parse()` in route handlers.
- The font `@import` in `index.css` must precede all other `@import`/statements or PostCSS errors.
- `--jade`/`--color-jade` are registered theme tokens — use Tailwind classes like `bg-jade`, `text-jade`, `border-jade/30`.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
