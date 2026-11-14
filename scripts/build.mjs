import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";
import esbuild from "esbuild";
import postcss from "postcss";
import cssnano from "cssnano";
import autoprefixer from "autoprefixer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

const SITE_URL = (process.env.SITE_URL || process.env.CF_PAGES_URL || "").replace(/\/$/, "");

async function rmDist() {
  await fs.rm(dist, { recursive: true, force: true });
  await fs.mkdir(dist, { recursive: true });
}

async function minifyStyleCss() {
  const input = await fs.readFile(path.join(root, "style.css"), "utf8");
  const result = await postcss([autoprefixer, cssnano({ preset: "default" })]).process(input, {
    from: path.join(root, "style.css"),
  });
  await fs.writeFile(path.join(dist, "style.css"), result.css);
}

async function buildScript() {
  await esbuild.build({
    entryPoints: [path.join(root, "script.js")],
    outfile: path.join(dist, "script.js"),
    bundle: false,
    minify: true,
    target: ["es2020"],
    legalComments: "none",
  });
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
  const html = await fs.readFile(path.join(root, "index.html"), "utf8");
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

async function main() {
  console.log("Building Orange Tech for production → dist/");
  await rmDist();
  execSync("npx tailwindcss -i ./styles/tailwind.css -o ./dist/tailwind.css --minify", {
    cwd: root,
    stdio: "inherit",
  });
  await minifyStyleCss();
  await buildScript();
  await copyAssets();
  await buildIndex();
  await copyPublic();
  await copyAdmin();
  console.log("Done. Production bundle is in dist/ — run `npm start` to serve API + site.");
  if (!SITE_URL) {
    console.log("Tip: set SITE_URL when building for absolute Open Graph image URLs (e.g. https://orangetech.site).");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
