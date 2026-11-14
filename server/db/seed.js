import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { count } from "drizzle-orm";
import { db, pool } from "./index.js";
import { heroSettings, services, projects, packages, siteSettings } from "./schema.js";
import { createInitialStoreState } from "../seed/build-seed-data.js";

export async function seedDatabase({ force = false } = {}) {
  if (!db) {
    return { seeded: false, reason: "no_database" };
  }

  const [[heroCount]] = await db.select({ value: count() }).from(heroSettings);

  if (Number(heroCount?.value) > 0 && !force) {
    return { seeded: false, reason: "already_seeded" };
  }

  if (force) {
    await db.delete(packages);
    await db.delete(projects);
    await db.delete(services);
    await db.delete(siteSettings);
    await db.delete(heroSettings);
  }

  const state = createInitialStoreState();
  const { heroSettings: hero, siteSettings: site, services: svc, projects: proj, packages: pkg } =
    state;

  await db.insert(heroSettings).values({
    avatarUrl: hero.avatarUrl,
    brandSubtitle: hero.brandSubtitle,
    title: hero.title,
    subtitle: hero.subtitle,
    statusText: hero.statusText,
    statusDot: hero.statusDot,
    statistics: hero.statistics,
    ctaLinks: hero.ctaLinks,
    uiLabels: hero.uiLabels,
  });

  await db.insert(services).values(
    svc.map(({ id, createdAt, updatedAt, ...row }) => row)
  );

  await db.insert(projects).values(
    proj.map(({ id, createdAt, updatedAt, ...row }) => row)
  );

  await db.insert(packages).values(
    pkg.map(({ id, createdAt, updatedAt, ...row }) => row)
  );

  const { id, updatedAt, ...siteRow } = site;
  await db.insert(siteSettings).values(siteRow);

  return { seeded: true };
}

const isSeedCli =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isSeedCli) {
  seedDatabase()
    .then((result) => {
      console.log("Seed complete:", result);
      return pool?.end();
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}