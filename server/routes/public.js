import { Router } from "express";
import { fetchPublicContent, getStorageMode } from "../db/repository.js";
import { mergeUiLabels } from "../lib/i18n.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ ok: true, service: "orange-tech-api", storage: getStorageMode() });
});

router.get("/content", async (_req, res) => {
  try {
    const snapshot = await fetchPublicContent();
    const { hero, site, services: serviceRows, projects: projectRows, packages: packageRows } =
      snapshot;

    const courses = packageRows.filter((p) => p.kind === "course");
    const pricingPackages = packageRows.filter((p) => p.kind !== "course");

    res.setHeader("Cache-Control", "no-store");
    const translations = mergeUiLabels(hero);
    if (site?.footer) {
      translations.footerTitle = site.footer.title;
      translations.footerBadge = site.footer.badge;
      translations.footerBio = site.footer.bio;
      translations.footerLocation = site.footer.location;
      translations.footerCopyright = site.footer.copyright;
      translations.techStackTitle = site.footer.techStackTitle;
    }

    res.json({
      hero: hero || null,
      site: site || null,
      services: serviceRows,
      projects: projectRows,
      packages: pricingPackages,
      courses,
      translations,
      contact: site
        ? {
            phonePrimary: site.phonePrimary,
            phoneSecondary: site.phoneSecondary,
            phonePaymentRaw: site.phonePaymentRaw,
            whatsappIntl: site.whatsappIntl,
            whatsappUrl: `https://wa.me/${site.whatsappIntl}`,
            telegramUrl: site.telegramUrl,
            telUrl: `tel:+${site.whatsappIntl}`,
          }
        : null,
      storage: getStorageMode(),
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("GET /api/public/content", err);
    res.status(500).json({ error: "Failed to load site content" });
  }
});

export default router;