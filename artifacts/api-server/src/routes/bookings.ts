import { Router, type IRouter } from "express";
import { db, bookingsTable } from "@workspace/db";
import { CreateBookingBody, CreateBookingResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/bookings", async (req, res): Promise<void> => {
  const parsed = CreateBookingBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid booking body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [booking] = await db
    .insert(bookingsTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(
    CreateBookingResponse.parse({
      ...booking,
      createdAt: booking.createdAt.toISOString(),
    }),
  );
});

export default router;
