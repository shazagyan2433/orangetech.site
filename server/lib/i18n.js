export function pickLocale(value, lang) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    return value[lang] ?? value.en ?? value.ku ?? value.ar ?? "";
  }
  return String(value);
}

export function mergeUiLabels(heroRow) {
  if (!heroRow) return {};
  const merged = { ...(heroRow.uiLabels || {}) };
  const staticKeys = {
    brandSubtitle: heroRow.brandSubtitle,
    heroName: heroRow.title,
    badge: heroRow.subtitle,
    availableStatus: heroRow.statusText,
    availableDot: heroRow.statusDot,
  };
  for (const [key, val] of Object.entries(staticKeys)) {
    if (val) merged[key] = val;
  }
  if (Array.isArray(heroRow.statistics)) {
    heroRow.statistics.forEach((stat, i) => {
      merged[`footerStat${i + 1}`] = stat.text;
    });
  }
  return merged;
}