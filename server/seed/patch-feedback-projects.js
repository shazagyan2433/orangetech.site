/**
 * Upserts all campaign proof projects (ids 1–10) into PostgreSQL.
 * Run: npm run db:patch-feedbacks
 */
import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { eq } from "drizzle-orm";
import { db, pool } from "../db/index.js";
import { projects } from "../db/schema.js";
import { CAMPAIGN_PROOF_RECORDS, CAMPAIGN_PROOF_TITLE } from "../../shared/campaign-proof-records.js";

function toRow(record) {
  return {
    sortOrder: record.sortOrder,
    title: record.title,
    description: record.description,
    caption: record.caption,
    imageUrl: record.imageUrl,
    category: record.category,
    liveUrl: record.liveUrl,
    updatedAt: new Date(),
  };
}

async function upsertCampaignProof(record) {
  const payload = toRow(record);
  const [existing] = await db.select({ id: projects.id }).from(projects).where(eq(projects.id, record.id)).limit(1);
  if (existing) {
    await db.update(projects).set(payload).where(eq(projects.id, record.id));
    return "updated";
  }
  await db.insert(projects).values({
    id: record.id,
    ...payload,
    createdAt: new Date(),
  });
  return "inserted";
}

async function syncIdSequence() {
  if (!pool) return;
  await pool.query(`SELECT setval(pg_get_serial_sequence('projects', 'id'), (SELECT COALESCE(MAX(id), 1) FROM projects))`);
}

async function main() {
  if (!db) {
    console.error("No DATABASE_URL — update server/db/dev-store.json instead.");
    process.exit(0);
  }

  let inserted = 0;
  let updated = 0;

  for (const record of CAMPAIGN_PROOF_RECORDS) {
    const action = await upsertCampaignProof(record);
    if (action === "inserted") inserted += 1;
    else updated += 1;
    console.log(`[patch] ${action} project id=${record.id} image=${record.imageUrl} ku=${record.title.ku}`);
  }

  if (pool) {
    await pool.query(
      `UPDATE projects SET
        title = jsonb_set(jsonb_set(jsonb_set(title, '{ku}', $1::jsonb), '{ar}', $2::jsonb), '{en}', $3::jsonb),
        caption = jsonb_set(jsonb_set(jsonb_set(caption, '{ku}', $1::jsonb), '{ar}', $2::jsonb), '{en}', $3::jsonb),
        updated_at = NOW()
       WHERE category = 'campaign'`,
      [
        JSON.stringify(CAMPAIGN_PROOF_TITLE.ku),
        JSON.stringify(CAMPAIGN_PROOF_TITLE.ar),
        JSON.stringify(CAMPAIGN_PROOF_TITLE.en),
      ]
    );
  }

  await syncIdSequence();
  console.log(`Patched campaign proofs: ${inserted} inserted, ${updated} updated (${CAMPAIGN_PROOF_RECORDS.length} total).`);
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