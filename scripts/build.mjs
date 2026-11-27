import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

const SITE_URL = (process.env.SITE_URL || process.env.CF_PAGES_URL || "").replace(/\/$/, "");

/** Layers merged into dist/style.css (order matters). */
const EXTRA_STYLE_LAYERS = ["payments-sequential-reveal.css"];

const ROOT_SOURCE_SCRIPTS = [
  "script.js",
  "scroll-linked.js",
  "services-sequential-reveal.js",
  "payments-sequential-reveal.js",
  "trust-manifest-reveal.js",
];

const STYLE_HREF_RE = /<link\s+rel="stylesheet"\s+href="styles\/([^"]+)"\s*\/?>/gi;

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

async function readRootIndexHtml() {
  return fs.readFile(path.join(root, "index.html"), "utf8");
}

function extractStyleLayersFromIndex(html) {
  const layers = [];
  const seen = new Set();
  let match;
  const re = new RegExp(STYLE_HREF_RE.source, "gi");
  while ((match = re.exec(html))) {
    const file = match[1];
    if (!seen.has(file)) {
      seen.add(file);
      layers.push(file);
    }
  }
  for (const file of EXTRA_STYLE_LAYERS) {
    if (!seen.has(file)) layers.push(file);
  }
  return layers;
}

async function minifyStyleCss(layers) {
  const postcss = (await import("postcss")).default;
  const cssnano = (await import("cssnano")).default;
  const autoprefixer = (await import("autoprefixer")).default;

  let input = await fs.readFile(path.join(root, "style.css"), "utf8");
  for (const file of layers) {
    const layerPath = path.join(root, "styles", file);
    try {
      const chunk = await fs.readFile(layerPath, "utf8");
      input = `${input}\n/* --- ${file} --- */\n${chunk}`;
    } catch {
      console.warn(`[build] WARNING: missing style layer styles/${file}`);
    }
  }

  for (const img of [
    "feedback-1.jpg",
    "feedback-2.jpg",
    "feedback-3.jpg",
    "feedback-4.jpg",
    "feedback-5.jpg",
    "feedback-6.jpg",
    "feedback-7.jpg",
    "feedback-8.jpg",
    "feedback-9.jpg",
    "feedback-10.jpg",
    "feedback-intro.jpg",
    "placeholder.svg",
  ]) {
    try {
      await fs.access(path.join(root, "assets", "feedback", img));
    } catch {
      console.warn(`[build] WARNING: missing campaign asset assets/feedback/${img}`);
    }
  }

  const result = await postcss([autoprefixer, cssnano({ preset: "default" })]).process(input, {
    from: path.join(root, "style.css"),
  });
  await fs.writeFile(path.join(dist, "style.css"), result.css);
  console.log(`[build] style.css ← style.css + ${layers.length} layer(s)`);
}

async function buildScript() {
  const esbuild = await import("esbuild");
  await esbuild.build({
    entryPoints: [path.join(root, "script.js")],
    outfile: path.join(dist, "script.js"),
    bundle: true,
    minify: true,
    format: "iife",
    target: ["es2020"],
    legalComments: "none",
  });
  console.log("[build] script.js bundled (scroll-linked, services/payments seq, trust manifest)");
}

function patchIndexHtml(html) {
  let out = html;

  out = out.replace(
    /<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>\s*<script>[\s\S]*?<\/script>\s*/m,
    '<link rel="stylesheet" href="./tailwind.css" />\n  '
  );

  out = out.replace(
    /<script src="https:\/\/unpkg\.com\/lucide@latest\/dist\/umd\/lucide\.min\.js" defer><\/script>/,
    '<script src="./assets/vendor/lucide.min.js" defer></script>'
  );

  out = out.replace(/\s*<link rel="stylesheet" href="styles\/[^"]+"\s*\/?>\s*/gi, "\n");

  out = out.replace('href="style.css"', 'href="./style.css"');
  out = out.replace('src="script.js"', 'src="./script.js"');

  if (SITE_URL) {
    const ogImage = `${SITE_URL}/assets/logo.jpg`;
    out = out.replace(/content="assets\/logo\.jpg"/g, `content="${ogImage}"`);
    out = out.replace('content="/"', `content="${SITE_URL}/"`);
  }

  return out;
}

