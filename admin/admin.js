const API = "/api/admin";
const LOCALES = ["ku", "ar", "en"];

const app = document.getElementById("admin-app");
let activeSection = "hero";
let editLang = "ku";

function route() {
  const path = location.pathname.replace(/\/$/, "");
  if (path === "/admin/login") return renderLogin();
  if (path === "/admin/dashboard") return bootstrapDashboard();
  location.replace("/admin/login");
}

function toast(msg) {
  let el = document.getElementById("admin-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "admin-toast";
    el.className = "admin-toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2400);
}

async function api(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json() : null;
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}

function i18nFields(prefix, value = { ku: "", ar: "", en: "" }) {
  return LOCALES.map(
    (loc) => `
    <div class="admin-field" data-lang-field="${prefix}-${loc}" style="${loc === editLang ? "" : "display:none"}">
      <label>${prefix} (${loc})</label>
      <input type="text" data-i18n-key="${prefix}" data-i18n-loc="${loc}" value="${escapeHtml(value[loc] || "")}" />
    </div>`
  ).join("");
}

function pickLang(obj, loc) {
  return obj?.[loc] ?? obj?.en ?? "";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
}

function readI18nFromForm(container, key) {
  const out = { ku: "", ar: "", en: "" };
  container.querySelectorAll(`[data-i18n-key="${key}"]`).forEach((input) => {
    out[input.dataset.i18nLoc] = input.value;
  });
  return out;
}

function langTabsHtml() {
  return `<div class="admin-lang-tabs">
    ${LOCALES.map(
      (l) => `<button type="button" class="${l === editLang ? "active" : ""}" data-set-lang="${l}">${l.toUpperCase()}</button>`
    ).join("")}
  </div>`;
}

function bindLangTabs(container) {
  container.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      editLang = btn.dataset.setLang;
      container.querySelectorAll("[data-lang-field]").forEach((el) => {
        const loc = el.dataset.langField.split("-").pop();
        el.style.display = loc === editLang ? "" : "none";
      });
      container.querySelectorAll("[data-set-lang]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });
}

async function renderLogin() {
  app.innerHTML = `
    <div class="admin-login">
      <div class="admin-card">
        <div class="admin-brand">
          <img class="admin-logo" src="/assets/logo.jpg" alt="Orange Tech" />
          <h1>Orange Tech Admin</h1>
          <p>بەڕێوەبردنی ناوەڕۆکی orangetech.site</p>
        </div>
        <p class="admin-error" id="login-error" hidden></p>
        <form id="login-form">
          <div class="admin-field">
            <label>ناوی بەکارهێنەر</label>
            <input name="username" required autocomplete="username" />
          </div>
          <div class="admin-field">
            <label>وشەی نهێنی</label>
            <input name="password" type="password" required autocomplete="current-password" />
          </div>
          <button class="admin-btn admin-btn--primary" type="submit">چوونە ژوورەوە</button>
        </form>
      </div>
    </div>`;

  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const err = document.getElementById("login-error");
    err.hidden = true;
    try {
      await api("/login", {
        method: "POST",
        body: JSON.stringify({
          username: fd.get("username"),
          password: fd.get("password"),
        }),
      });
      location.href = "/admin/dashboard";
    } catch (ex) {
      err.textContent = ex.message;
      err.hidden = false;
    }
  });
}

async function bootstrapDashboard() {
  try {
  const me = await fetch(`${API}/me`, { credentials: "include" });
  const data = await me.json();
  if (!data.authenticated) {
    location.replace("/admin/login");
    return;
  }
  } catch {
    location.replace("/admin/login");
    return;
  }

  app.innerHTML = `
    <div class="admin-layout">
      <aside class="admin-sidebar">
        <div class="admin-brand">
          <img class="admin-logo" src="/assets/logo.jpg" alt="" />
          <h1>Orange Tech</h1>
          <p class="admin-muted">Admin Panel</p>
        </div>
        <nav class="admin-nav" id="admin-nav">
          <button data-section="hero" class="active">سەرەکی (Hero)</button>
          <button data-section="services">خزمەتگوزارییەکان</button>
          <button data-section="projects">پڕۆژەکان / ئەنجامەکان</button>
          <button data-section="packages">کۆرس & پاکێج</button>
          <button data-section="site">ڕێکخستنی ماڵپەڕ</button>
        </nav>
        <button class="admin-btn admin-btn--ghost" id="btn-logout" type="button">چوونە دەرەوە</button>
      </aside>
      <main class="admin-main">
        <div class="admin-topbar">
          <h2 id="section-title">سەرەکی</h2>
          <a class="admin-btn admin-btn--ghost" href="/" target="_blank" rel="noopener">کۆکردنەوەی ماڵپەڕ</a>
        </div>
        <div id="section-root"></div>
      </main>
    </div>`;

  document.getElementById("btn-logout").addEventListener("click", async () => {
    await api("/logout", { method: "POST" });
    location.href = "/admin/login";
  });

  document.getElementById("admin-nav").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-section]");
    if (!btn) return;
    activeSection = btn.dataset.section;
    document.querySelectorAll("#admin-nav button").forEach((b) => b.classList.toggle("active", b === btn));
    const titles = {
      hero: "سەرەکی (Hero)",
      services: "خزمەتگوزارییەکان",
      projects: "پڕۆژەکان / ئەنجامەکان",
      packages: "کۆرس & پاکێج",
      site: "ڕێکخستنی ماڵپەڕ",
    };
    document.getElementById("section-title").textContent = titles[activeSection] || activeSection;
    renderSection();
  });

  renderSection();
}

