import { asc, count, eq } from "drizzle-orm";
import { db, pool } from "./index.js";
import { heroSettings, services, projects, packages, siteSettings } from "./schema.js";
import * as jsonStore from "./json-store.js";

/** @type {'postgres' | 'json' | null} */
let mode = null;

export function getStorageMode() {
  return mode;
}

export async function bootstrapStorage() {
  const isProd = process.env.NODE_ENV === "production";
  const forceJson = process.env.USE_JSON_STORE === "true";

  if (!forceJson && process.env.DATABASE_URL && pool) {
    try {
      await pool.query("SELECT 1");
      mode = "postgres";
      const { seedDatabase } = await import("./seed.js");
      await seedDatabase();
      console.log("[db] Connected to PostgreSQL");
      return mode;
    } catch (err) {
      if (isProd) {
        throw new Error(`PostgreSQL unreachable in production: ${err.message}`);
      }
      console.warn(`[db] PostgreSQL unreachable (${err.message})`);
    }
  } else if (isProd && !process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required in production");
  }

  mode = "json";
  jsonStore.ensureJsonStoreReady();
  console.warn("[db] Development JSON store active — edits persist in server/db/dev-store.json");
  return mode;
}

export async function fetchPublicContent() {
  if (mode === "json") {
    return jsonStore.getPublicSnapshot();
  }
  const [hero] = await db.select().from(heroSettings).orderBy(asc(heroSettings.id)).limit(1);
  const [site] = await db.select().from(siteSettings).orderBy(asc(siteSettings.id)).limit(1);
  const serviceRows = await db.select().from(services).orderBy(asc(services.sortOrder));
  const projectRows = await db.select().from(projects).orderBy(asc(projects.sortOrder));
  const packageRows = await db.select().from(packages).orderBy(asc(packages.sortOrder));
  return {
    hero: hero || null,
    site: site || null,
    services: serviceRows,
    projects: projectRows,
    packages: packageRows,
  };
}

export async function getHeroRow() {
  if (mode === "json") return jsonStore.getHeroSettings();
  const [row] = await db.select().from(heroSettings).where(eq(heroSettings.id, 1)).limit(1);
  return row || null;
}

export async function saveHeroRow(body) {
  if (mode === "json") return jsonStore.upsertHeroSettings(body);
  const [existing] = await db.select().from(heroSettings).where(eq(heroSettings.id, 1)).limit(1);
  if (!existing) {
    const [row] = await db.insert(heroSettings).values({ ...body, updatedAt: new Date() }).returning();
    return row;
  }
  const [row] = await db
    .update(heroSettings)
    .set({ ...body, updatedAt: new Date() })
    .where(eq(heroSettings.id, 1))
    .returning();
  return row;
}

export async function getSiteRow() {
  if (mode === "json") return jsonStore.getSiteSettings();
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  return row || null;
}

export async function saveSiteRow(body) {
  if (mode === "json") return jsonStore.upsertSiteSettings(body);
  const [existing] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  if (!existing) {
    const [row] = await db.insert(siteSettings).values({ ...body, updatedAt: new Date() }).returning();
    return row;
  }
  const [row] = await db
    .update(siteSettings)
    .set({ ...body, updatedAt: new Date() })
    .where(eq(siteSettings.id, 1))
    .returning();
  return row;
}

const COLLECTION_MAP = {
  services: { table: services, jsonKey: "services", order: services.sortOrder },
  projects: { table: projects, jsonKey: "projects", order: projects.sortOrder },
  packages: { table: packages, jsonKey: "packages", order: packages.sortOrder },
};

export async function listItems(collection) {
  const cfg = COLLECTION_MAP[collection];
  if (mode === "json") return jsonStore.listCollection(cfg.jsonKey);
  return db.select().from(cfg.table).orderBy(asc(cfg.order));
}

export async function createItem(collection, data) {
  const cfg = COLLECTION_MAP[collection];
  if (mode === "json") return jsonStore.createInCollection(cfg.jsonKey, data);
  const rows = await db.select({ v: cfg.order }).from(cfg.table);
  const maxOrder = rows.reduce((m, row) => Math.max(m, row.v ?? 0), -1);
  data.sortOrder = data.sortOrder ?? maxOrder + 1;
  const [row] = await db.insert(cfg.table).values({ ...data, updatedAt: new Date() }).returning();
  return row;
}

export async function updateItem(collection, id, data) {
  const cfg = COLLECTION_MAP[collection];
  if (mode === "json") return jsonStore.updateInCollection(cfg.jsonKey, id, data);
  const [row] = await db
    .update(cfg.table)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(cfg.table.id, id))
    .returning();
  return row || null;
}

export async function deleteItem(collection, id) {
  const cfg = COLLECTION_MAP[collection];
  if (mode === "json") return jsonStore.deleteFromCollection(cfg.jsonKey, id);
  const [row] = await db.delete(cfg.table).where(eq(cfg.table.id, id)).returning();
  return row || null;
}

export async function reorderItems(collection, orderedIds) {
  const cfg = COLLECTION_MAP[collection];
  if (mode === "json") return jsonStore.reorderCollection(cfg.jsonKey, orderedIds);
  await Promise.all(
    orderedIds.map((itemId, index) =>
      db
        .update(cfg.table)
        .set({ sortOrder: index, updatedAt: new Date() })
        .where(eq(cfg.table.id, Number(itemId)))
    )
  );
  return db.select().from(cfg.table).orderBy(asc(cfg.order));
}

export async function isDatabaseEmpty() {
  if (mode === "json") return false;
  const [[heroCount]] = await db.select({ value: count() }).from(heroSettings);
  return Number(heroCount?.value) === 0;
}