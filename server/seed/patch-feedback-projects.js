/**
 * Sync campaign proof titles from seed into projects (ids 1–10).
 * Run: node server/seed/patch-feedback-projects.js
 */
import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { eq } from "drizzle-orm";
import { db, pool } from "../db/index.js";
import { projects } from "../db/schema.js";
import { createInitialStoreState } from "./build-seed-data.js";

const PROOF_TITLE = {
  ku: "ئەنجامی سپۆنسەر",
  ar: "نتيجة الرعاية",
  en: "Sponsor result",
};

async function main() {
  const seedProjects = createInitialStoreState().projects;
  if (!db) {
    console.error("No DATABASE_URL — update server/db/dev-store.json instead.");
    process.exit(0);
  }
  if (pool) {
    await pool.query(
      `UPDATE projects SET
        title = jsonb_set(jsonb_set(jsonb_set(title, '{ku}', $1::jsonb), '{ar}', $2::jsonb), '{en}', $3::jsonb),
        caption = jsonb_set(jsonb_set(jsonb_set(caption, '{ku}', $1::jsonb), '{ar}', $2::jsonb), '{en}', $3::jsonb),
        updated_at = NOW()
       WHERE category = 'campaign' OR id <= 10`,
      [JSON.stringify(PROOF_TITLE.ku), JSON.stringify(PROOF_TITLE.ar), JSON.stringify(PROOF_TITLE.en)]
    );
    console.log("[patch] bulk-updated all campaign proof titles");
  }
  for (const p of seedProjects) {
    await db
      .update(projects)
      .set({
        title: p.title,
        caption: p.caption,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, p.id));
    console.log(`[patch] project id=${p.id} ku=${p.title.ku}`);
  }
  await pool?.end();
}

const isCli =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCli) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

export { main as patchFeedbackProjects };