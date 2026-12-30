/**
 * Renderer & state manager untuk Beranda serta Catatan Pesanan (Order Note).
 * Order Note disimpan ringan di localStorage agar tidak hilang saat refresh.
 */

import { MENU_ITEMS, PROMOS, FEATURED_NAMES } from "../data/menu.js";
import { HALAL, IG_GALLERY, SOCIAL, SITE } from "../data/site.js";
import {
  escapeHtml,
  formatRupiah,
  getJogjaHour,
  copyToClipboard,
  renderPromoDuoHTML,
  showToast
} from "./ui.js";

const STORAGE_KEY = "torte_order_note_v1";

export function createOrderStore() {
  let cart = {};
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved && typeof saved === "object") cart = saved;
  } catch {
    cart = {};
  }

  const itemMap = new Map(MENU_ITEMS.map((item) => [item.id, item]));
  const listeners = new Set();

  const persist = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* ignore storage errors */
    }
  };

  const notify = () => {
    persist();
    listeners.forEach((fn) => fn(getSnapshot()));
  };

  const getSnapshot = () => {
    const entries = Object.entries(cart)
      .filter(([id, qty]) => qty > 0 && itemMap.has(id))
      .map(([id, qty]) => ({ item: itemMap.get(id), qty }));
    const totalCount = entries.reduce((sum, e) => sum + e.qty, 0);
    const totalPrice = entries.reduce((sum, e) => sum + e.item.price * e.qty, 0);
    return { entries, totalCount, totalPrice };
  };

  const add = (id) => {
    if (!itemMap.has(id)) return;
    cart[id] = (cart[id] || 0) + 1;
    notify();
    showToast(`${itemMap.get(id).name} ditambahkan ke catatan.`);
  };

  const updateQty = (id, delta) => {
    if (!itemMap.has(id)) return;
    const next = Math.max(0, (cart[id] || 0) + delta);
    if (next === 0) delete cart[id];
    else cart[id] = next;
    notify();
  };

  const clear = () => {
    cart = {};
    notify();
    showToast("Catatan pesanan dikosongkan.");
  };

  const getQty = (id) => cart[id] || 0;

  const subscribe = (fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  };

  const formatForShare = () => {
    const { entries, totalPrice } = getSnapshot();
    const lines = entries.map(
      ({ item, qty }) => `- ${qty}× ${item.name} (${formatRupiah(item.price * qty)})`
    );
    return [
      "Catatan Pesanan Torte Coffee:",
      ...lines,
      `Estimasi total: ${formatRupiah(totalPrice)} (belum termasuk pajak)`
    ].join("\n");
  };

  return { add, updateQty, clear, getQty, getSnapshot, subscribe, formatForShare };
}

export function initOrderDialog(orderStore) {
  const bar = document.getElementById("orderBar");
  const barCount = document.getElementById("orderBarCount");
  const barTotal = document.getElementById("orderBarTotal");
  const openBtn = document.getElementById("openOrderBtn");
  const dialog = document.getElementById("orderDialog");
  const closeBtn = document.getElementById("closeOrderBtn");
  const body = document.getElementById("orderDialogBody");
  const totalEl = document.getElementById("orderDialogTotal");
  const clearBtn = document.getElementById("clearOrderBtn");
  const copyBtn = document.getElementById("copyOrderBtn");

  if (!bar || !dialog || !body) return;

  function syncUI(snapshot) {
    const hasItems = snapshot.totalCount > 0;
    bar.hidden = !hasItems;
    document.body.classList.toggle("has-order-bar", hasItems);

    if (barCount) barCount.textContent = `${snapshot.totalCount} item dicatat`;
    if (barTotal) barTotal.textContent = `Estimasi ${formatRupiah(snapshot.totalPrice)}`;
    if (totalEl) totalEl.textContent = formatRupiah(snapshot.totalPrice);

    if (!hasItems) {
      body.innerHTML = `<p style="color:var(--muted);text-align:center;padding:16px 0">Belum ada menu di catatan pesanan.</p>`;
      if (dialog.open) dialog.close();
    } else {
      body.innerHTML = snapshot.entries
        .map(
          ({ item, qty }) => `
            <div class="order-item-row">
              <div class="order-item-meta">
                <strong>${escapeHtml(item.name)}</strong>
                <span>${escapeHtml(item.priceLabel)} × ${qty} = ${formatRupiah(item.price * qty)}</span>
              </div>
              <div class="qty-control" role="group" aria-label="Jumlah ${escapeHtml(item.name)}">
                <button class="qty-btn" type="button" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="-1" aria-label="Kurangi ${escapeHtml(item.name)}">−</button>
                <span class="qty-val">${qty}</span>
                <button class="qty-btn" type="button" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="1" aria-label="Tambah ${escapeHtml(item.name)}">+</button>
              </div>
            </div>
          `
        )
        .join("");
    }

    // Sync active badge states on all add buttons across Beranda & Menu
    document.querySelectorAll("[data-add-item]").forEach((btn) => {
      const id = btn.getAttribute("data-add-item");
      const qty = orderStore.getQty(id);
      const isBoard = btn.classList.contains("board-add-btn");
      if (isBoard) {
        btn.classList.toggle("board-add-btn--active", qty > 0);
        btn.textContent = qty > 0 ? String(qty) : "+";
        btn.setAttribute(
          "aria-label",
          qty > 0 ? `Tambah lagi (saat ini ${qty})` : "Catat menu ini"
        );
      } else {
        btn.classList.toggle("add-btn--active", qty > 0);
        btn.textContent = qty > 0 ? `+ Catat (${qty})` : "+ Catat";
      }
    });
  }

  // Global delegated handler for any "+ Catat" button
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-item]");
    if (addBtn) {
      orderStore.add(addBtn.getAttribute("data-add-item"));
      return;
    }

    const qtyBtn = e.target.closest("[data-qty-id]");
    if (qtyBtn) {
      const id = qtyBtn.getAttribute("data-qty-id");
      const delta = parseInt(qtyBtn.getAttribute("data-qty-delta"), 10);
      orderStore.updateQty(id, delta);
    }
  });

  openBtn?.addEventListener("click", () => {
    if (typeof dialog.showModal === "function") dialog.showModal();
  });
  closeBtn?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  clearBtn?.addEventListener("click", () => orderStore.clear());
  copyBtn?.addEventListener("click", () => {
    copyToClipboard(orderStore.formatForShare(), "Daftar pesanan disalin.");
  });

  orderStore.subscribe(syncUI);
  syncUI(orderStore.getSnapshot());
}

