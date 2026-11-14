import path from "node:path";
import fs from "node:fs";
import { Router } from "express";
import multer from "multer";
import {
  requireAdmin,
  signAdminToken,
  setAuthCookie,
  clearAuthCookie,
  verifyAdminCredentials,
  isAuthenticated,
} from "../middleware/auth.js";
import {
  getHeroRow,
  saveHeroRow,
  getSiteRow,
  saveSiteRow,
  listItems,
  createItem,
  updateItem,
  deleteItem,
  reorderItems,
} from "../db/repository.js";

const router = Router();

const uploadsRoot = path.resolve(process.cwd(), "uploads");
fs.mkdirSync(uploadsRoot, { recursive: true });

const storage = multer.diskStorage({
  destination(_req, _file, cb) {
    cb(null, uploadsRoot);
  },
  filename(_req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase() || ".jpg";
    const safe = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    cb(null, safe);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image uploads are allowed"));
    }
    cb(null, true);
  },
});

router.post("/login", (req, res) => {
  const { username, password } = req.body || {};
  if (!verifyAdminCredentials(username, password)) {
    return res.status(401).json({ error: "Invalid username or password" });
  }
  const token = signAdminToken(username);
  setAuthCookie(res, token);
  return res.json({ ok: true, user: username });
});

router.post("/logout", (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get("/me", (req, res) => {
  if (!isAuthenticated(req)) {
    return res.status(401).json({ authenticated: false });
  }
  res.json({ authenticated: true });
});

router.use(requireAdmin);

router.post("/upload", (req, res) => {
  upload.single("image")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || "Upload failed" });
    }
    if (!req.file) {
      return res.status(400).json({ error: "No file provided" });
    }
    const url = `/uploads/${req.file.filename}`;
    res.json({ url, filename: req.file.filename });
  });
});

router.get("/hero-settings", async (_req, res) => {
  res.json(await getHeroRow());
});

router.put("/hero-settings", async (req, res) => {
  res.json(await saveHeroRow(req.body));
});

router.get("/site-settings", async (_req, res) => {
  res.json(await getSiteRow());
});

router.put("/site-settings", async (req, res) => {
  res.json(await saveSiteRow(req.body));
});

function crudRouter(collection) {
  const r = Router();

  r.get("/", async (_req, res) => {
    res.json(await listItems(collection));
  });

  r.post("/", async (req, res) => {
    const row = await createItem(collection, { ...req.body });
    res.status(201).json(row);
  });

  r.put("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const row = await updateItem(collection, id, req.body);
    if (!row) return res.status(404).json({ error: "Not found" });
    res.json(row);
  });

  r.delete("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const row = await deleteItem(collection, id);
    if (!row) return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  });

  r.post("/reorder", async (req, res) => {
    const orderedIds = req.body?.orderedIds;
    if (!Array.isArray(orderedIds)) {
      return res.status(400).json({ error: "orderedIds array required" });
    }
    const rows = await reorderItems(collection, orderedIds);
    res.json(rows);
  });

  return r;
}

router.use("/services", crudRouter("services"));
router.use("/projects", crudRouter("projects"));
router.use("/packages", crudRouter("packages"));

export default router;