/**
 * Upserts canonical course copy & prices into packages (ids 1–3) without wiping the DB.
 * Run: node server/seed/patch-course-packages.js
 */
import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { eq } from "drizzle-orm";
import { db, pool } from "../db/index.js";
import { packages } from "../db/schema.js";
import { createInitialStoreState } from "./build-seed-data.js";

const COURSE_IDS = [1, 2, 3];

async function main() {
  if (!db) {
    console.error("No DATABASE_URL — nothing to patch (JSON dev store: edit server/db/dev-store.json).");
    process.exit(0);
  }

  const seedCourses = createInitialStoreState().packages.filter((p) => p.kind === "course");
  let updated = 0;

  for (const course of seedCourses) {
    if (!COURSE_IDS.includes(course.id)) continue;
    await db
      .update(packages)
      .set({
        name: course.name,
        description: course.description,
        badgeText: course.badgeText,
        price: course.price,
        currency: course.currency,
        whatsappMessage: course.whatsappMessage,
        updatedAt: new Date(),
      })
      .where(eq(packages.id, course.id));
    updated += 1;
    console.log(`[patch] course id=${course.id} price=${course.price} ku=${course.name.ku}`);
  }

  console.log(`Patched ${updated} course package(s).`);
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

export { main as patchCoursePackages };