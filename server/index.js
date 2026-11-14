import "dotenv/config";
import path from "node:path";
import fs from "node:fs";
import http from "node:http";
import { fileURLToPath } from "node:url";
import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import compression from "compression";
import publicRoutes from "./routes/public.js";
import adminRoutes from "./routes/admin.js";
import { bootstrapStorage } from "./db/repository.js";
import { isAuthenticated } from "./middleware/auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const adminDir = path.join(root, "admin");
const uploadsDir = path.join(root, "uploads");

fs.mkdirSync(uploadsDir, { recursive: true });

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";

const app = express();
app.set("trust proxy", 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);
app.use(compression());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/uploads", express.static(uploadsDir, { maxAge: "7d", immutable: false }));

app.use("/api/public", publicRoutes);
app.use("/api/admin", adminRoutes);

app.get("/admin", (req, res) => {
  if (isAuthenticated(req)) {
    return res.redirect(302, "/admin/dashboard");
  }
  return res.redirect(302, "/admin/login");
});

const adminIndex = path.join(adminDir, "index.html");
app.get(["/admin/login", "/admin/dashboard"], (_req, res) => {
  res.sendFile(adminIndex);
});
app.use("/admin", express.static(adminDir, { index: false }));

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { index: false, maxAge: process.env.NODE_ENV === "production" ? "1h" : 0 }));
  app.get("/index.html", (_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
} else {
  app.use(express.static(root, { index: false }));
}

app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api") || req.path.startsWith("/admin") || req.path.startsWith("/uploads")) {
    return next();
  }
  const file = fs.existsSync(path.join(distDir, "index.html"))
    ? path.join(distDir, "index.html")
    : path.join(root, "index.html");
  if (fs.existsSync(file)) {
    return res.sendFile(file);
  }
  return res.status(404).send("Not found");
});

async function start() {
  await bootstrapStorage();

  const server = http.createServer(app);

  server.listen(PORT, HOST, () => {
    console.log(`Orange Tech server listening on http://${HOST}:${PORT}`);
    if (process.send) {
      process.send("ready");
    }
  });
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});