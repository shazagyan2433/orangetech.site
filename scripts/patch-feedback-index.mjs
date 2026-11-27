import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "index.html");
const snippet = fs.readFileSync(path.join(root, "scripts", "feedback-cards-snippet.txt"), "utf8");

let html = fs.readFileSync(htmlPath, "utf8");
html = html.replace(
  /<p class="proof-showcase-hint[\s\S]*?<\/p>\s*/,
  ""
);
html = html.replace(
  /<p class="section-sub" data-i18n="sectionFeedbacksSub">[^<]*<\/p>/,
  '<p class="section-sub" data-i18n="sectionFeedbacksSub">بەڵگەی ڕاستەقینەی سەرکەوتنی کەمپەینەکانمان لە Instagram و Facebook</p>'
);
const start = html.indexOf('<div id="feedback-track"');
const innerStart = html.indexOf(">", start) + 1;
const end = html.indexOf("</div>\n      </div>\n    </section>", innerStart);
if (start < 0 || end < 0) throw new Error("feedback-track markers not found");
const before = html.slice(0, innerStart);
const after = html.slice(end);
html = `${before}\n${snippet}\n        ${after}`;
fs.writeFileSync(htmlPath, html, "utf8");
console.log("Patched index.html feedback cards");