async function renderSection() {
  const root = document.getElementById("section-root");
  root.innerHTML = `<p class="admin-muted">بارکردن...</p>`;
  try {
    if (activeSection === "hero") await renderHero(root);
    if (activeSection === "services") await renderCrudList(root, "services", renderServiceForm);
    if (activeSection === "projects") await renderCrudList(root, "projects", renderProjectForm);
    if (activeSection === "packages") await renderCrudList(root, "packages", renderPackageForm);
    if (activeSection === "site") await renderSite(root);
  } catch (err) {
    root.innerHTML = `<p class="admin-error">${escapeHtml(err.message)}</p>`;
  }
}

async function renderHero(root) {
  const hero = await api("/hero-settings");
  if (!hero) {
    root.innerHTML = "<p>هیچ داتایەک نییە.</p>";
    return;
  }

  root.innerHTML = `
    <div class="admin-card admin-grid">
      ${langTabsHtml()}
      <div class="admin-field">
        <label>وێنەی پرۆفایل (URL)</label>
        <input id="hero-avatar" value="${escapeHtml(hero.avatarUrl || "")}" />
      </div>
      ${i18nFields("ناونیشان", hero.title)}
      ${i18nFields("ژێرناونیشان", hero.subtitle)}
      ${i18nFields("دۆخ", hero.statusText)}
      <button class="admin-btn admin-btn--primary" id="save-hero" type="button">پاشەکەوتکردن</button>
    </div>`;
  bindLangTabs(root);

  document.getElementById("save-hero").addEventListener("click", async () => {
    const payload = {
      ...hero,
      avatarUrl: document.getElementById("hero-avatar").value,
      title: readI18nFromForm(root, "ناونیشان"),
      subtitle: readI18nFromForm(root, "ژێرناونیشان"),
      statusText: readI18nFromForm(root, "دۆخ"),
    };
    await api("/hero-settings", { method: "PUT", body: JSON.stringify(payload) });
    toast("Hero پاشەکەوتکرا — ماڵپەڕەکە ئێستا نوێ دەبێتەوە");
  });
}

