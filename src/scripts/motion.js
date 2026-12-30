/**
 * Engine animasi Torte Coffee ("Pelan-pelan, tetap sampai").
 * Terinspirasi dari referensi https://assets-ibra.vercel.app — murni Vanilla JS,
 * zero dependencies, ringan via rAF + IntersectionObserver, dan menghormati
 * prefers-reduced-motion serta (hover: hover) and (pointer: fine).
 */

const REVEAL_SELECTOR = [
  ".sec-head",
  ".fact",
  ".concept",
  ".rhythm-box",
  ".promo-card",
  ".product-card",
  ".halal-panel > *",
  ".ig-gallery > a",
  ".branch-card",
  ".facility-item",
  ".story-gallery > *",
  ".step",
  ".principle",
  ".closing-panel"
].join(",");

const prefersReduced = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isFinePointer = () =>
  window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let revealObserver = null;
let markerObserver = null;
let scrubItems = [];
let waveItems = [];
let scrollTicking = false;

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function ensureRevealObserver() {
  if (revealObserver || prefersReduced() || !("IntersectionObserver" in window)) {
    return revealObserver;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
  );
  return revealObserver;
}

function ensureMarkerObserver() {
  if (markerObserver || prefersReduced() || !("IntersectionObserver" in window)) {
    return markerObserver;
  }
  markerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          markerObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  return markerObserver;
}

/* ---------- 1. Header Scroll Progress + Auto Hide/Show ---------- */
let headerEl = null;
let progressEl = null;
let lastScrollY = 0;

export function showSiteHeader() {
  headerEl?.classList.remove("is-hidden");
}

function updateHeaderOnScroll() {
  const y = window.scrollY || 0;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = clamp(y / maxScroll, 0, 1);

  if (progressEl) {
    progressEl.style.setProperty("--scroll-progress", progress.toFixed(4));
  }

  if (headerEl && !prefersReduced()) {
    const navOpen = document.getElementById("mainNav")?.classList.contains("open");
    const delta = y - lastScrollY;
    if (navOpen || y < 80) {
      headerEl.classList.remove("is-hidden");
    } else if (y > 150 && delta > 6) {
      headerEl.classList.add("is-hidden");
    } else if (delta < -4) {
      headerEl.classList.remove("is-hidden");
    }
  }

  lastScrollY = y;
}

function initHeaderScrollBehavior() {
  headerEl = document.getElementById("siteHeader");
  progressEl = document.getElementById("scrollProgress");
  lastScrollY = window.scrollY || 0;

  headerEl?.addEventListener("focusin", () => showSiteHeader());
  updateHeaderOnScroll();
}

/* ---------- 2. Tab Pill Glide pada Navigasi Desktop ---------- */
export function updateNavPill() {
  const nav = document.getElementById("mainNav");
  const pill = document.getElementById("navGlidePill");
  if (!nav || !pill) return;

  if (window.innerWidth <= 820) {
    nav.classList.remove("has-glide-pill");
    pill.style.opacity = "0";
    return;
  }

  const active = nav.querySelector('a[aria-current="page"]');
  if (!active) {
    pill.style.opacity = "0";
    return;
  }

  const navRect = nav.getBoundingClientRect();
  const linkRect = active.getBoundingClientRect();
  if (navRect.width === 0 || linkRect.width === 0) return;

  nav.classList.add("has-glide-pill");
  const offsetX = linkRect.left - navRect.left;
  const offsetY = linkRect.top - navRect.top;
  pill.style.width = `${linkRect.width}px`;
  pill.style.height = `${linkRect.height}px`;
  pill.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
  pill.style.opacity = "1";
}

function initNavPillGlide() {
  updateNavPill();
  window.addEventListener("resize", () => requestAnimationFrame(updateNavPill), { passive: true });
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => updateNavPill());
  }
}

/* ---------- 3. Paragraf Kata Scrub ---------- */
function initWordScrub() {
  scrubItems = [];
  document.querySelectorAll("[data-scrub-words]").forEach((el) => {
    const raw = (el.textContent || "").trim().replace(/\s+/g, " ");
    if (!raw) return;

    el.setAttribute("aria-label", raw);
    const words = raw.split(" ");
    el.innerHTML = words
      .map((word) => `<span class="scrub-word" aria-hidden="true">${word}</span>`)
      .join(" ");

    scrubItems.push({
      el,
      words: Array.from(el.querySelectorAll(".scrub-word"))
    });
  });
}

function updateWordScrubs() {
  if (scrubItems.length === 0) return;
  const vh = window.innerHeight || 800;

  if (prefersReduced()) {
    scrubItems.forEach(({ words }) => words.forEach((w) => (w.style.opacity = "1")));
    return;
  }

  scrubItems.forEach(({ el, words }) => {
    const view = el.closest(".view");
    if (view && !view.classList.contains("active")) return;

    const rect = el.getBoundingClientRect();
    const start = vh * 0.9;
    const end = vh * 0.42;
    const progress = clamp((start - rect.top) / (start - end), 0, 1);
    const total = words.length;
    const frontier = progress * (total + 2);

    words.forEach((word, i) => {
      const local = clamp(frontier - i, 0, 1);
      word.style.opacity = (0.24 + local * 0.76).toFixed(2);
    });
  });
}

