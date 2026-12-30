/**
 * Animasi scroll-reveal yang aman untuk SPA hash routing:
 * memastikan elemen pada view yang baru aktif selalu ter-observe ulang
 * dan tidak pernah terjebak di opacity: 0.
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

let revealObserver = null;

function ensureObserver() {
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

export function refreshViewMotion(viewEl) {
  if (!viewEl) return;
  const nodes = Array.from(viewEl.querySelectorAll(REVEAL_SELECTOR));
  const reduced = prefersReduced() || !("IntersectionObserver" in window);

  if (reduced) {
    nodes.forEach((el) => {
      el.classList.add("rv", "in");
    });
    return;
  }

  const io = ensureObserver();
  nodes.forEach((el, idx) => {
    if (!el.classList.contains("rv")) {
      el.classList.add("rv");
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
}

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
        const duration = 700;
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

export function initMotion() {
  const activeView = document.querySelector(".view.active");
  refreshViewMotion(activeView);
  initPromoCounters();
}
