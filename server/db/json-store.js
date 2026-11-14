import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createInitialStoreState } from "../seed/build-seed-data.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORE_PATH =
  process.env.DEV_STORE_PATH || path.join(__dirname, "dev-store.json");

let state = null;

function save() {
  fs.writeFileSync(STORE_PATH, JSON.stringify(state, null, 2), "utf8");
}

function loadFromDisk() {
  if (!fs.existsSync(STORE_PATH)) return null;
  try {
    return JSON.parse(fs.readFileSync(STORE_PATH, "utf8"));
  } catch {
    return null;
  }
}

export function ensureJsonStoreReady() {
  if (state) return state;
  state = loadFromDisk();
  if (!state?.heroSettings) {
    state = createInitialStoreState();
    save();
    console.log(`[json-store] Initialized dev data at ${STORE_PATH}`);
  }
  return state;
}

export function getStorageBackend() {
  return "json";
}

function sortByOrder(rows) {
  return [...rows].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

export function getHeroSettings() {
  ensureJsonStoreReady();
  return state.heroSettings;
}

export function upsertHeroSettings(body) {
  ensureJsonStoreReady();
  state.heroSettings = {
    ...state.heroSettings,
    ...body,
    id: 1,
    updatedAt: new Date().toISOString(),
  };
  save();
  return state.heroSettings;
}

export function getSiteSettings() {
  ensureJsonStoreReady();
  return state.siteSettings;
}

export function upsertSiteSettings(body) {
  ensureJsonStoreReady();
  state.siteSettings = {
    ...state.siteSettings,
    ...body,
    id: 1,
    updatedAt: new Date().toISOString(),
  };
  save();
  return state.siteSettings;
}

function collectionKey(name) {
  return name;
}

export function listCollection(name) {
  ensureJsonStoreReady();
  return sortByOrder(state[collectionKey(name)] || []);
}

export function createInCollection(name, data) {
  ensureJsonStoreReady();
  const key = collectionKey(name);
  const counterKey = name;
  const id = state._counters[counterKey]++;
  const sortOrder =
    data.sortOrder ??
    state[key].reduce((m, row) => Math.max(m, row.sortOrder ?? 0), -1) + 1;
  const row = {
    ...data,
    id,
    sortOrder,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  state[key].push(row);
  save();
  return row;
}

export function updateInCollection(name, id, data) {
  ensureJsonStoreReady();
  const key = collectionKey(name);
  const idx = state[key].findIndex((r) => r.id === id);
  if (idx === -1) return null;
  state[key][idx] = {
    ...state[key][idx],
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  };
  save();
  return state[key][idx];
}

export function deleteFromCollection(name, id) {
  ensureJsonStoreReady();
  const key = collectionKey(name);
  const idx = state[key].findIndex((r) => r.id === id);
  if (idx === -1) return null;
  const [removed] = state[key].splice(idx, 1);
  save();
  return removed;
}

export function reorderCollection(name, orderedIds) {
  ensureJsonStoreReady();
  const key = collectionKey(name);
  orderedIds.forEach((id, index) => {
    const row = state[key].find((r) => r.id === Number(id));
    if (row) {
      row.sortOrder = index;
      row.updatedAt = new Date().toISOString();
    }
  });
  save();
  return sortByOrder(state[key]);
}

export function getPublicSnapshot() {
  ensureJsonStoreReady();
  return {
    hero: state.heroSettings,
    site: state.siteSettings,
    services: sortByOrder(state.services),
    projects: sortByOrder(state.projects),
    packages: sortByOrder(state.packages),
  };
}