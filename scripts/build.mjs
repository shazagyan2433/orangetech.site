import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";
import esbuild from "esbuild";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

const SITE_URL = (process.env.SITE_URL || process.env.CF_PAGES_URL || "").replace(/\/$/, "");

const ROOT_SCRIPTS = [
  "script.js",
  "scroll-linked.js",
  "services-sequential-reveal.js",
  "payments-sequential-reveal.js",
  "trust-manifest-reveal.js",
];

async function rmDist() {
  await fs.rm(dist, { recursive: true, force: true });
  await fs.mkdir(dist, { recursive: true });
}

function shouldSkipAsset(name) {
  return name.startsWith("c__") || name.startsWith(".");
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    if (shouldSkipAsset(entry.name)) continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) await copyDir(from, to);
    else await fs.copyFile(from, to);
  }
}

async function copyFileIfExists(from, to) {
  try {
    await fs.mkdir(path.dirname(to), { recursive: true });
    await fs.copyFile(from, to);
    return true;
  } catch {
    return false;
  }
}

/** Production-only: swap Tailwind CDN + Lucide CDN; keep every other link/script path intact. */
function patchIndexHtmlForDist(html) {
  let out = html;

  out = out.replace(
    /<!-- Tailwind CDN for development \(patched to dist\/tailwind\.css in production build\) -->\s*<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>\s*<script>[\s\S]*?<\/script>\s*/m,
    "<!-- Tailwind (compiled for production) -->\n  <link rel=\"stylesheet\" href=\"./tailwind.css\" />\n  "
  );

  out = out.replace(
    /<script src="https:\/\/unpkg\.com\/lucide@latest\/dist\/umd\/lucide\.min\.js" defer><\/script>/,
    '<script src="./assets/vendor/lucide.min.js" defer></script>'
  );

  if (SITE_URL) {
    const ogImage = `${SITE_URL}/assets/logo.jpg`;
    out = out.replace(/content="assets\/logo\.jpg"/g, `content="${ogImage}"`);
    out = out.replace('content="/"', `content="${SITE_URL}/"`);
  }

  return out;
}

async function buildTailwindCss() {
  execSync("npx tailwindcss -i ./styles/tailwind.css -o ./dist/tailwind.css --minify", {
    cwd: root,
    stdio: "inherit",
  });
}

async function buildMotionVendor(targetDir) {
  await fs.mkdir(targetDir, { recursive: true });
  const outFile = path.join(targetDir, "motion.mjs");
  await esbuild.build({
    entryPoints: [path.join(root, "node_modules", "motion", "dist", "es", "index.mjs")],
    outfile: outFile,
    bundle: true,
    format: "esm",
    minify: false,
    legalComments: "none",
  });
  console.log("[build] motion → assets/vendor/motion.mjs");
}

async function copyLucideVendor(targetDir) {
  await fs.mkdir(targetDir, { recursive: true });
  await fs.copyFile(
    path.join(root, "node_modules", "lucide", "dist", "umd", "lucide.min.js"),
    path.join(targetDir, "lucide.min.js")
  );
}

async function copyRootScripts() {
  for (const file of ROOT_SCRIPTS) {
    const from = path.join(root, file);
    const ok = await copyFileIfExists(from, path.join(dist, file));
    if (!ok) console.warn(`[build] WARNING: missing ${file}`);
  }
  console.log(`[build] copied ${ROOT_SCRIPTS.length} ES modules to dist/ (unbundled)`);
}

function assetRefsFromHtml(html) {
  const refs = [];
  const linkRe = /<link[^>]+href="([^"]+)"/gi;
  const scriptRe = /<script[^>]+src="([^"]+)"/gi;
  let m;
  while ((m = linkRe.exec(html))) refs.push(m[1]);
  while ((m = scriptRe.exec(html))) refs.push(m[1]);
  return refs;
}

async function verifyDist(patchedHtml) {
  const refs = assetRefsFromHtml(patchedHtml).filter(
    (r) => !r.startsWith("http") && !r.startsWith("//") && !r.includes("fonts.googleapis")
  );

  const missing = [];
  for (const ref of refs) {
    const normalized = ref.replace(/^\.\//, "");
    try {
      await fs.access(path.join(dist, normalized));
    } catch {
      missing.push(normalized);
    }
  }

  for (const file of ROOT_SCRIPTS) {
    try {
      await fs.access(path.join(dist, file));
    } catch {
      missing.push(file);
    }
  }

  for (const p of ["shared/campaign-proof-records.js", "assets/vendor/motion.mjs", "assets/vendor/lucide.min.js"]) {
    try {
      await fs.access(path.join(dist, p));
    } catch {
      missing.push(p);
    }
  }

  if (missing.length) {
    console.error("[build] VERIFY FAILED — missing in dist/:\n  " + missing.join("\n  "));
    process.exit(1);
  }
  console.log("[build] verify OK — index.html, styles/, assets/, and ES modules present");
}

async function main() {
  console.log("Building Orange Tech for production → dist/ (1:1 mirror, no CSS merge)");
  const indexHtml = await fs.readFile(path.join(root, "index.html"), "utf8");

  await rmDist();

  await buildTailwindCss();

  await copyFileIfExists(path.join(root, "style.css"), path.join(dist, "style.css"));
  await copyDir(path.join(root, "styles"), path.join(dist, "styles"));
  await copyDir(path.join(root, "assets"), path.join(dist, "assets"));
  await copyDir(path.join(root, "shared"), path.join(dist, "shared"));

  const vendorDist = path.join(dist, "assets", "vendor");
  await buildMotionVendor(vendorDist);
  await copyLucideVendor(vendorDist);

  await copyRootScripts();

  const patchedHtml = patchIndexHtmlForDist(indexHtml);
  await fs.writeFile(path.join(dist, "index.html"), patchedHtml);

  const publicDir = path.join(root, "public");
  try {
    const entries = await fs.readdir(publicDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      await fs.copyFile(path.join(publicDir, entry.name), path.join(dist, entry.name));
    }
  } catch {
    /* optional */
  }

  await copyDir(path.join(root, "admin"), path.join(dist, "admin"));

  await verifyDist(patchedHtml);

  const vendorRoot = path.join(root, "assets", "vendor");
  await buildMotionVendor(vendorRoot);
  await copyLucideVendor(vendorRoot);
  console.log("[build] synced assets/vendor for local dev (import map + motion)");

  console.log("Done. dist/ mirrors dev asset paths — run `npm start` to serve.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});