import postgres from "postgres";
import { requireServerEnv } from "@/lib/env";

const globalForDb = globalThis as unknown as { sql?: postgres.Sql };

export const sql =
  globalForDb.sql ??
  postgres(requireServerEnv().DATABASE_URL, {
    ssl: "prefer",
    max: 10,
    idle_timeout: 20,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.sql = sql;
}
