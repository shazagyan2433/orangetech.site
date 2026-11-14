import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema.js";

const connectionString = process.env.DATABASE_URL;

/** @type {pg.Pool | null} */
export let pool = null;
/** @type {ReturnType<typeof drizzle> | null} */
export let db = null;

if (connectionString) {
  pool = new pg.Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
  });
  db = drizzle(pool, { schema });
} else if (process.env.NODE_ENV === "production") {
  console.warn("DATABASE_URL is not set.");
}