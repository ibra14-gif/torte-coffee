/**
 * Modul interaktif "Pilih Ritme Singgah" di Beranda.
 * Memilih mode awal otomatis berdasarkan waktu Yogyakarta (WIB)
 * dan menautkan rekomendasi minuman langsung ke pencarian halaman Menu.
 */

import { MODES, MODE_ORDER } from "../data/modes.js";
import { escapeHtml, getJogjaHour } from "./ui.js";

export function initRhythm() {
  const listEl = document.getElementById("modeList");
  const resultEl = document.getElementById("modeResult");
  const noteEl = document.getElementById("modeNote");
  if (!listEl || !resultEl) return;

  listEl.innerHTML = MODE_ORDER.map((key) => {
    const mode = MODES[key];
    return `
      <button class="mode-btn" type="button" data-mode="${escapeHtml(mode.id)}" aria-pressed="false">
        <span class="m-ico" aria-hidden="true">
          <svg width="22" height="22"><use href="#ico-${escapeHtml(mode.icon)}" /></svg>
        </span>
        <span>
          <strong>${escapeHtml(mode.title)}</strong>
          <span class="m-sub">${escapeHtml(mode.shortDesc)}</span>
        </span>
      </button>
    `;
  }).join("");

  const buttons = Array.from(listEl.querySelectorAll(".mode-btn"));

  function setMode(key, fromUser) {
    const mode = MODES[key];
    if (!mode) return;

    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-mode") === key ? "true" : "false");
    });

    const menuHref = `#/menu?q=${encodeURIComponent(mode.drinkQuery)}`;
    resultEl.style.setProperty("--mode-accent", mode.accent);
    resultEl.innerHTML = `
      <div class="mode-result-head">
        <img class="mode-thumb" src="${escapeHtml(mode.drinkImage)}" alt="${escapeHtml(mode.drinkAlt)}" loading="lazy" />
        <div>
          <span class="mode-accent-tag"><span class="dot" aria-hidden="true"></span>Rekomendasi saat ini</span>
          <h3>${escapeHtml(mode.title)}</h3>
        </div>
      </div>
      <p class="mode-desc">${escapeHtml(mode.desc)}</p>
      <dl class="mode-facts">
        <div>
          <dt>Teman minum</dt>
          <dd>${escapeHtml(mode.drinkName)} · ${escapeHtml(mode.drinkPrice)}</dd>
        </div>
        <div>
          <dt>Titik singgah</dt>
          <dd>${escapeHtml(mode.spot)}</dd>
        </div>
      </dl>
      <p class="mode-mantra">${escapeHtml(mode.mantra)}</p>
      <div class="mode-actions">
        <a class="btn btn--primary btn--sm" href="${menuHref}">Lihat ${escapeHtml(mode.drinkName)}</a>
        <a class="btn btn--ghost btn--sm" href="#/cabang">Cari Cabang 24 Jam</a>
      </div>
    `;

    if (fromUser) {
      resultEl.classList.remove("is-switching");
      void resultEl.offsetWidth;
      resultEl.classList.add("is-switching");
      if (noteEl) {
        noteEl.textContent = `Ritme terpilih: ${mode.title}. Penyu Torte menyesuaikan langkahnya.`;
      }
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.getAttribute("data-mode"), true));
  });

  const hour = getJogjaHour();
  const initialMode = hour >= 19 || hour < 5 ? "lembur" : hour >= 11 && hour < 16 ? "santai" : "fokus";
  setMode(initialMode, false);
}
