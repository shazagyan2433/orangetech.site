/**
 * Trust manifesto — staggered scroll reveal from static section root (no transform on measure target).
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

const TRUST_FROM = "start 85%";
const TRUST_TO = "center 45%";
const Y_START = 30;

function ensureTrustMotionShell(node) {
  if (!node || node.dataset.trustMotion === "1") {
    return node?.querySelector(":scope > .trust-reveal-motion");
  }
  const inlineHost = /^(H[1-6]|P|LI)$/i.test(node.tagName);
  const motion = document.createElement(inlineHost ? "span" : "div");
  motion.className = inlineHost ? "trust-reveal-motion trust-reveal-motion--block" : "trust-reveal-motion";
  while (node.firstChild) motion.appendChild(node.firstChild);
  node.appendChild(motion);
  node.dataset.trustMotion = "1";
  return motion;
}

function bandForIndex(i, total) {
  const span = 0.72 / Math.max(total, 1);
  const a = 0.06 + i * span * 0.92;
  const b = Math.min(1, a + span * 0.55);
  return { a, b };
}

function initTrustManifestReveal() {
  const section = document.getElementById("services-trust-manifest");
  if (!section) return;

  const targets = [...section.querySelectorAll("[data-trust-reveal]")];
  if (!targets.length) return;

  if (document.documentElement.dataset.trustManifestReveal === "1") {
    targets.forEach(ensureTrustMotionShell);
    window.__trustManifestKick?.();
    return;
  }
  document.documentElement.dataset.trustManifestReveal = "1";

  const motions = targets.map((node) => {
    ensureTrustMotionShell(node);
    return {
      node,
      op: createSpring(0),
      y: createSpring(Y_START),
    };
  });

  let raf = 0;
  let last = performance.now();

  function paintTargets() {
    const p = viewProgress(section, TRUST_FROM, TRUST_TO);
    motions.forEach((item, i) => {
      const { a, b } = bandForIndex(i, motions.length);
      const u = clamp((p - a) / (b - a), 0, 1);
      item.op.set(u);
      item.y.set(lerp(Y_START, 0, u));
    });
  }

  function paintLayers() {
    motions.forEach((item) => {
      const layer = item.node.querySelector(":scope > .trust-reveal-motion");
      if (!layer) return;
      layer.style.opacity = item.op.get().toFixed(3);
      layer.style.transform = `translate3d(0, ${item.y.get().toFixed(2)}px, 0)`;
    });
  }

  function tick(now) {
    const dt = Math.min(0.033, (now - last) / 1000) || 0.016;
    last = now;
    paintTargets();
    motions.forEach((item) => {
      item.op.step(dt);
      item.y.step(dt);
    });
    paintLayers();
    const settled = motions.every((item) => item.op.settled() && item.y.settled());
    raf = settled ? 0 : requestAnimationFrame(tick);
  }

  function kick() {
    paintTargets();
    if (!raf) raf = requestAnimationFrame(tick);
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    motions.forEach((item) => {
      item.op.snap();
      item.y.snap();
      const layer = item.node.querySelector(":scope > .trust-reveal-motion");
      if (layer) {
        layer.style.opacity = "1";
        layer.style.transform = "none";
      }
    });
    return;
  }

  window.__trustManifestKick = kick;
  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick, { passive: true });
  kick();
}

export { initTrustManifestReveal };