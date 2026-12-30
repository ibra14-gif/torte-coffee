/**
 * Renderer halaman Menu dengan arsitektur Dual-Tier:
 * - Photo Spotlight Grid untuk menu yang memiliki foto asli
 * - Cafe Menu Board 2 kolom untuk menu daftar lengkap (ultra-scannable)
 * Mendukung filter kategori, hanya foto, pencarian live, urutkan harga/nama, dan query hash.
 */

import { CATEGORIES, MENU_ITEMS, PROMOS } from "../data/menu.js";
import { FAQ_ITEMS } from "../data/faq.js";
import { PHOTO_CREDITS } from "../data/site.js";
import { escapeHtml, renderPromoDuoHTML, renderFaqHTML, renderCreditLinksHTML } from "./ui.js";
import { renderPhotoCardHTML } from "./render-home.js";

function sortItems(items, sortMode) {
  const copy = [...items];
  switch (sortMode) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name, "id"));
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name, "id"));
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name, "id"));
    default:
      return copy;
  }
}

function groupBySubcategory(items) {
  const map = new Map();
  items.forEach((item) => {
    if (!map.has(item.group)) map.set(item.group, []);
    map.get(item.group).push(item);
  });
  return Array.from(map.entries());
}

export function renderMenu(orderStore) {
  const promoEl = document.getElementById("menuPromoDuo");
  const sidebar = document.getElementById("menuSidebar");
  const catsWrap = document.getElementById("menuCats");
  const emptyEl = document.getElementById("menuEmpty");
  const countEl = document.getElementById("menuResultCount");
  const searchInput = document.getElementById("menuSearch");
  const searchClear = document.getElementById("menuSearchClear");
  const photoOnlyBtn = document.getElementById("photoOnlyBtn");
  const sortSelect = document.getElementById("menuSort");
  const resetBtn = document.getElementById("menuResetBtn");
  const faqEl = document.getElementById("menuFaq");
  const creditEl = document.getElementById("menuPhotoCredit");

  if (!sidebar || !catsWrap) return { applyParams: () => {} };

  if (promoEl) promoEl.innerHTML = renderPromoDuoHTML(PROMOS);
  if (faqEl) faqEl.innerHTML = renderFaqHTML(FAQ_ITEMS.filter((f) => f.scope.includes("menu")));
  if (creditEl) {
    creditEl.innerHTML = renderCreditLinksHTML(
      'Foto menu dari Instagram <a href="https://www.instagram.com/torte.coffee/" target="_blank" rel="noopener">@torte.coffee</a>:',
      PHOTO_CREDITS.menu
    );
  }

  let state = {
    category: "semua",
    query: "",
    photoOnly: false,
    sort: "default"
  };

  const sideItems = [{ id: "semua", label: "Semua Menu" }, ...CATEGORIES];

  function renderSidebar() {
    sidebar.innerHTML = sideItems
      .map((cat) => {
        const count =
          cat.id === "semua"
            ? MENU_ITEMS.length
            : MENU_ITEMS.filter((m) => m.category === cat.id).length;
        const pressed = state.category === cat.id;
        return `
          <button class="side-btn" type="button" data-cat="${escapeHtml(cat.id)}" aria-pressed="${pressed}">
            <span>${escapeHtml(cat.label)}</span>
            <span class="count">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderBoardItemHTML(item) {
    const qty = orderStore.getQty(item.id);
    return `
      <li class="board-item">
        <div class="board-item-info">
          <div class="board-item-name">${escapeHtml(item.name)}</div>
          ${item.description ? `<div class="board-item-desc">${escapeHtml(item.description)}</div>` : ""}
        </div>
        <div class="board-item-actions">
          <span class="board-item-price">${escapeHtml(item.priceLabel)}</span>
          <button
            class="board-add-btn${qty > 0 ? " board-add-btn--active" : ""}"
            type="button"
            data-add-item="${escapeHtml(item.id)}"
            aria-label="${qty > 0 ? `Tambah lagi ${escapeHtml(item.name)} (saat ini ${qty})` : `Catat ${escapeHtml(item.name)}`}"
          >${qty > 0 ? qty : "+"}</button>
        </div>
      </li>
    `;
  }

  function render() {
    const q = state.query.trim().toLowerCase();
    let totalMatched = 0;

    const html = CATEGORIES.filter((cat) => state.category === "semua" || cat.id === state.category)
      .map((cat) => {
        const filtered = MENU_ITEMS.filter((item) => {
          if (item.category !== cat.id) return false;
          if (state.photoOnly && !item.image) return false;
          if (q) {
            const haystack = `${item.name} ${item.group} ${item.description || ""} ${item.badge || ""}`.toLowerCase();
            return haystack.includes(q);
          }
          return true;
        });

        if (filtered.length === 0) return "";
        totalMatched += filtered.length;

        const withPhoto = sortItems(
          filtered.filter((item) => Boolean(item.image)),
          state.sort
        );
        const withoutPhoto = sortItems(
          filtered.filter((item) => !item.image),
          state.sort
        );

        const photoSection = withPhoto.length
          ? `<div class="photo-grid photo-grid--menu">${withPhoto.map((item) => renderPhotoCardHTML(item, orderStore, "h4")).join("")}</div>`
          : "";

        let boardSection = "";
        if (withoutPhoto.length) {
          const soloClass = withPhoto.length ? "" : " menu-board-wrap--solo";
          if (state.sort === "default") {
            const groups = groupBySubcategory(withoutPhoto);
            boardSection = `
              <div class="menu-board-wrap${soloClass}">
                ${groups
                  .map(
                    ([groupName, items]) => `
                      <div class="menu-group">
                        <h4 class="menu-group-title">${escapeHtml(groupName)}</h4>
                        <ul class="menu-board">${items.map(renderBoardItemHTML).join("")}</ul>
                      </div>
                    `
                  )
                  .join("")}
              </div>
            `;
          } else {
            boardSection = `
              <div class="menu-board-wrap${soloClass}">
                <ul class="menu-board">${withoutPhoto.map(renderBoardItemHTML).join("")}</ul>
              </div>
            `;
          }
        }

        return `
          <div class="cat-block" data-catblock="${escapeHtml(cat.id)}">
            <div class="cat-head">
              <h3>${escapeHtml(cat.label)}</h3>
              <p>${escapeHtml(cat.subtitle)}</p>
            </div>
            ${photoSection}
            ${boardSection}
          </div>
        `;
      })
      .join("");

    catsWrap.innerHTML = html;
    if (emptyEl) emptyEl.hidden = totalMatched > 0;
    if (searchClear) searchClear.hidden = !state.query;

    if (countEl) {
      if (totalMatched === 0) {
        countEl.textContent = "0 menu ditemukan";
      } else {
        const suffix = q ? ` untuk “${state.query.trim()}”` : "";
        countEl.textContent = `Menampilkan ${totalMatched} dari ${MENU_ITEMS.length} menu${suffix}`;
      }
    }
  }

  sidebar.addEventListener("click", (e) => {
    const btn = e.target.closest(".side-btn");
    if (!btn) return;
    state.category = btn.getAttribute("data-cat") || "semua";
    renderSidebar();
    render();
  });

  searchInput?.addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
  });

  searchClear?.addEventListener("click", () => {
    state.query = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    render();
  });

  photoOnlyBtn?.addEventListener("click", () => {
    state.photoOnly = !state.photoOnly;
    photoOnlyBtn.setAttribute("aria-pressed", state.photoOnly ? "true" : "false");
    render();
  });

  sortSelect?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  resetBtn?.addEventListener("click", () => {
    state = { category: "semua", query: "", photoOnly: false, sort: "default" };
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "default";
    if (photoOnlyBtn) photoOnlyBtn.setAttribute("aria-pressed", "false");
    renderSidebar();
    render();
  });

  renderSidebar();
  render();

  return {
    applyParams(params) {
      const incomingQ = params?.get("q");
      const incomingCat = params?.get("cat");
      if (incomingQ !== null || incomingCat !== null) {
        state.query = incomingQ || "";
        state.category =
          incomingCat && CATEGORIES.some((c) => c.id === incomingCat) ? incomingCat : "semua";
        if (searchInput) searchInput.value = state.query;
        renderSidebar();
        render();
      }
    }
  };
}