async function renderCrudList(root, resource, formRenderer) {
  const items = await api(`/${resource}`);
  root.innerHTML = `
    <div class="admin-actions-row">
      <button class="admin-btn admin-btn--primary" type="button" id="add-item">زیادکردنی نوێ</button>
    </div>
    <div class="admin-grid" style="margin-top:1rem" id="items-list"></div>`;

  const list = document.getElementById("items-list");
  const paint = () => {
    list.innerHTML = items
      .map((item, idx) => {
        const title =
          item.title?.ku || item.name?.ku || item.caption?.ku || item.label?.ku || `#${item.id}`;
        return `<article class="admin-entity" data-id="${item.id}">
          <div class="admin-entity-head">
            <h3>${escapeHtml(title)}</h3>
            <div class="admin-reorder">
              <button class="admin-btn admin-btn--ghost" data-move="up" data-id="${item.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
              <button class="admin-btn admin-btn--ghost" data-move="down" data-id="${item.id}" ${idx === items.length - 1 ? "disabled" : ""}>↓</button>
            </div>
          </div>
          <div class="entity-form" data-entity-id="${item.id}"></div>
        </article>`;
      })
      .join("");

    list.querySelectorAll(".entity-form").forEach((el) => {
      const id = Number(el.dataset.entityId);
      const item = items.find((x) => x.id === id);
      formRenderer(el, item, async (updated) => {
        const row = await api(`/${resource}/${id}`, { method: "PUT", body: JSON.stringify(updated) });
        Object.assign(item, row);
        toast("پاشەکەوتکرا");
      }, async () => {
        await api(`/${resource}/${id}`, { method: "DELETE" });
        items.splice(
          items.findIndex((x) => x.id === id),
          1
        );
        paint();
        toast("سڕایەوە");
      });
    });

    list.querySelectorAll("[data-move]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = Number(btn.dataset.id);
        const index = items.findIndex((x) => x.id === id);
        const swap = btn.dataset.move === "up" ? index - 1 : index + 1;
        if (swap < 0 || swap >= items.length) return;
        [items[index], items[swap]] = [items[swap], items[index]];
        await api(`/${resource}/reorder`, {
          method: "POST",
          body: JSON.stringify({ orderedIds: items.map((x) => x.id) }),
        });
        paint();
      });
    });
  };

  paint();

  document.getElementById("add-item").addEventListener("click", async () => {
    const blank =
      resource === "services"
        ? {
            iconName: "layers",
            label: { ku: "", ar: "", en: "" },
            title: { ku: "", ar: "", en: "" },
            description: { ku: "", ar: "", en: "" },
            featureBullets: [],
            highlight: { icon: "zap", color: "orange", text: { ku: "", ar: "", en: "" } },
            whatsappMessage: { ku: "", ar: "", en: "" },
            ctaLabel: { ku: "داواکردنی خزمەتگوزاری", ar: "طلب الخدمة", en: "Request Service" },
          }
        : resource === "projects"
          ? {
              title: { ku: "", ar: "", en: "" },
              description: { ku: "", ar: "", en: "" },
              caption: { ku: "", ar: "", en: "" },
              imageUrl: "assets/feedback/placeholder.svg",
              category: "campaign",
              liveUrl: "",
            }
          : {
              kind: "course",
              name: { ku: "", ar: "", en: "" },
              description: { ku: "", ar: "", en: "" },
              badgeText: { ku: "", ar: "", en: "" },
              price: null,
              currency: "IQD",
              features: [],
              featureTags: [],
              isPopular: false,
              iconName: "cpu",
              bannerUrl: "",
              whatsappMessage: { ku: "", ar: "", en: "" },
            };
    const row = await api(`/${resource}`, { method: "POST", body: JSON.stringify(blank) });
    items.push(row);
    paint();
  });
}

function renderServiceForm(container, item, onSave, onDelete) {
  container.innerHTML = `
    ${langTabsHtml()}
    <div class="admin-field"><label>Icon (Lucide)</label><input data-f="iconName" value="${escapeHtml(item.iconName || "")}" /></div>
      ${i18nFields("Label", item.label)}
      ${i18nFields("Title", item.title)}
      ${i18nFields("Description", item.description)}
      <div class="admin-field"><label>Feature bullets (comma-separated)</label><input data-f="featureBullets" value="${escapeHtml((item.featureBullets || []).join(", "))}" /></div>
    <div class="admin-actions-row">
      <button class="admin-btn admin-btn--primary" type="button" data-action="save">پاشەکەوت</button>
      <button class="admin-btn admin-btn--danger" type="button" data-action="delete">سڕینەوە</button>
    </div>`;
  bindLangTabs(container);
  container.querySelector("[data-action=save]").addEventListener("click", () => {
    onSave({
      ...item,
      iconName: container.querySelector('[data-f="iconName"]').value,
      label: readI18nFromForm(container, "Label"),
      title: readI18nFromForm(container, "Title"),
      description: readI18nFromForm(container, "Description"),
      featureBullets: container
        .querySelector('[data-f="featureBullets"]')
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });
  });
  container.querySelector("[data-action=delete]").addEventListener("click", onDelete);
}

