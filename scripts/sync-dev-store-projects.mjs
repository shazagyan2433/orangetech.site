import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createInitialStoreState } from "../server/seed/build-seed-data.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const storePath = path.join(root, "server", "db", "dev-store.json");

const state = JSON.parse(fs.readFileSync(storePath, "utf8"));
const seed = createInitialStoreState();

for (const proj of state.projects || []) {
  const fresh = seed.projects.find((p) => p.id === proj.id);
  if (!fresh) continue;
  proj.title = fresh.title;
  proj.caption = fresh.caption;
  proj.updatedAt = new Date().toISOString();
}

if (state.heroSettings?.uiLabels) {
  const labels = seed.heroSettings.uiLabels;
  for (const key of [
    "sectionFeedbacksSub",
    "galleryIntro",
    "gallery1",
    "gallery2",
    "gallery3",
    "gallery4",
    "gallery5",
    "gallery6",
    "gallery7",
    "gallery8",
    "gallery9",
    "galleryZoom",
    "proofVerified",
    "proofMetaTag",
  ]) {
    if (labels[key]) state.heroSettings.uiLabels[key] = labels[key];
  }
}

fs.writeFileSync(storePath, JSON.stringify(state, null, 2), "utf8");
console.log("Synced project captions in dev-store.json");