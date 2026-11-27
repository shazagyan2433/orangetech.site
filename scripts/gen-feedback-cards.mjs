import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const cards = [
  ["0", "galleryIntro", "assets/feedback/feedback-7.jpg"],
  ["1", "gallery1", "assets/feedback/feedback-1.jpg"],
  ["2", "gallery2", "assets/feedback/feedback-2.jpg"],
  ["3", "gallery3", "assets/feedback/feedback-3.jpg"],
  ["4", "gallery4", "assets/feedback/feedback-4.jpg"],
  ["5", "gallery5", "assets/feedback/feedback-5.jpg"],
  ["6", "gallery6", "assets/feedback/feedback-6.jpg"],
  ["7", "gallery7", "assets/feedback/feedback-intro.jpg"],
  ["8", "gallery8", "assets/feedback/feedback-8.jpg"],
  ["9", "gallery9", "assets/feedback/feedback-9.jpg"],
];

function card(i, k, src) {
  return `            <div class="feedback-card-clean feedback-stage-card group" data-feedback-index="${i}" data-i18n-caption="${k}" role="button" tabindex="0">
              <div class="proof-card-visual">
                <img src="${src}" alt="" loading="lazy" decoding="async" data-full-src="${src}" />
                <span class="proof-zoom-badge"><i data-lucide="maximize-2" class="w-3.5 h-3.5"></i><span data-i18n="galleryZoom">گەورەکردن</span></span>
                <span class="proof-verified-badge"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i><span data-i18n="proofVerified">ئەنجامی سەلمێنراو</span></span>
              </div>
              <div class="proof-card-footer-minimal">
                <span class="proof-meta-pill" data-i18n="proofMetaTag">Instagram & Facebook</span>
                <p class="proof-card-title feedback-caption" data-i18n="${k}">ئەنجامی سپۆنسەر</p>
              </div>
            </div>`;
}

const out = cards.map((c) => card(...c)).join("\n\n");
const __dirname = path.dirname(fileURLToPath(import.meta.url));
fs.writeFileSync(path.join(__dirname, "feedback-cards-snippet.txt"), out, "utf8");
console.log(out);