import { Router, type IRouter } from "express";
import { sql } from "drizzle-orm";
import { db, servicesTable } from "@workspace/db";
import {
  ListServicesResponse,
  ListServiceCategoriesResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/services", async (_req, res): Promise<void> => {
  const services = await db
    .select()
    .from(servicesTable)
    .orderBy(servicesTable.sortOrder, servicesTable.id);
  res.json(ListServicesResponse.parse(services));
});

router.get("/services/categories", async (_req, res): Promise<void> => {
  const rows = await db
    .select({
      category: servicesTable.category,
      count: sql<number>`cast(count(*) as int)`,
    })
    .from(servicesTable)
    .groupBy(servicesTable.category)
    .orderBy(sql`min(${servicesTable.sortOrder})`);
  res.json(ListServiceCategoriesResponse.parse(rows));
});

export default router;
