---
name: Services menu seed
description: Where the salon service menu data lives and how to change it durably
---

The service menu (categories, services, prices, ordering) is owned by a committed seed script, not manual SQL.

**Rule:** To add/edit/reorder menu items, edit `lib/db/src/seed.ts` and run `pnpm --filter @workspace/db run seed` (idempotent: deletes all rows, re-inserts). Do NOT hand-edit rows with one-off SQL — a fresh/production DB reset would lose them.

**Why:** The menu was originally seeded via ad-hoc SQL, which is not reproducible across environments/deploys. The architect flagged this as the main durability gap; the seed script is now the single source of truth.

**How to apply:** Ordering is driven by the `sortOrder` int column (services within a category, and categories by `min(sort_order)`). `sortOrder` is intentionally absent from the OpenAPI Service schema and is stripped by the generated Zod `.parse()` (schema is non-strict), so no codegen change is needed when relying on it.
