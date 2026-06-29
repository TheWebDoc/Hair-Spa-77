---
name: Booking flow & home placeholder content
description: Durable decisions for the Hair Spa 77 booking flow and home-page social proof
---

# Booking service field
- Bookings store BOTH `serviceCategory` (required) and an optional specific `service` name. The booking form requires picking a specific service and derives the category from it at submit (looked up in the fetched services list). If no match is found, submit is blocked with a validation error — never silently default the category.
- **Why:** guests want to book a named treatment, and the category must stay consistent with the chosen service.

# Closed-day handling in the date picker
- The `<input type="date">` `min` is today; Mondays are rejected via a zod refine using local-date parsing (`new Date(y, m-1, d).getDay() === 1`), NOT `new Date("YYYY-MM-DD")` (which is UTC and shifts the weekday).

# Home testimonials are PLACEHOLDERS
- The testimonials strip on the home page uses sample reviews (Sarah M. / Priya K. / Daniela R.) that are NOT real. They must be replaced with the salon's real Google reviews before relying on them publicly.
- **Why:** fabricated reviews presented as real are deceptive; they exist only as a layout placeholder pending real content.
