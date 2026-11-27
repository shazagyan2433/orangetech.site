/**
 * Continuous scroll-linked choreography.
 * Vanilla Motion `scroll()` + spring mapping — same model as
 * framer-motion useScroll / useTransform / useSpring.
 */
import { scroll } from "motion";

function clamp(v, a, b) {
  return Math.min(b, Math.max(a, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function createSpring(initial, stiffness = 170, damping = 26, mass = 1) {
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
      return Math.abs(target - value) < 0.04 && Math.abs(velocity) < 0.04;
    },
    snap() {
      value = target;
      velocity = 0;
      return value;
    },
    step(dt) {
      const accel = (stiffness * (target - value) - damping * velocity) / mass;
      velocity += accel * dt;
      value += velocity * dt;
      return value;
    },
  };
}

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

const CARD_STIFF = 140;
const CARD_DAMP = 24;
const SCROLL_CARD_STIFF = 120;
const SCROLL_CARD_DAMP = 24;
const SCROLL_CARD_MASS = 0.5;
const waveCardSprings = new WeakMap();
const HERO_STATIC_CARD_SEL = ".hero-stat-glass, [data-capability-card]";

function isHeroLockedCard(card) {
  return Boolean(card?.matches?.(HERO_STATIC_CARD_SEL));
}

function releaseScrollMotionShell(card) {
  if (!card?.classList?.contains("scroll-card-shell")) return;
  const motion = card.querySelector(":scope > .scroll-card-motion");
  if (motion) {
    while (motion.firstChild) card.insertBefore(motion.firstChild, motion);
    motion.remove();
  }
  card.classList.remove("scroll-card-shell", "is-card-glide-lit");
  if (!card.classList.contains("service-tech-card")) {
    card.classList.remove("service-spotlight-card");
  }
  delete card.dataset.scrollShell;
  card.style.transform = "";
  card.style.opacity = "";
}

function lockHeroMicroCards() {
  document.querySelectorAll(HERO_STATIC_CARD_SEL).forEach((el) => {
    releaseScrollMotionShell(el);
    el.style.transform = "";
    el.style.opacity = "";
    el.classList.remove("is-card-glide-lit", "is-cap-lit");
  });
  const strip = document.getElementById("hero-ecosystem-strip");
  if (strip) strip.style.removeProperty("--eco-reveal");
}

function ensureScrollMotionShell(card) {
  if (!card || card.dataset.scrollShell === "1") return;
  if (isHeroLockedCard(card)) return;
  if (card.classList.contains("services-trust-panel")) return;
  if (card.classList.contains("service-tech-card")) {
    card.classList.add("service-spotlight-card");
  }
  if (card.querySelector(":scope > .scroll-card-motion")) {
    card.classList.add("scroll-card-shell");
    card.dataset.scrollShell = "1";
    return;
  }
  const motion = document.createElement("div");
  motion.className = "scroll-card-motion";
  while (card.firstChild) motion.appendChild(card.firstChild);
  card.appendChild(motion);
  card.classList.add("scroll-card-shell");
  card.dataset.scrollShell = "1";
}

function releaseLegacyCardShells() {
  document.querySelectorAll(".card-3d-shell").forEach((card) => {
    const inner = card.querySelector(".card-3d-content");
    if (inner) {
      while (inner.firstChild) card.insertBefore(inner.firstChild, inner);
      inner.remove();
    }
    card.classList.remove("card-3d-shell");
    delete card.dataset.card3d;
  });
  document.querySelectorAll(".service-tech-card").forEach((card) => {
    card.style.transform = "";
    card.style.opacity = "";
    card.classList.remove("is-service-spotlight", "is-spatial-spotlight");
  });
}

const CARD_GLIDE_FROM = "start 92%";
const CARD_GLIDE_TO = "end 15%";
const BACKGROUND_SCROLL_STATIC = true;

function scrollCardSpring(card) {
  ensureScrollMotionShell(card);
  if (!waveCardSprings.has(card)) {
    waveCardSprings.set(card, {
      y: createSpring(0, SCROLL_CARD_STIFF, SCROLL_CARD_DAMP, SCROLL_CARD_MASS),
      s: createSpring(1, SCROLL_CARD_STIFF, SCROLL_CARD_DAMP, SCROLL_CARD_MASS),
      rx: createSpring(0, SCROLL_CARD_STIFF, SCROLL_CARD_DAMP, SCROLL_CARD_MASS),
      glow: createSpring(0, SCROLL_CARD_STIFF, SCROLL_CARD_DAMP, SCROLL_CARD_MASS),
    });
  }
  return waveCardSprings.get(card);
}

function glideFromProgress(p) {
  const t = clamp(p, 0, 1);
  if (t <= 0.5) {
    const u = t / 0.5;
    return {
      y: lerp(36, 0, u),
      s: lerp(0.93, 1.03, u),
      rx: lerp(6, 0, u),
      glow: u,
    };
  }
  const u = (t - 0.5) / 0.5;
  return {
    y: lerp(0, -16, u),
    s: lerp(1.03, 0.97, u),
    rx: 0,
    glow: lerp(1, 0, u),
  };
}

function collectGlideCards() {
  return [...document.querySelectorAll(".courses-equal-grid > .course-tech-card, .courses-equal-grid > article")];
}

function releasePaymentGlideShells() {
  document.querySelectorAll("#payment-glass-grid .payment-glass-card").forEach((card) => {
    releaseScrollMotionShell(card);
    card.classList.remove("is-card-glide-lit");
  });
}

function releaseServiceGlideShells() {
  document.querySelectorAll("#section-services .service-tech-card").forEach((card) => {
    releaseScrollMotionShell(card);
    card.classList.remove("is-card-glide-lit");
  });
}

function collectScrollCards() {
  return collectGlideCards();
}

function applyWaveCardTargets(tapScale) {
  collectGlideCards().forEach((card) => {
    const spr = scrollCardSpring(card);
    const p = viewProgress(card, CARD_GLIDE_FROM, CARD_GLIDE_TO);
    const { y, s, rx, glow } = glideFromProgress(p);
    spr.y.set(y);
    spr.s.set(s * tapScale(card));
    spr.rx.set(rx);
    spr.glow.set(glow);
  });
}

function paintWave3DCards() {
  collectGlideCards().forEach((card) => {
    const spr = waveCardSprings.get(card);
    const motion = card.querySelector(":scope > .scroll-card-motion");
    if (!spr || !motion) return;
    const y = spr.y.get();
    const sc = spr.s.get();
    const rx = spr.rx.get();
    const glow = spr.glow.get();
    motion.style.transform = `perspective(920px) translate3d(0, ${y.toFixed(2)}px, 0) scale(${sc.toFixed(3)}) rotateX(${rx.toFixed(2)}deg)`;
    motion.style.opacity = "1";
    card.classList.toggle("is-card-glide-lit", glow > 0.32);
  });
}

function stepWaveCardSprings(dt) {
  collectGlideCards().forEach((card) => {
    const spr = waveCardSprings.get(card);
    if (!spr) return;
    spr.y.step(dt);
    spr.s.step(dt);
    spr.rx.step(dt);
    spr.glow.step(dt);
  });
}

function snapWaveCardSprings() {
  collectGlideCards().forEach((card) => {
    const spr = waveCardSprings.get(card);
    const motion = card.querySelector(":scope > .scroll-card-motion");
    if (!spr) return;
    spr.y.snap();
    spr.s.snap();
    spr.rx.snap();
    spr.glow.snap();
    card.classList.remove("is-card-glide-lit");
    if (motion) {
      motion.style.transform = "perspective(920px) translate3d(0, 0, 0) scale(1) rotateX(0deg)";
      motion.style.opacity = "1";
    }
  });
}

function scrollCardSpringsSettled() {
  let ok = true;
  collectGlideCards().forEach((card) => {
    const spr = waveCardSprings.get(card);
    if (!spr) return;
    if (!spr.y.settled() || !spr.s.settled() || !spr.rx.settled() || !spr.glow.settled()) ok = false;
  });
  return ok;
}

function prepare3DCardShells() {
  releaseLegacyCardShells();
  collectGlideCards().forEach((card) => ensureScrollMotionShell(card));
  releaseServiceGlideShells();
  releasePaymentGlideShells();
  lockHeroMicroCards();
  window.__scrollLinkedKick?.();
  window.__servicesSeqKick?.();
  window.__paymentsSeqKick?.();
}

function resetStaticScrollVisuals() {
  releaseLegacyCardShells();
  document.querySelectorAll(".scroll-card-shell").forEach((card) => {
    const motion = card.querySelector(":scope > .scroll-card-motion");
    if (motion) {
      while (motion.firstChild) card.insertBefore(motion.firstChild, motion);
      motion.remove();
    }
    card.classList.remove("scroll-card-shell");
    delete card.dataset.scrollShell;
    card.style.transform = "";
    card.style.opacity = "";
  });
  const scrub = (sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      el.style.transform = "";
      el.style.opacity = "";
    });
  };
  scrub(".service-tech-card");
  scrub(".course-tech-card");
  scrub(".payment-glass-card");
  scrub(".feedback-stage-card");
  scrub(".feedback-card-clean");
  scrub(".social-hub-card");
  scrub(".hero-emblem-wrap");
  scrub(".hero-copy-stage");
  scrub(".hero-stat-glass");
  scrub("[data-capability-card]");
  const track = document.getElementById("feedback-track-desktop");
  if (track) track.style.transform = "";
  document.documentElement.style.setProperty("--scroll-p", "0");
}

