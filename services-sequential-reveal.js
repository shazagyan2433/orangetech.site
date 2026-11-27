/**
 * Services cards — diagonal cascade on scroll (static section root, no sticky void).
 */

function clamp(v, a, b) {
  return Math.min(b, Math.max(a, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function edgeValue(edge, length) {
  if (edge === "start") return 0;
  if (edge === "center") return length / 2;
  if (edge === "end") return length;
  if (typeof edge === "number") return edge;
  return 0;
}

function parseScrollOffset(edge, rectHeight, vh) {
  const parts = String(edge).trim().split(/\s+/);
  if (parts.length >= 2 && /%$/.test(parts[1])) {
    return {
      t: edgeValue(parts[0], rectHeight),
      v: vh * (parseFloat(parts[1]) / 100),
    };
  }
  return {
    t: edgeValue(parts[0], rectHeight),
    v: edgeValue(parts[1] || "start", vh),
  };
}

function viewProgress(el, from, to) {
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const fromPt = parseScrollOffset(from, rect.height, vh);
  const toPt = parseScrollOffset(to, rect.height, vh);
  const startDelta = rect.top + fromPt.t - fromPt.v;
  const endDelta = rect.top + toPt.t - toPt.v;
  const range = endDelta - startDelta;
  if (Math.abs(range) < 1) return 0;
  return clamp(-startDelta / range, 0, 1);
}

function createSpring(initial, stiffness = 120, damping = 28, mass = 0.5) {
  let value = initial;
  let velocity = 0;
  let target = initial;
  return {
    set(next) {
      target = next;
    },
    get() {
      return value;
    },
    settled() {
      return Math.abs(target - value) < 0.02 && Math.abs(velocity) < 0.02;
    },
    step(dt) {
      const accel = (stiffness * (target - value) - damping * velocity) / mass;
      velocity += accel * dt;
      value += velocity * dt;
      return value;
    },
    snap() {
      value = target;
      velocity = 0;
    },
  };
}

const SECTION_FROM = "start 88%";
const SECTION_TO = "center 48%";
const CARD_BANDS = [
  { a: 0, b: 0.4 },
  { a: 0.25, b: 0.65 },
  { a: 0.5, b: 0.9 },
];
const Y_START = -45;
const X_START = 24;
const ROT_START = -4;
const OP_START = 0.2;

function bandProgress(p, a, b) {
  if (b <= a) return 0;
  return clamp((p - a) / (b - a), 0, 1);
}

function ensureRevealLayer(card) {
  if (!card) return null;
  if (card.dataset.seqReveal === "1") {
    return card.querySelector(":scope > .service-seq-reveal");
  }
  card.classList.add("is-seq-cascade");
  const layer = document.createElement("div");
  layer.className = "service-seq-reveal";
  while (card.firstChild) layer.appendChild(card.firstChild);
  card.appendChild(layer);
  card.dataset.seqReveal = "1";
  return layer;
}

function getServiceCards() {
  const grid = document.querySelector("#section-services .services-equal-grid");
  if (!grid) return [];
  return [...grid.querySelectorAll(":scope > .service-tech-card")];
}

function initServicesSequentialReveal() {
  const section = document.getElementById("services-cards-showcase");
  if (!section) return;

  const cards = getServiceCards();
  if (!cards.length) return;

  if (document.documentElement.dataset.servicesSeq === "1") {
    cards.forEach((card) => ensureRevealLayer(card));
    window.__servicesSeqKick?.();
    return;
  }
  document.documentElement.dataset.servicesSeq = "1";

  cards.forEach((card) => ensureRevealLayer(card));

  const cardInView = new WeakMap();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        cardInView.set(entry.target, entry.intersectionRatio >= 0.2);
      });
    },
    { threshold: [0, 0.12, 0.2, 0.35, 0.5] }
  );
  cards.forEach((card) => io.observe(card));

  const springs = cards.map(() => ({
    op: createSpring(OP_START),
    y: createSpring(Y_START),
    x: createSpring(X_START),
    rot: createSpring(ROT_START),
  }));

  let raf = 0;
  let last = performance.now();
  const rtl = () => document.documentElement.dir === "rtl";
  const xSign = () => (rtl() ? -1 : 1);

  function blendProgress(i, p, card) {
    let u = bandProgress(p, CARD_BANDS[i].a, CARD_BANDS[i].b);
    if (cardInView.get(card)) u = Math.max(u, 1);
    if (p >= CARD_BANDS[i].b) u = 1;
    return u;
  }

  function paintTargets() {
    const p = viewProgress(section, SECTION_FROM, SECTION_TO);
    cards.forEach((card, i) => {
      const u = blendProgress(i, p, card);
      const spr = springs[i];
      spr.op.set(lerp(OP_START, 1, u));
      spr.y.set(lerp(Y_START, 0, u));
      spr.x.set(lerp(X_START * xSign(), 0, u));
      spr.rot.set(lerp(ROT_START, 0, u));
      card.classList.toggle("is-seq-settled", u >= 0.98);
    });
  }

  function paintLayers() {
    const p = viewProgress(section, SECTION_FROM, SECTION_TO);
    cards.forEach((card, i) => {
      const layer = card.querySelector(":scope > .service-seq-reveal");
      const spr = springs[i];
      if (!layer || !spr) return;
      const u = blendProgress(i, p, card);
      const op = spr.op.get();
      const y = spr.y.get();
      const x = spr.x.get();
      const rot = spr.rot.get();
      const show = u > 0.02 || cardInView.get(card);
      card.style.opacity = show ? "1" : "0";
      card.style.pointerEvents = u > 0.65 ? "auto" : "none";
      layer.style.opacity = op.toFixed(3);
      layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    });
  }

  function tick(now) {
    const dt = Math.min(0.033, (now - last) / 1000) || 0.016;
    last = now;
    paintTargets();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      springs.forEach((s) => {
        s.op.snap();
        s.y.snap();
        s.x.snap();
        s.rot.snap();
      });
    } else {
      springs.forEach((s) => {
        s.op.step(dt);
        s.y.step(dt);
        s.x.step(dt);
        s.rot.step(dt);
      });
    }
    paintLayers();
    const settled = springs.every(
      (s) => s.op.settled() && s.y.settled() && s.x.settled() && s.rot.settled()
    );
    raf = settled ? 0 : requestAnimationFrame(tick);
  }

  function kick() {
    paintTargets();
    if (!raf) raf = requestAnimationFrame(tick);
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cards.forEach((card) => {
      card.style.opacity = "1";
      const layer = card.querySelector(":scope > .service-seq-reveal");
      if (layer) {
        layer.style.opacity = "1";
        layer.style.transform = "none";
      }
      card.classList.add("is-seq-settled");
    });
    return;
  }

  window.__servicesSeqKick = () => {
    getServiceCards().forEach((card) => ensureRevealLayer(card));
    kick();
  };

  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick, { passive: true });
  kick();
}

export { initServicesSequentialReveal, ensureRevealLayer, getServiceCards };