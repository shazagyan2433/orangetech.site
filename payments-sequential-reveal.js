/**
 * Payment QR cards — diagonal cascade (static showcase root, sprung scroll progress).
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

/** Wide bottom-of-page window — static ref only, no transform on this node. */
const SECTION_FROM = "start 100%";
const SECTION_TO = "end 92%";

const SPRING_STIFF = 55;
const SPRING_DAMP = 20;
const SPRING_MASS = 0.8;

const CARD_BANDS = [
  { a: 0, b: 0.42 },
  { a: 0.25, b: 0.68 },
  { a: 0.5, b: 0.92 },
];
const Y_START = -55;
const X_START = 50;
const ROT_START = -6;

function createSpring(initial, stiffness = SPRING_STIFF, damping = SPRING_DAMP, mass = SPRING_MASS) {
  let value = initial;
  let velocity = 0;
  let target = initial;
  return {
    set(next) {
      target = clamp(next, 0, 1);
    },
    get() {
      return value;
    },
    settled() {
      return Math.abs(target - value) < 0.0015 && Math.abs(velocity) < 0.0015;
    },
    step(dt) {
      const accel = (stiffness * (target - value) - damping * velocity) / mass;
      velocity += accel * dt;
      value += velocity * dt;
      value = clamp(value, 0, 1);
      return value;
    },
    snap() {
      value = target;
      velocity = 0;
    },
  };
}

function rawShowcaseProgress(el) {
  let p = viewProgress(el, SECTION_FROM, SECTION_TO);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll > 0 && window.scrollY >= maxScroll - 1) {
    p = 1;
  }
  return p;
}

function bandProgress(p, a, b) {
  if (b <= a) return 0;
  return clamp((p - a) / (b - a), 0, 1);
}

function ensurePaymentRevealLayer(card) {
  if (!card) return null;
  if (card.dataset.paySeqReveal === "1") {
    return card.querySelector(":scope > .payment-seq-reveal");
  }
  card.classList.add("is-pay-cascade");
  const layer = document.createElement("div");
  layer.className = "payment-seq-reveal payment-glass-card__surface";
  while (card.firstChild) layer.appendChild(card.firstChild);
  card.appendChild(layer);
  card.dataset.paySeqReveal = "1";
  return layer;
}

function getPaymentCards() {
  const grid = document.querySelector("#payment-glass-grid");
  if (!grid) return [];
  return [...grid.querySelectorAll(":scope > .payment-glass-card")];
}

function initPaymentsSequentialReveal() {
  const section = document.getElementById("payments-cards-showcase");
  if (!section) return;

  const cards = getPaymentCards();
  if (!cards.length) return;

  if (document.documentElement.dataset.paymentsSeq === "1") {
    cards.forEach((card) => ensurePaymentRevealLayer(card));
    window.__paymentsSeqKick?.();
    return;
  }
  document.documentElement.dataset.paymentsSeq = "1";

  cards.forEach((card) => ensurePaymentRevealLayer(card));

  const smoothProgress = createSpring(0);
  const rtl = () => document.documentElement.dir === "rtl";
  const xSign = () => (rtl() ? -1 : 1);
  const x0 = () => X_START * xSign();

  function cardU(i, sectionP) {
    return bandProgress(sectionP, CARD_BANDS[i].a, CARD_BANDS[i].b);
  }

  function setSpringTarget() {
    smoothProgress.set(rawShowcaseProgress(section));
  }

  function paintLayers(sectionP) {
    cards.forEach((card, i) => {
      const layer = card.querySelector(":scope > .payment-seq-reveal");
      if (!layer) return;
      const u = cardU(i, sectionP);
      const op = lerp(0, 1, u);
      const y = lerp(Y_START, 0, u);
      const x = lerp(x0(), 0, u);
      const rot = lerp(ROT_START, 0, u);
      const show = u > 0.015;
      card.style.opacity = show ? "1" : "0";
      card.style.pointerEvents = u > 0.68 ? "auto" : "none";
      layer.style.opacity = op.toFixed(3);
      layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      card.classList.toggle("is-pay-settled", u >= 0.985);
    });
  }

  let raf = 0;
  let last = performance.now();

  function tick(now) {
    const dt = Math.min(0.033, (now - last) / 1000) || 0.016;
    last = now;
    setSpringTarget();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      smoothProgress.snap();
    } else {
      smoothProgress.step(dt);
    }
    paintLayers(smoothProgress.get());
    raf = smoothProgress.settled() ? 0 : requestAnimationFrame(tick);
  }

  function kick() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSpringTarget();
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cards.forEach((card) => {
      card.style.opacity = "1";
      const layer = card.querySelector(":scope > .payment-seq-reveal");
      if (layer) {
        layer.style.opacity = "1";
        layer.style.transform = "none";
      }
      card.classList.add("is-pay-settled");
    });
    return;
  }

  window.__paymentsSeqKick = () => {
    getPaymentCards().forEach((card) => ensurePaymentRevealLayer(card));
    kick();
  };

  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick, { passive: true });
  kick();
}

export { initPaymentsSequentialReveal, ensurePaymentRevealLayer, getPaymentCards };