/* ---------- 4. Adegan Penyu & Ombak Pantai Scroll-Scrub ---------- */
function initWaveJourney() {
  waveItems = [];
  document.querySelectorAll("[data-wave-journey]").forEach((root) => {
    const svg = root.querySelector(".wave-journey-svg");
    const activePath = root.querySelector(".wave-active");
    const glowPath = root.querySelector(".wave-glow");
    const foamPath = root.querySelector(".wave-foam");
    const secondaryPath = root.querySelector(".wave-secondary");
    const cloudA = root.querySelector(".wave-cloud--a");
    const cloudB = root.querySelector(".wave-cloud--b");
    const swell = root.querySelector(".wave-swell");
    const swimmer = root.querySelector(".wave-swimmer");
    if (!svg || !activePath || !swimmer || typeof activePath.getTotalLength !== "function") {
      return;
    }
    waveItems.push({
      root,
      svg,
      activePath,
      glowPath,
      foamPath,
      secondaryPath,
      cloudA,
      cloudB,
      swell,
      swimmer,
      totalLen: activePath.getTotalLength()
    });
  });
}

function updateWaveJourneys() {
  if (waveItems.length === 0) return;
  const vh = window.innerHeight || 800;

  waveItems.forEach((item) => {
    const {
      root,
      svg,
      activePath,
      glowPath,
      foamPath,
      secondaryPath,
      cloudA,
      cloudB,
      swell,
      swimmer,
      totalLen
    } = item;
    const view = root.closest(".view");
    if (view && !view.classList.contains("active")) return;

    const svgRect = svg.getBoundingClientRect();
    if (svgRect.width === 0 || svgRect.height === 0) return;

    const reduced = prefersReduced();
    let progress = 0.52;

    if (!reduced) {
      const rect = root.getBoundingClientRect();
      const start = vh * 0.94;
      const end = vh * 0.18;
      progress = clamp((start - rect.top) / (start - end), 0, 1);

      const offset = (1 - progress).toFixed(4);
      activePath.style.strokeDashoffset = offset;
      if (glowPath) glowPath.style.strokeDashoffset = offset;
      if (foamPath) foamPath.style.strokeDashoffset = offset;
      if (secondaryPath) {
        secondaryPath.style.strokeDashoffset = (1 - clamp(progress * 0.94, 0, 1)).toFixed(4);
      }

      if (cloudA) cloudA.style.transform = `translateX(${((progress - 0.5) * 42).toFixed(1)}px)`;
      if (cloudB) cloudB.style.transform = `translateX(${((0.5 - progress) * 34).toFixed(1)}px)`;
      if (swell) swell.style.transform = `translateX(${((progress - 0.5) * -18).toFixed(1)}px)`;
    }

    const len = progress * totalLen;
    const pt = activePath.getPointAtLength(len);
    const ptNext = activePath.getPointAtLength(Math.min(totalLen, len + 10));
    const ptPrev = activePath.getPointAtLength(Math.max(0, len - 10));

    const scaleX = svgRect.width / 1200;
    const scaleY = svgRect.height / 132;
    const px = pt.x * scaleX;
    const py = pt.y * scaleY;

    const dx = (ptNext.x - ptPrev.x) * scaleX;
    const dy = (ptNext.y - ptPrev.y) * scaleY;
    const tangent = (Math.atan2(dy, dx) * 180) / Math.PI;
    const swimBob = reduced ? 0 : Math.sin(progress * Math.PI * 5) * 4.5;
    const angle = clamp(tangent + swimBob, -18, 18);

    swimmer.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg)`;
  });
}

/* ---------- 4b. Paralaks Halus Hero Beranda ---------- */
function updateHeroParallax() {
  if (prefersReduced()) return;
  const home = document.getElementById("view-beranda");
  if (!home || !home.classList.contains("active")) return;

  const y = window.scrollY || 0;
  if (y > 820) return;

  const heroImg = home.querySelector(".hero-panel > img");
  if (heroImg) {
    const shift = clamp(y * 0.04, 0, 24);
    heroImg.style.objectPosition = `50% calc(82% - ${shift.toFixed(1)}px)`;
  }
}

/* ---------- 4c. Riak Air Halus saat Klik Tombol ---------- */
function initWaterRipple() {
  if (prefersReduced()) return;
  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(".btn, .mode-btn");
    if (!target || e.button > 0) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.45;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement("span");
    ripple.className = "water-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    target.appendChild(ripple);

    const cleanup = () => ripple.remove();
    ripple.addEventListener("animationend", cleanup, { once: true });
    setTimeout(cleanup, 650);
  });
}

/* ---------- 5. Magnetic Hero Buttons (pointer fine only) ---------- */
function initMagneticButtons() {
  if (!isFinePointer() || prefersReduced()) return;

  document.querySelectorAll("[data-magnetic]").forEach((btn) => {
    const inner = btn.querySelector(".btn-inner");

    btn.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const tx = clamp(relX, -1, 1) * 5;
      const ty = clamp(relY, -1, 1) * 4;
      btn.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      if (inner) {
        inner.style.transform = `translate3d(${(tx * 0.55).toFixed(2)}px, ${(ty * 0.55).toFixed(2)}px, 0)`;
      }
    });

    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
      if (inner) inner.style.transform = "";
    });
  });
}

/* ---------- 6. Ayunan Badge Spring (cursor velocity impulse) ---------- */
function initSpringSway() {
  if (!isFinePointer() || prefersReduced()) return;

  const states = new WeakMap();

  function getState(target) {
    if (!states.has(target)) {
      states.set(target, { angle: 0, velocity: 0, raf: 0, lastX: null, lastT: 0 });
    }
    return states.get(target);
  }

  function stepSpring(target) {
    const s = getState(target);
    const stiffness = 0.085;
    const damping = 0.86;
    const force = -stiffness * s.angle;
    s.velocity = (s.velocity + force) * damping;
    s.angle += s.velocity;

    target.style.transform = `rotate(${s.angle.toFixed(2)}deg)`;

    if (Math.abs(s.angle) > 0.04 || Math.abs(s.velocity) > 0.04) {
      s.raf = requestAnimationFrame(() => stepSpring(target));
    } else {
      target.style.transform = "";
      s.angle = 0;
      s.velocity = 0;
      s.raf = 0;
    }
  }

  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const host = e.target.closest("[data-spring-sway]");
      if (!host) return;
      const selector = host.getAttribute("data-spring-sway");
      const target = selector ? host.querySelector(selector) : host;
      if (!target) return;

      const s = getState(target);
      const now = performance.now();
      if (s.lastX !== null && now - s.lastT > 0 && now - s.lastT < 120) {
        const vx = (e.clientX - s.lastX) / (now - s.lastT);
        const impulse = clamp(vx * 1.4, -2.2, 2.2);
        s.velocity = clamp(s.velocity + impulse, -4.5, 4.5);
        s.angle = clamp(s.angle, -5.8, 5.8);
        if (!s.raf) s.raf = requestAnimationFrame(() => stepSpring(target));
      }
      s.lastX = e.clientX;
      s.lastT = now;
    },
    { passive: true }
  );
}

/* ---------- 7. Unified Scroll Loop (rAF throttled) ---------- */
function scheduleScrollUpdate() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    updateHeaderOnScroll();
    updateHeroParallax();
    updateWordScrubs();
    updateWaveJourneys();
    scrollTicking = false;
  });
}

/* ---------- 8. Promo Count-Up ---------- */
function initPromoCounters() {
  if (prefersReduced() || !("IntersectionObserver" in window)) return;
  document.querySelectorAll("[data-count-target]").forEach((el) => {
    const target = parseInt(el.getAttribute("data-count-target"), 10);
    if (!Number.isFinite(target)) return;
    let done = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || done) return;
        done = true;
        io.disconnect();
        const start = performance.now();
        const duration = 720;
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
  });
}

/* ---------- 9. View Reveal Refresh (SPA-safe) ---------- */
export function refreshViewMotion(viewEl) {
  if (!viewEl) return;

  const nodes = Array.from(viewEl.querySelectorAll(REVEAL_SELECTOR));
  const markers = Array.from(viewEl.querySelectorAll(".marker-hl, .timeline"));
  const reduced = prefersReduced() || !("IntersectionObserver" in window);

  if (reduced) {
    nodes.forEach((el) => el.classList.add("rv", "in"));
    markers.forEach((el) => el.classList.add("in"));
    updateWordScrubs();
    updateWaveJourneys();
    updateNavPill();
    return;
  }

  const io = ensureRevealObserver();
  const parentCounters = new WeakMap();

  nodes.forEach((el) => {
    if (!el.classList.contains("rv")) {
      el.classList.add("rv");
      const parent = el.parentElement;
      const idx = parent ? parentCounters.get(parent) || 0 : 0;
      if (parent) parentCounters.set(parent, idx + 1);
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    }
    if (el.classList.contains("in")) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      requestAnimationFrame(() => el.classList.add("in"));
    } else if (io) {
      io.observe(el);
    } else {
      el.classList.add("in");
    }
  });

  const mIo = ensureMarkerObserver();
  markers.forEach((el) => {
    if (el.classList.contains("in")) return;
    if (mIo) mIo.observe(el);
    else el.classList.add("in");
  });

  updateWordScrubs();
  updateWaveJourneys();
  updateNavPill();
}

/* ---------- 10. Init All Motion Modules ---------- */
export function initMotion() {
  initHeaderScrollBehavior();
  initNavPillGlide();
  initWordScrub();
  initWaveJourney();
  initMagneticButtons();
  initSpringSway();
  initWaterRipple();
  initPromoCounters();

  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate, { passive: true });

  document.addEventListener("visibilitychange", () => {
    document.body.classList.toggle("is-tab-hidden", document.hidden);
  });

  const activeView = document.querySelector(".view.active");
  refreshViewMotion(activeView);
  scheduleScrollUpdate();
}
