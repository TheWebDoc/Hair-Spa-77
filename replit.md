# Urban Hair Spa

A luxury hair spa website for Urban Hair, a salon in Toronto's Cabbagetown, with online service browsing, appointment booking, and contact — replacing the old hairspa77.com site.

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
- Theme/tokens: `artifacts/urban-hair/src/index.css`
- Generated API hooks: import from `@workspace/api-client-react` (useListServices, useListServiceCategories, useCreateBooking, useCreateContactMessage)

## Architecture decisions

- Contract-first: endpoints defined in OpenAPI, then hooks + Zod schemas generated via codegen. Server validates with the generated Zod schemas; client uses the generated React Query hooks.
- Services/categories are stored in the DB and seeded (11 services across 5 categories), so the menu is data-driven rather than hardcoded.
- Bookings and contact messages persist to Postgres.

## Product

Pages: Home, About (Our Story), Services (Treatments), Booking, Contact, FAQ. Service categories: Hair Treatments (Nanoplastia, Hair Botox, Keratin — featured), Curly Hair, Precision Cutting, Hair Coloring, Healthy/Vegan. Moroccan-inspired palette (jade green, terracotta/orange, cream/black/white), mobile responsive.

Business details: 200A Carlton St, Toronto ON M5A 2L1 (Cabbagetown); Cell 647-995-5467, Work 647-438-8115; urbanhairto@gmail.com, hairspa77@gmail.com; Instagram @urban_hair.ca; Hours Mon closed, Tue/Thu/Fri/Sat 10-6, Wed by appointment, Sun 11-3.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Drizzle timestamp columns return `Date` objects, but the generated Zod response schemas expect ISO strings — call `.createdAt.toISOString()` before `.parse()` in route handlers.
- Frontend image assets live in `artifacts/urban-hair/src/assets/images/` and must be imported with the `@/assets/...` alias (which points to `src`), not `@assets/...`.
- The font `@import` in `index.css` must precede all other `@import`/statements or PostCSS errors.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