export function renderPhotoCardHTML(item, orderStore, headingTag = "h3") {
  const qty = orderStore ? orderStore.getQty(item.id) : 0;
  const badgeLabel = item.badge || item.group;
  const isSig = item.badge === "Signature" || item.badge === "Signature Drink";

  return `
    <article class="product-card" data-item-id="${escapeHtml(item.id)}">
      <div class="product-media">
        <span class="badge${isSig ? " badge--signature" : ""}">${escapeHtml(badgeLabel)}</span>
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt || item.name)}" loading="lazy" />
      </div>
      <div class="product-body">
        <div class="product-head">
          <${headingTag}>${escapeHtml(item.name)}</${headingTag}>
          <span class="product-price">${escapeHtml(item.priceLabel)}</span>
        </div>
        ${item.description ? `<p class="product-desc">${escapeHtml(item.description)}</p>` : ""}
        <div class="product-foot">
          <span class="badge badge--soft">${escapeHtml(item.group)}</span>
          <button class="add-btn${qty > 0 ? " add-btn--active" : ""}" type="button" data-add-item="${escapeHtml(item.id)}">
            ${qty > 0 ? `+ Catat (${qty})` : "+ Catat"}
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderHome(orderStore) {
  const promoEl = document.getElementById("homePromoDuo");
  if (promoEl) promoEl.innerHTML = renderPromoDuoHTML(PROMOS);

  const favGrid = document.getElementById("favGrid");
  if (favGrid) {
    const featured = FEATURED_NAMES.map((name) =>
      MENU_ITEMS.find((item) => item.name === name)
    ).filter(Boolean);
    favGrid.innerHTML = featured.map((item) => renderPhotoCardHTML(item, orderStore, "h3")).join("");
  }

  const igStats = document.getElementById("igStats");
  if (igStats) igStats.textContent = `${SOCIAL.instagram.stats} · ${SITE.hashtag}`;

  const igGallery = document.getElementById("igGallery");
  if (igGallery) {
    igGallery.innerHTML = IG_GALLERY.map(
      (post) => `
        <a href="${escapeHtml(post.href)}" target="_blank" rel="noopener" aria-label="Lihat ${escapeHtml(post.tag)} di Instagram Torte Coffee">
          <img src="${escapeHtml(post.src)}" alt="${escapeHtml(post.alt)}" loading="lazy" />
          <span class="g-tag">${escapeHtml(post.tag)}</span>
        </a>
      `
    ).join("");
  }

  const copyHalalBtn = document.getElementById("copyHalalBtn");
  copyHalalBtn?.addEventListener("click", () => {
    copyToClipboard(HALAL.certId, `Nomor sertifikat ${HALAL.certId} disalin.`);
  });

  const closingTitle = document.getElementById("closingTitle");
  const updateGreeting = () => {
    if (!closingTitle) return;
    const h = getJogjaHour();
    const sapaan =
      h < 4
        ? "Dini hari begini"
        : h < 11
          ? "Pagi ini"
          : h < 15
            ? "Siang ini"
            : h < 19
              ? "Sore ini"
              : "Malam ini";
    closingTitle.textContent = `${sapaan} nugas di mana?`;
  };
  updateGreeting();
  setInterval(updateGreeting, 30000);
}
