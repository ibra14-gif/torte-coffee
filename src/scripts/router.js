/**
 * SPA Hash Router dengan dukungan query parameter (mis. #/menu?q=Torte+Latte).
 * Memperbaiki bug router lama yang meneruskan objek Event ke fungsi route().
 */

import { refreshViewMotion, showSiteHeader, updateNavPill } from "./motion.js";

const ROUTES = {
  "": "beranda",
  "#": "beranda",
  "#/": "beranda",
  "#/menu": "menu",
  "#/cabang": "cabang",
  "#/cerita": "cerita"
};

const TITLES = {
  beranda: "Torte Coffee — More Calm and Focus, Buka 24 Jam di Yogyakarta",
  menu: "Menu — Torte Coffee",
  cabang: "Cabang — Torte Coffee",
  cerita: "Cerita Kami — Torte Coffee"
};

function parseHash(rawHash) {
  const hash = rawHash || "#/";
  const [pathPart, queryPart = ""] = hash.split("?");
  const normalizedPath = pathPart === "" ? "#/" : pathPart.replace(/\/+$/, "") || "#/";
  const page = ROUTES[normalizedPath] || "beranda";
  const params = new URLSearchParams(queryPart);
  return { page, params };
}

export function initRouter({ onRouteChange, onNavigate } = {}) {
  function applyRoute(rawHash = window.location.hash) {
    const { page, params } = parseHash(rawHash);

    let activeView = null;
    document.querySelectorAll(".view").forEach((view) => {
      const isMatch = view.id === `view-${page}`;
      view.classList.toggle("active", isMatch);
      if (isMatch) activeView = view;
    });

    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.getAttribute("data-nav") === page) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    document.title = TITLES[page] || TITLES.beranda;

    if (typeof onNavigate === "function") onNavigate(page);
    if (typeof onRouteChange === "function") onRouteChange(page, params);

    window.scrollTo({ top: 0, behavior: "instant" });
    showSiteHeader();
    if (activeView) {
      requestAnimationFrame(() => {
        refreshViewMotion(activeView);
        updateNavPill();
      });
    }
  }

  window.addEventListener("hashchange", () => applyRoute());
  window.addEventListener("popstate", () => applyRoute());

  // Delegated click handler so dynamically rendered links work seamlessly.
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#/"]');
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const targetHash = link.getAttribute("href");
    if (!targetHash) return;

    e.preventDefault();
    if (window.location.hash !== targetHash) {
      try {
        history.pushState(null, "", targetHash);
      } catch {
        window.location.hash = targetHash;
      }
    }
    applyRoute(targetHash);
  });

  applyRoute();
  return { navigate: (hash) => { window.location.hash = hash; applyRoute(hash); } };
}