async function buildIndex() {
  const html = await readRootIndexHtml();
  await fs.writeFile(path.join(dist, "index.html"), patchIndexHtml(html));
}

async function copyAssets() {
  await copyDir(path.join(root, "assets"), path.join(dist, "assets"));
  await fs.mkdir(path.join(dist, "assets", "vendor"), { recursive: true });
  await fs.copyFile(
    path.join(root, "node_modules", "lucide", "dist", "umd", "lucide.min.js"),
    path.join(dist, "assets", "vendor", "lucide.min.js")
  );
}

async function copyStylesFolder() {
  await copyDir(path.join(root, "styles"), path.join(dist, "styles"));
  console.log("[build] copied styles/ → dist/styles/");
}

async function copyRootSourceScripts() {
  const dest = path.join(dist, "source");
  await fs.mkdir(dest, { recursive: true });
  for (const file of ROOT_SOURCE_SCRIPTS) {
    const from = path.join(root, file);
    try {
      await fs.copyFile(from, path.join(dest, file));
    } catch {
      console.warn(`[build] WARNING: missing root script ${file}`);
    }
  }
  console.log(`[build] copied ${ROOT_SOURCE_SCRIPTS.length} source scripts → dist/source/`);
}

async function copyAdmin() {
  const adminSrc = path.join(root, "admin");
  try {
    await fs.access(adminSrc);
    await copyDir(adminSrc, path.join(dist, "admin"));
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
}

async function copyPublic() {
  const publicDir = path.join(root, "public");
  try {
    const entries = await fs.readdir(publicDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      await fs.copyFile(path.join(publicDir, entry.name), path.join(dist, entry.name));
    }
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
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

async function verifyDist(indexHtml) {
  const patched = patchIndexHtml(indexHtml);
  const refs = assetRefsFromHtml(patched).filter(
    (r) =>
      !r.startsWith("http") &&
      !r.startsWith("//") &&
      !r.includes("fonts.googleapis")
  );

  const missing = [];
  for (const ref of refs) {
    const normalized = ref.replace(/^\.\//, "");
    const target = path.join(dist, normalized);
    try {
      await fs.access(target);
    } catch {
      missing.push(normalized);
    }
  }

  const requiredDirs = ["styles", "assets", "source"];
  for (const dir of requiredDirs) {
    try {
      await fs.access(path.join(dist, dir));
    } catch {
      missing.push(`${dir}/ (directory)`);
    }
  }

  for (const file of ROOT_SOURCE_SCRIPTS) {
    const p = path.join(dist, "source", file);
    try {
      await fs.access(p);
    } catch {
      missing.push(`source/${file}`);
    }
  }

  if (missing.length) {
    console.error("[build] VERIFY FAILED — missing in dist/:\n  " + missing.join("\n  "));
    process.exit(1);
  }
  console.log("[build] verify OK — index.html assets + styles/ + source/ present");
}

async function main() {
  console.log("Building Orange Tech for production → dist/");
  const indexHtml = await readRootIndexHtml();
  const styleLayers = extractStyleLayersFromIndex(indexHtml);

  await rmDist();

  execSync("npx tailwindcss -i ./styles/tailwind.css -o ./dist/tailwind.css --minify", {
    cwd: root,
    stdio: "inherit",
  });

  await minifyStyleCss(styleLayers);
  await buildScript();
  await copyAssets();
  await copyStylesFolder();
  await copyRootSourceScripts();
  await buildIndex();
  await copyPublic();
  await copyAdmin();

  await verifyDist(indexHtml);

  console.log("Done. Production bundle is in dist/ — run `npm start` to serve API + site.");
  if (!SITE_URL) {
    console.log(
      "Tip: set SITE_URL when building for absolute Open Graph image URLs (e.g. https://orangetech.site)."
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});