function renderProjectForm(container, item, onSave, onDelete) {
  container.innerHTML = `
    ${langTabsHtml()}
    ${i18nFields("Caption", item.caption || item.title)}
    <div class="admin-field">
      <label>Image URL</label>
      <input data-f="imageUrl" value="${escapeHtml(item.imageUrl || "")}" />
    </div>
    <div class="admin-field">
      <label>وێنەی نوێ (Upload)</label>
      <input type="file" accept="image/*" data-f="upload" />
    </div>
    <div class="admin-actions-row">
      <button class="admin-btn admin-btn--primary" type="button" data-action="save">پاشەکەوت</button>
      <button class="admin-btn admin-btn--danger" type="button" data-action="delete">سڕینەوە</button>
    </div>`;
  bindLangTabs(container);

  const upload = container.querySelector('[data-f="upload"]');
  upload?.addEventListener("change", async () => {
    const file = upload.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("image", file);
    const res = await fetch(`${API}/upload`, { method: "POST", body: fd, credentials: "include" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    container.querySelector('[data-f="imageUrl"]').value = data.url;
    toast("وێنە بارکرا");
  });

  container.querySelector("[data-action=save]").addEventListener("click", () => {
    const caption = readI18nFromForm(container, "Caption");
    onSave({
      ...item,
      caption,
      title: caption,
      imageUrl: container.querySelector('[data-f="imageUrl"]').value,
    });
  });
  container.querySelector("[data-action=delete]").addEventListener("click", onDelete);
}

function renderPackageForm(container, item, onSave, onDelete) {
  container.innerHTML = `
    ${langTabsHtml()}
    <div class="admin-field">
      <label>جۆر</label>
      <select data-f="kind">
        <option value="course" ${item.kind === "course" ? "selected" : ""}>کۆرس</option>
        <option value="service_package" ${item.kind === "service_package" ? "selected" : ""}>پاکێجی خزمەتگوزاری</option>
      </select>
    </div>
    ${i18nFields("Name", item.name)}
    <div class="admin-field"><label>Banner URL</label><input data-f="bannerUrl" value="${escapeHtml(item.bannerUrl || "")}" /></div>
    <div class="admin-field"><label>نرخ (بەتاڵ = پەیوەندی)</label><input data-f="price" value="${item.price ?? ""}" /></div>
    <label><input type="checkbox" data-f="isPopular" ${item.isPopular ? "checked" : ""} /> Popular</label>
    <div class="admin-actions-row">
      <button class="admin-btn admin-btn--primary" type="button" data-action="save">پاشەکەوت</button>
      <button class="admin-btn admin-btn--danger" type="button" data-action="delete">سڕینەوە</button>
    </div>`;
  bindLangTabs(container);
  container.querySelector("[data-action=save]").addEventListener("click", () => {
    const priceVal = container.querySelector('[data-f="price"]').value;
    onSave({
      ...item,
      kind: container.querySelector('[data-f="kind"]').value,
      name: readI18nFromForm(container, "Name"),
      bannerUrl: container.querySelector('[data-f="bannerUrl"]').value,
      price: priceVal === "" ? null : priceVal,
      isPopular: container.querySelector('[data-f="isPopular"]').checked,
    });
  });
  container.querySelector("[data-action=delete]").addEventListener("click", onDelete);
}

async function renderSite(root) {
  const site = await api("/site-settings");
  if (!site) {
    root.innerHTML = "<p>ڕێکخستنەکان بەردەست نین.</p>";
    return;
  }
  root.innerHTML = `
    <div class="admin-card admin-grid">
      <div class="admin-field"><label>تەلەفۆن ١</label><input id="phone1" value="${escapeHtml(site.phonePrimary)}" /></div>
      <div class="admin-field"><label>تەلەفۆن ٢</label><input id="phone2" value="${escapeHtml(site.phoneSecondary)}" /></div>
      <div class="admin-field"><label>WhatsApp (intl)</label><input id="wa" value="${escapeHtml(site.whatsappIntl)}" /></div>
      <div class="admin-field"><label>TikTok URL</label><input id="tiktok" value="${escapeHtml(site.socialLinks?.tiktok?.url || "")}" /></div>
      <div class="admin-field"><label>Instagram URL</label><input id="instagram" value="${escapeHtml(site.socialLinks?.instagram?.url || "")}" /></div>
      <div class="admin-field"><label>Snapchat URL</label><input id="snap" value="${escapeHtml(site.socialLinks?.snapchat?.url || "")}" /></div>
      <div class="admin-field"><label>Facebook Page</label><input id="fb" value="${escapeHtml(site.socialLinks?.facebookPage?.url || "")}" /></div>
      ${langTabsHtml()}
      ${i18nFields("Footer", site.footer?.copyright)}
      <button class="admin-btn admin-btn--primary" id="save-site" type="button">پاشەکەوتکردن</button>
    </div>`;
  bindLangTabs(root);
  document.getElementById("save-site").addEventListener("click", async () => {
    const payload = {
      ...site,
      phonePrimary: document.getElementById("phone1").value,
      phoneSecondary: document.getElementById("phone2").value,
      whatsappIntl: document.getElementById("wa").value,
      socialLinks: {
        ...site.socialLinks,
        tiktok: { ...site.socialLinks.tiktok, url: document.getElementById("tiktok").value },
        instagram: { ...(site.socialLinks?.instagram || {}), url: document.getElementById("instagram").value },
        snapchat: { ...site.socialLinks.snapchat, url: document.getElementById("snap").value },
        facebookPage: { ...site.socialLinks.facebookPage, url: document.getElementById("fb").value },
      },
      footer: {
        ...site.footer,
        copyright: readI18nFromForm(root, "Footer"),
      },
    };
    await api("/site-settings", { method: "PUT", body: JSON.stringify(payload) });
    toast("ڕێکخستنەکان پاشەکەوتکران");
  });
}

route();
window.addEventListener("popstate", route);