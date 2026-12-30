/**
 * Renderer halaman Cabang: jam live Yogyakarta (WIB), pencarian cabang,
 * tombol Google Maps & Salin Alamat, serta grid fasilitas standar.
 */

import { BRANCHES, FACILITIES } from "../data/branches.js";
import { copyToClipboard, escapeHtml, getJogjaClockText } from "./ui.js";

export function renderBranches() {
  const grid = document.getElementById("branchGrid");
  const facilitiesEl = document.getElementById("facilitiesGrid");
  const clockEl = document.getElementById("jogjaClock");
  const searchInput = document.getElementById("branchSearch");
  const searchClear = document.getElementById("branchSearchClear");
  const emptyEl = document.getElementById("branchEmpty");
  const resetBtn = document.getElementById("branchResetBtn");

  if (!grid) return;

  function renderBranchList(query = "") {
    const q = query.trim().toLowerCase();
    const matched = BRANCHES.filter((b) => {
      if (!q) return true;
      const haystack = `${b.name} ${b.areaTag} ${b.address} ${b.description} ${b.searchTerms}`.toLowerCase();
      return haystack.includes(q);
    });

    grid.innerHTML = matched
      .map(
        (branch) => `
          <article class="branch-card branch-card--${escapeHtml(branch.accent)}" data-spring-sway=".branch-mark">
            <div class="branch-top">
              <span class="branch-mark" aria-hidden="true">
                <svg><use href="#torte-turtle" /></svg>
              </span>
              <span class="rating-pill" aria-label="Rating ${escapeHtml(branch.rating)} dari 5 di Google">
                <svg aria-hidden="true"><use href="#ico-star" /></svg>
                ${escapeHtml(branch.rating)} di Google
              </span>
            </div>
            <h3>${escapeHtml(branch.name)}</h3>
            <p class="branch-addr">${escapeHtml(branch.address)}</p>
            <p class="branch-desc">${escapeHtml(branch.description)}</p>
            <div class="branch-tags">
              ${branch.highlights.map((h) => `<span class="branch-tag">${escapeHtml(h)}</span>`).join("")}
            </div>
            <span class="branch-hours">
              <span class="status-dot" aria-hidden="true"></span>
              ${escapeHtml(branch.hours)}
            </span>
            <div class="branch-actions">
              <a class="btn btn--primary btn--sm" href="${escapeHtml(branch.mapsUrl)}" target="_blank" rel="noopener">
                Buka di Maps
                <svg aria-hidden="true"><use href="#ico-arrow-up-right" /></svg>
              </a>
              <button class="btn btn--ghost btn--sm" type="button" data-copy-address="${escapeHtml(branch.address)}" data-branch-name="${escapeHtml(branch.name)}">
                <svg aria-hidden="true"><use href="#ico-copy" /></svg>
                Salin alamat
              </button>
            </div>
          </article>
        `
      )
      .join("");

    if (emptyEl) emptyEl.hidden = matched.length > 0;
    if (searchClear) searchClear.hidden = !query;
  }

  if (facilitiesEl) {
    facilitiesEl.innerHTML = FACILITIES.map(
      (f) => `
        <div class="facility-item">
          <span class="facility-ico" aria-hidden="true">
            <svg width="20" height="20"><use href="#ico-${escapeHtml(f.icon)}" /></svg>
          </span>
          <div>
            <strong>${escapeHtml(f.label)}</strong>
            <span>${escapeHtml(f.detail)}</span>
          </div>
        </div>
      `
    ).join("");
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy-address]");
    if (!btn) return;
    const addr = btn.getAttribute("data-copy-address");
    const name = btn.getAttribute("data-branch-name");
    copyToClipboard(`${name} — ${addr}`, `Alamat ${name} disalin.`);
  });

  searchInput?.addEventListener("input", (e) => {
    renderBranchList(e.target.value);
  });

  searchClear?.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    renderBranchList("");
  });

  resetBtn?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    renderBranchList("");
  });

  const updateClock = () => {
    if (clockEl) clockEl.textContent = getJogjaClockText();
  };
  updateClock();
  setInterval(updateClock, 30000);

  renderBranchList("");
}
