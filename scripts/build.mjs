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
  let input = await fs.readFile(path.join(root, "style.css"), "utf8");
  try {
    const luxury = await fs.readFile(path.join(root, "styles", "luxury-2026.css"), "utf8");
    input = `${input}\n${luxury}`;
  } catch {
    /* optional layer */
  }
  try {
    const cyberReset = await fs.readFile(path.join(root, "styles", "cyber-bg-reset.css"), "utf8");
    input = `${input}\n${cyberReset}`;
  } catch {
    /* optional layer */
  }
  try {
    const gcore = await fs.readFile(path.join(root, "styles", "gcore-2026.css"), "utf8");
    input = `${input}\n${gcore}`;
  } catch {
    /* optional layer */
  }
  try {
    const scrollBg = await fs.readFile(path.join(root, "styles", "scroll-background.css"), "utf8");
    input = `${input}\n${scrollBg}`;
  } catch {
    /* optional layer */
  }
  try {
    const premium = await fs.readFile(path.join(root, "styles", "futuristic-premium.css"), "utf8");
    input = `${input}\n${premium}`;
  } catch {
    /* optional layer */
  }
  try {
    const mobileBrand = await fs.readFile(path.join(root, "styles", "mobile-brand-hero.css"), "utf8");
    input = `${input}\n${mobileBrand}`;
  } catch {
    /* optional layer */
  }
  try {
    const heroCode = await fs.readFile(path.join(root, "styles", "hero-code-scene.css"), "utf8");
    input = `${input}\n${heroCode}`;
    const heroEcosystem = await fs.readFile(path.join(root, "styles", "hero-ecosystem-strip.css"), "utf8");
    input = `${input}\n${heroEcosystem}`;
  } catch {
    /* optional layer */
  }
  try {
    const mobileResp = await fs.readFile(path.join(root, "styles", "mobile-responsive.css"), "utf8");
    input = `${input}\n${mobileResp}`;
  } catch {
    /* optional layer */
  }
  try {
    const mobileHeroAnim = await fs.readFile(path.join(root, "styles", "mobile-hero-animations.css"), "utf8");
    input = `${input}\n${mobileHeroAnim}`;
  } catch {
    /* optional layer */
  }
  try {
    const desktopHero = await fs.readFile(path.join(root, "styles", "desktop-hero-animations.css"), "utf8");
    input = `${input}\n${desktopHero}`;
  } catch {
    /* optional layer */
  }
  try {
    const logoClean = await fs.readFile(path.join(root, "styles", "logo-clean.css"), "utf8");
    input = `${input}\n${logoClean}`;
  } catch {
    /* optional layer */
  }
  try {
    const typography = await fs.readFile(path.join(root, "styles", "typography-premium.css"), "utf8");
    input = `${input}\n${typography}`;
  } catch {
    /* optional layer */
  }
  try {
    const feedbackModern = await fs.readFile(path.join(root, "styles", "feedback-proof-modern.css"), "utf8");
    input = `${input}\n${feedbackModern}`;
  } catch {
    /* optional layer */
  }
  try {
    const mobileDrawer = await fs.readFile(path.join(root, "styles", "mobile-drawer.css"), "utf8");
    input = `${input}\n${mobileDrawer}`;
  } catch {
    /* optional layer */
  }
  try {
    const modalPortal = await fs.readFile(path.join(root, "styles", "modal-portal.css"), "utf8");
    input = `${input}\n${modalPortal}`;
  } catch {
    /* optional layer */
  }
  try {
    const cardActions = await fs.readFile(path.join(root, "styles", "card-action-buttons.css"), "utf8");
    input = `${input}\n${cardActions}`;
  } catch {
    /* optional layer */
  }
  try {
    const headerHeadroom = await fs.readFile(path.join(root, "styles", "site-header-headroom.css"), "utf8");
    input = `${input}\n${headerHeadroom}`;
  } catch {
    /* optional layer */
  }
  try {
    const servicesTrust = await fs.readFile(path.join(root, "styles", "services-trust-cta.css"), "utf8");
    const servicesSeq = await fs.readFile(path.join(root, "styles", "services-sequential-reveal.css"), "utf8");
    const paymentsSeq = await fs.readFile(path.join(root, "styles", "payments-sequential-reveal.css"), "utf8");
    input = `${input}\n${servicesTrust}\n${servicesSeq}\n${paymentsSeq}`;
  } catch {
    /* optional layer */
  }
  try {
    const scroll3d = await fs.readFile(path.join(root, "styles", "scroll-3d-cards.css"), "utf8");
    input = `${input}\n${scroll3d}`;
  } catch {
    /* optional layer */
  }
  const result = await postcss([autoprefixer, cssnano({ preset: "default" })]).process(input, {
    from: path.join(root, "style.css"),
  });
  await fs.writeFile(path.join(dist, "style.css"), result.css);
}

async function buildScript() {
  await esbuild.build({
    entryPoints: [path.join(root, "script.js")],
    outfile: path.join(dist, "script.js"),
    bundle: true,
    minify: true,
    format: "iife",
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
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/luxury-2026\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/cyber-bg-reset\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/gcore-2026\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/scroll-background\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/futuristic-premium\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/mobile-brand-hero\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/hero-code-scene\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/mobile-responsive\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/mobile-hero-animations\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/desktop-hero-animations\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/logo-clean\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/typography-premium\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/feedback-proof-modern\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/mobile-drawer\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/modal-portal\.css" \/>\s*/,
    "\n  "
  );
  out = out.replace(
    /\s*<link rel="stylesheet" href="styles\/card-action-buttons\.css" \/>\s*/,
    "\n  "
  );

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
  await fs.mkdir(path.join(dist, "styles"), { recursive: true });
  await fs.copyFile(
    path.join(root, "styles", "typography-premium.css"),
    path.join(dist, "styles", "typography-premium.css")
  );
  console.log("Done. Production bundle is in dist/ — run `npm start` to serve API + site.");
  if (!SITE_URL) {
    console.log("Tip: set SITE_URL when building for absolute Open Graph image URLs (e.g. https://orangetech.site).");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