function paintScrollProgressBar() {
  const bar = document.querySelector(".scroll-progress-bar");
  const headerPillBar = document.querySelector(".header-pill-progress-bar");
  const maxPage = document.documentElement.scrollHeight - window.innerHeight;
  const pageScale = maxPage > 0 ? clamp(window.scrollY / maxPage, 0, 1) : 0;
  const rtlPage = document.documentElement.dir === "rtl";
  if (bar) {
    bar.style.transform = `scaleX(${pageScale})`;
    bar.style.transformOrigin = rtlPage ? "100% 50%" : "0% 50%";
  }
  if (headerPillBar && window.matchMedia("(max-width: 767px)").matches) {
    headerPillBar.style.transform = `scaleX(${pageScale})`;
    headerPillBar.style.transformOrigin = rtlPage ? "100% 50%" : "0% 50%";
  }
}

function tapScale(el) {
  return el?.classList?.contains("tap-active") ? 0.97 : 1;
}

function initCardGlideMotion() {
  let raf = 0;
  let last = performance.now();
  let dirty = true;

  function markDirty() {
    dirty = true;
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function tick(now) {
    const dt = Math.min(0.033, (now - last) / 1000) || 0.016;
    last = now;
    paintScrollProgressBar();
    applyWaveCardTargets(tapScale);
    if (reduceMotion()) {
      snapWaveCardSprings();
    } else {
      stepWaveCardSprings(dt);
    }
    paintWave3DCards();
    dirty = !scrollCardSpringsSettled();
    raf = dirty ? requestAnimationFrame(tick) : 0;
  }

  prepare3DCardShells();
  lockHeroMicroCards();
  window.__scrollLinkedKick = markDirty;
  window.__prepare3DCards = prepare3DCardShells;
  window.addEventListener("scroll", markDirty, { passive: true });
  window.addEventListener("resize", markDirty, { passive: true });
  markDirty();
}

function initScrollLinkedMotion() {
  if (document.documentElement.dataset.scrollLinked === "1") return;
  document.documentElement.dataset.scrollLinked = "1";
  document.documentElement.classList.add("scroll-visuals-static");

  if (BACKGROUND_SCROLL_STATIC) {
    document.documentElement.style.setProperty("--scroll-p", "0");
    initCardGlideMotion();
    return;
  }

  const hero = document.querySelector(".hero-executive");
  const emblem = document.querySelector(".hero-emblem-wrap");
  const copy = document.querySelector(".hero-copy-stage");
  const services = document.getElementById("section-services");
  const courses = document.getElementById("section-courses");
  const courseCards = [...document.querySelectorAll(".courses-equal-grid > *")];
  const feedbacks = document.getElementById("section-feedbacks");
  const feedbackGlideTrack = document.getElementById("feedback-track-desktop");
  const payments = document.getElementById("section-payments");
  const paymentCards = [...document.querySelectorAll("#payment-glass-grid .payment-glass-card")];
  const social = document.getElementById("section-social");
  const socialCards = [...document.querySelectorAll(".social-hub-card")];
  const bar = document.querySelector(".scroll-progress-bar");
  const headerPillBar = document.querySelector(".header-pill-progress-bar");
  const heroStats = [...document.querySelectorAll(".hero-stat-glass")];
  const heroCodeAmbient = document.getElementById("hero-code-ambient");
  const heroLightTrails = [...document.querySelectorAll(".hero-light-trail")];
  const capabilityStrip = document.getElementById("hero-ecosystem-strip");
  const capabilityCards = [...document.querySelectorAll("[data-capability-card]")];
  const feedbackGlobe = document.querySelector(".feedback-horizon-globe");
  const scrollArchRings = document.getElementById("scroll-arch-rings");
  const orbElectric = document.querySelector('[data-orb="electric"]');
  const orbViolet = document.querySelector('[data-orb="violet"]');
  const scrollArchRoot = document.getElementById("scroll-arch-background");
  const scrollDepthFar = document.getElementById("scroll-depth-far");
  const scrollDepthMid = document.getElementById("scroll-depth-mid");
  const scrollParticleField = document.getElementById("scroll-particle-field");
  const scrollWaveLights = document.getElementById("scroll-wave-lights");
  const scrollFlowWaves = document.getElementById("scroll-flow-waves");
  const lightWaves = [...document.querySelectorAll("[data-wave]")];
  const flowPaths = [...document.querySelectorAll(".scroll-flow-path")];
  const circuitTracesScroll = [...document.querySelectorAll(".scroll-circuit-trace")];
  const sectionBlocks = [...document.querySelectorAll(".section-block, .hero-section")];
  const heroCodeScene = document.getElementById("hero-code-scene");
  const heroCodeGlyphs = [...document.querySelectorAll(".hero-code-glyph")];
  const heroCodeCircuits = document.querySelector(".hero-code-scene__circuits");
  const heroCodeParticles = document.getElementById("hero-code-particles");

  function ensureHeroCodeParticles() {
    if (!heroCodeParticles || heroCodeParticles.dataset.ready === "1") return;
    heroCodeParticles.dataset.ready = "1";
    if (reduceMotion()) return;
    let count = 0;
    if (desktopLayout()) count = 22;
    else if (window.matchMedia("(max-width: 900px)").matches) count = 16;
    else count = 10;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const p = document.createElement("span");
      p.className = "hero-code-particle";
      p.style.left = `${(8 + Math.random() * 82).toFixed(1)}%`;
      p.style.bottom = `${(Math.random() * 35).toFixed(1)}%`;
      const mobileHero = window.matchMedia("(max-width: 900px)").matches && !desktopLayout();
      const szBase = mobileHero ? 1.2 : 1.5;
      const szRange = mobileHero ? 1.6 : 2;
      p.style.setProperty("--sz", `${(szBase + Math.random() * szRange).toFixed(2)}px`);
      p.style.setProperty("--dur", (8 + Math.random() * 10).toFixed(2));
      p.style.setProperty("--del", Math.random().toFixed(2));
      frag.appendChild(p);
    }
    heroCodeParticles.appendChild(frag);
  }

  function paintHeroCodeScene(hp) {
    if (heroCodeAmbient) {
      heroCodeAmbient.style.setProperty("--hero-ambient-op", lerp(0.92, 0.72, hp).toFixed(3));
      heroCodeAmbient.style.transform = `translate3d(0, ${lerp(0, -32, hp).toFixed(1)}px, 0) scale(${lerp(1, 1.025, hp).toFixed(3)})`;
    }
    if (heroCodeScene) {
      heroCodeScene.style.transform = `translate3d(0, ${lerp(0, -24, hp).toFixed(1)}px, 0)`;
    }
    const mobileHeroScene =
      !desktopLayout() && window.matchMedia("(max-width: 900px)").matches;
    heroLightTrails.forEach((path, i) => {
      const base = 900 + i * 120;
      if (desktopLayout()) {
        path.style.strokeDashoffset = `${lerp(base * 0.15, -base * 0.35, hp).toFixed(1)}`;
      } else if (mobileHeroScene) {
        path.style.strokeDashoffset = `${lerp(base * 0.18, -base * 0.28, hp).toFixed(1)}`;
      } else {
        path.style.strokeDashoffset = `${lerp(base * 0.2, -base * 0.2, hp).toFixed(1)}`;
      }
    });
    if (heroCodeGlyphs.length && desktopLayout()) {
      heroCodeGlyphs.forEach((node) => {
        const depth = parseFloat(node.dataset.depth) || 1;
        const drift = parseFloat(node.dataset.drift) || 1;
        const x = lerp(0, 28 * drift, hp) * depth;
        const y = lerp(0, -48 * depth, hp);
        const rz = lerp(0, 8 * drift, hp);
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rz.toFixed(2)}deg)`;
      });
    } else if (heroCodeGlyphs.length && mobileHeroScene) {
      heroCodeGlyphs.forEach((node) => {
        const depth = parseFloat(node.dataset.depth) || 1;
        const drift = parseFloat(node.dataset.drift) || 1;
        const x = lerp(0, 14 * drift, hp) * depth;
        const y = lerp(0, -22 * depth, hp);
        const rz = lerp(0, 4 * drift, hp);
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rz.toFixed(2)}deg)`;
      });
    } else if (heroCodeGlyphs.length) {
      heroCodeGlyphs.forEach((node) => {
        node.style.removeProperty("transform");
      });
    }
    if (heroCodeCircuits) {
      if (desktopLayout()) {
        heroCodeCircuits.style.transform = `translate3d(${lerp(0, 14, hp).toFixed(1)}px, ${lerp(0, -32, hp).toFixed(1)}px, 0) scale(${lerp(1, 1.04, hp).toFixed(3)})`;
        heroCodeCircuits.style.opacity = lerp(0.55, 0.85, 1 - hp * 0.25).toFixed(3);
      } else if (mobileHeroScene) {
        heroCodeCircuits.style.transform = `translate3d(${lerp(0, 8, hp).toFixed(1)}px, ${lerp(0, -18, hp).toFixed(1)}px, 0) scale(${lerp(1, 1.02, hp).toFixed(3)})`;
        heroCodeCircuits.style.opacity = lerp(0.52, 0.78, 1 - hp * 0.22).toFixed(3);
      } else {
        heroCodeCircuits.style.transform = `translate3d(${lerp(0, 6, hp).toFixed(1)}px, ${lerp(0, -12, hp).toFixed(1)}px, 0)`;
        heroCodeCircuits.style.opacity = "0.45";
      }
    }
    if (heroCodeParticles && desktopLayout()) {
      heroCodeParticles.style.transform = `translate3d(0, ${lerp(0, -36, hp).toFixed(1)}px, 0)`;
      heroCodeParticles.style.opacity = lerp(0.55, 0.9, 1 - hp * 0.2).toFixed(3);
    } else if (heroCodeParticles && mobileHeroScene) {
      heroCodeParticles.style.transform = `translate3d(0, ${lerp(0, -20, hp).toFixed(1)}px, 0)`;
      heroCodeParticles.style.opacity = lerp(0.4, 0.72, 1 - hp * 0.18).toFixed(3);
    } else if (heroCodeParticles) {
      heroCodeParticles.style.removeProperty("transform");
      heroCodeParticles.style.removeProperty("opacity");
    }
  }

  function ensureParticleField() {
    if (!scrollParticleField || scrollParticleField.dataset.ready === "1") return;
    scrollParticleField.dataset.ready = "1";
    if (reduceMotion()) return;
    let count = 16;
    if (desktopLayout()) count = 34;
    else if (window.matchMedia("(max-width: 900px)").matches) count = 14;
    else count = 22;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement("span");
      dot.className = "scroll-particle";
      dot.style.setProperty("--px", `${(Math.random() * 100).toFixed(2)}%`);
      dot.style.setProperty("--py", `${(Math.random() * 100).toFixed(2)}%`);
      dot.style.setProperty("--pd", `${(0.55 + Math.random() * 0.95).toFixed(2)}`);
      dot.style.setProperty("--ps", `${(1.5 + Math.random() * 2.5).toFixed(2)}px`);
      frag.appendChild(dot);
    }
    scrollParticleField.appendChild(frag);
  }

  const progress = {
    page: 0,
    hero: 0,
    services: 0,
    courses: 0,
    feedbacks: 0,
    payments: 0,
    social: 0,
  };

  const springs = {
    heroRot: createSpring(0, CARD_STIFF, CARD_DAMP),
    heroScale: createSpring(1, CARD_STIFF, CARD_DAMP),
    heroHubRx: createSpring(0, CARD_STIFF, CARD_DAMP),
    copyY: createSpring(0),
    copyOp: createSpring(1),
    feedbackGlideX: createSpring(0),
    archPage: createSpring(0),
  };

  const paymentSprings = paymentCards.map(() => ({
    x: createSpring(0),
    y: createSpring(0),
    ry: createSpring(0),
    s: createSpring(1),
    rx: createSpring(8),
  }));

  const heroStatSprings = heroStats.map(() => ({
    y: createSpring(14),
    s: createSpring(0.92),
  }));
  const courseSprings = courseCards.map(() => ({
    y: createSpring(90),
    s: createSpring(0.9),
    rx: createSpring(8),
  }));
  const socialSprings = socialCards.map(() => ({
    y: createSpring(36),
  }));

  const stops = [];

  function bind(key, target, offset) {
    if (!target) return;
    stops.push(
      scroll(
        (p) => {
          progress[key] = clamp(p, 0, 1);
          markDirty();
        },
        { target, offset }
      )
    );
  }

  bind("hero", hero, ["start start", "end start"]);
  bind("services", services, ["start end", "center center"]);
  bind("courses", courses, ["start end", "center center"]);
  bind("feedbacks", feedbacks, ["start end", "end start"]);
  bind("payments", payments, ["start end", "end start"]);
  bind("social", social, ["start end", "center center"]);
  stops.push(
    scroll((p) => {
      progress.page = clamp(p, 0, 1);
      markDirty();
    })
  );

  let raf = 0;
  let last = performance.now();
  let dirty = true;

  function markDirty() {
    dirty = true;
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function compactLayout() {
    return window.matchMedia("(max-width: 899px)").matches;
  }

  function mobileLayout() {
    return window.matchMedia("(max-width: 767px)").matches;
  }

  function desktopLayout() {
    return window.matchMedia("(min-width: 901px)").matches;
  }

  function cardRevealProgress(card) {
    return viewProgress(card, "start end", "center center");
  }

  function applyTargets() {
    progress.hero = viewProgress(hero, "start start", "end start");
    progress.services = viewProgress(services, "start end", "end start");
    progress.courses = viewProgress(courses, "start end", "end start");
    progress.feedbacks = viewProgress(feedbacks, "start end", "end start");
    progress.payments = viewProgress(payments, "start end", "end start");
    progress.social = viewProgress(social, "start end", "center center");
    const maxPage = document.documentElement.scrollHeight - window.innerHeight;
    progress.page = maxPage > 0 ? clamp(window.scrollY / maxPage, 0, 1) : 0;
    const hp = progress.hero;
    const compact = compactLayout();
    const rotMax = compact ? 90 : 45;
    springs.heroRot.set(lerp(0, rotMax, hp));
    springs.heroScale.set(lerp(1, compact ? 1.05 : 1.08, hp));
    springs.copyY.set(lerp(0, compact ? -36 : -60, hp));
    springs.copyOp.set(lerp(1, 0.88, hp));
    springs.heroHubRx.set(lerp(0, 12, hp));
    if (capabilityStrip) {
      const stripP = viewProgress(capabilityStrip, "start end", "center center");
      capabilityStrip.style.setProperty("--eco-reveal", stripP.toFixed(3));
    }
    capabilityCards.forEach((card, i) => {
      const gate = i * 0.08;
      const lit = hp > 0.12 + gate || progress.services > 0.08;
      card.classList.toggle("is-cap-lit", lit);
    });
    heroStats.forEach((_, i) => {
      const spr = heroStatSprings[i];
      if (!spr) return;
      const gate = i * 0.1;
      const local = clamp((hp - gate) / 0.55, 0, 1);
      spr.y.set(lerp(compact ? 22 : 14, 0, local));
      spr.s.set(lerp(0.92, 1, local));
    });
    if (feedbackGlobe) {
      feedbackGlobe.style.setProperty("--globe-op", lerp(0.3, 1, progress.feedbacks).toFixed(3));
    }
    courseCards.forEach((card, i) => {
      card.classList.toggle("is-streak", progress.courses >= 0.12 + i * 0.18);
    });
    applyWaveCardTargets(tapScale);

    socialCards.forEach((_, i) => {
      const spr = socialSprings[i];
      if (!spr) return;
      spr.y.set(lerp(36, 0, progress.social));
    });

    if (feedbackGlideTrack && window.matchMedia("(min-width: 768px)").matches) {
      const fp = progress.feedbacks;
      const rtl = document.documentElement.dir === "rtl";
      const overflow = Math.max(0, feedbackGlideTrack.scrollWidth - window.innerWidth + 120);
      const span = Math.max(84, Math.min(overflow * 0.62, window.innerWidth * 0.32));
      let shift = lerp(-span, span, fp);
      if (rtl) shift = -shift;
      springs.feedbackGlideX.set(shift);
    } else {
      springs.feedbackGlideX.set(0);
    }
    springs.archPage.set(progress.page);
  }

  function paintSectionAmbience() {
    sectionBlocks.forEach((sec) => {
      const rp = viewProgress(sec, "start end", "center center");
      sec.style.setProperty("--section-reveal", rp.toFixed(3));
      const revealed = desktopLayout() ? rp > 0.42 : rp > 0.55;
      sec.classList.toggle("is-revealed", revealed);
      sec.classList.toggle("is-view-in", rp > 0.1);
      if (sec.classList.contains("section-stage")) {
        sec.classList.toggle("is-scroll-lit", rp > 0.28 && rp < 0.94);
      }
    });
    const heroSec = document.getElementById("home");
    if (heroSec) {
      const rp = viewProgress(heroSec, "start start", "end start");
      heroSec.style.setProperty("--section-reveal", rp.toFixed(3));
    }
  }

  function paintScrollArchitecture(p) {
    const vw = window.innerWidth / 100;
    const vh = window.innerHeight / 100;
    document.documentElement.style.setProperty("--scroll-p", p.toFixed(4));
    if (scrollArchRoot) scrollArchRoot.style.setProperty("--scroll-p", p.toFixed(4));
    if (scrollDepthFar) {
      const yFar = lerp(0, -220, p) * 0.4;
      scrollDepthFar.style.transform = `translate3d(0, ${yFar.toFixed(1)}px, 0) scale(${lerp(1, 1.06, p).toFixed(3)})`;
    }
    if (scrollDepthMid) {
      const yMid = lerp(40, -320, p) * 0.72;
      scrollDepthMid.style.transform = `translate3d(0, ${yMid.toFixed(1)}px, 0) rotate(${lerp(0, -6, p).toFixed(2)}deg)`;
    }
    if (orbElectric) {
      orbElectric.style.transform = `translate3d(${lerp(-20 * vw, 8 * vw, p).toFixed(1)}px, ${lerp(0, 120, p).toFixed(1)}px, 0) scale(${lerp(1, 1.18, p).toFixed(3)})`;
    }
    if (orbViolet) {
      orbViolet.style.transform = `translate3d(${lerp(12 * vw, -10 * vw, p).toFixed(1)}px, ${lerp(0, -160, p).toFixed(1)}px, 0) scale(${lerp(1.05, 1.22, p).toFixed(3)})`;
    }
    if (scrollWaveLights) {
      const drift = lerp(0, -140, p);
      scrollWaveLights.style.transform = `translate3d(0, ${drift.toFixed(1)}px, 0) rotate(${lerp(0, 4, p).toFixed(2)}deg)`;
    }
    lightWaves.forEach((wave, i) => {
      const depth = 0.45 + i * 0.18;
      const phase = i * 0.14;
      const x = Math.sin(p * Math.PI * 2 + phase) * vw * (8 + i * 2);
      const y = lerp(20 + i * 14, -120 - i * 22, p) * depth;
      const scaleX = lerp(1, 1.12 + i * 0.02, p);
      const scaleY = lerp(1, 0.92 + i * 0.015, p);
      const tilt = lerp(-12 + i * 4, 8 - i * 3, p);
      wave.style.setProperty("--wave-scale", `${scaleY.toFixed(3)}`);
      wave.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scaleX(${scaleX.toFixed(3)})`;
    });
    if (scrollFlowWaves) {
      const flowY = lerp(60, -220, p);
      const flowSkew = lerp(0, -3, p);
      scrollFlowWaves.style.transform = `translate3d(0, ${flowY.toFixed(1)}px, 0) skewY(${flowSkew.toFixed(2)}deg) scale(${lerp(1, 1.04, p).toFixed(3)})`;
    }
    flowPaths.forEach((path, i) => {
      const dash = 400 + i * 80;
      path.style.strokeDasharray = `${dash}`;
      path.style.strokeDashoffset = `${lerp(dash * 0.2, -dash * 0.65, p).toFixed(1)}`;
      path.style.opacity = `${lerp(0.35 + i * 0.08, 0.75 + i * 0.05, p).toFixed(3)}`;
    });
    if (scrollParticleField) {
      scrollParticleField.style.transform = `translate3d(0, ${lerp(80, -200, p).toFixed(1)}px, 0)`;
      scrollParticleField.style.opacity = lerp(0.4, 0.85, p).toFixed(3);
    }
    circuitTracesScroll.forEach((trace, i) => {
      trace.style.strokeDashoffset = `${lerp(0, 120 + i * 24, p).toFixed(1)}`;
    });
    if (scrollArchRings) {
      const ringY = lerp(0, -120, p);
      const ringR = lerp(0, 48, p);
      scrollArchRings.style.transform = `translate3d(-50%, calc(-50% + ${ringY.toFixed(1)}px), 0) rotate(${ringR.toFixed(2)}deg) scale(${lerp(1, 1.06, p).toFixed(3)})`;
    }
    document.documentElement.style.setProperty("--wave-phase", `${(p * 6.283).toFixed(4)}`);
  }

  function paint() {
    if (emblem) {
      const hubRx = springs.heroHubRx.get();
      emblem.style.transform = `perspective(1200px) rotateX(${hubRx.toFixed(2)}deg) rotate(${springs.heroRot.get().toFixed(2)}deg) scale(${springs.heroScale.get().toFixed(3)})`;
    }
    heroStats.forEach((node, i) => {
      const spr = heroStatSprings[i];
      if (!spr) return;
      /* Scale-only — vertical translate overlapped CTAs below (transform skips layout). */
      node.style.transform = `scale(${spr.s.get().toFixed(3)})`;
    });
    if (copy) {
      copy.style.transform = `translate3d(0, ${springs.copyY.get().toFixed(1)}px, 0)`;
      copy.style.opacity = springs.copyOp.get().toFixed(3);
    }
    paintWave3DCards();
    socialCards.forEach((card, i) => {
      const spr = socialSprings[i];
      if (!spr) return;
      card.style.transform = `translate3d(0, ${spr.y.get().toFixed(1)}px, 0)`;
    });
    if (feedbackGlideTrack) {
      feedbackGlideTrack.style.transform = `translate3d(${springs.feedbackGlideX.get().toFixed(1)}px, 0, 0)`;
    }
    const pageScale = progress.page;
    const rtlPage = document.documentElement.dir === "rtl";
    if (bar) {
      bar.style.transform = rtlPage ? `scaleX(${pageScale})` : `scaleX(${pageScale})`;
      bar.style.transformOrigin = rtlPage ? "100% 50%" : "0% 50%";
    }
    if (headerPillBar && mobileLayout()) {
      headerPillBar.style.transform = `scaleX(${pageScale})`;
      headerPillBar.style.transformOrigin = rtlPage ? "100% 50%" : "0% 50%";
    }
    paintScrollArchitecture(springs.archPage.get());
    paintSectionAmbience();
    paintHeroCodeScene(progress.hero);
  }

  function allSettled() {
    if (
      !springs.heroRot.settled() ||
      !springs.copyY.settled() ||
      !springs.feedbackGlideX.settled() ||
      !springs.archPage.settled() ||
      !springs.heroHubRx.settled()
    ) {
      return false;
    }
    return scrollCardSpringsSettled();
  }

  function tick(now) {
    const dt = Math.min(0.033, (now - last) / 1000) || 0.016;
    last = now;
    applyTargets();
    if (reduceMotion()) {
      Object.values(springs).forEach((s) => s.snap());
      paintScrollArchitecture(springs.archPage.get());
      paintSectionAmbience();
      paintHeroCodeScene(progress.hero);
      heroStatSprings.forEach((s) => {
        s.y.snap();
        s.s.snap();
      });
      capabilityCards.forEach((card) => {
        card.style.transform = "";
        card.style.opacity = "";
        card.classList.add("is-cap-lit");
      });
      snapWaveCardSprings();
      socialSprings.forEach((s) => {
        s.y.snap();
      });
      springs.heroHubRx.snap();
    } else {
      springs.heroRot.step(dt);
      springs.heroScale.step(dt);
      springs.heroHubRx.step(dt);
      springs.copyY.step(dt);
      springs.copyOp.step(dt);
      stepWaveCardSprings(dt);
      springs.feedbackGlideX.step(dt);
      springs.archPage.step(dt);
      heroStatSprings.forEach((s) => {
        s.y.step(dt);
        s.s.step(dt);
      });
      socialSprings.forEach((s) => {
        s.y.step(dt);
      });
    }
    paint();
    dirty = !allSettled();
    raf = dirty ? requestAnimationFrame(tick) : 0;
  }

  ensureParticleField();
  ensureHeroCodeParticles();
  prepare3DCardShells();

  window.__scrollLinkedKick = markDirty;
  window.__prepare3DCards = prepare3DCardShells;
  window.addEventListener("scroll", markDirty, { passive: true });
  window.addEventListener("resize", () => {
    markDirty();
  });
  markDirty();
}

export { initScrollLinkedMotion, prepare3DCardShells };