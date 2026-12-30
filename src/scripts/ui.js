/**
 * Utilitas UI bersama: escape HTML, format rupiah, waktu Yogyakarta (WIB),
 * toast notification, clipboard copy, renderer promo & FAQ, dan navigasi mobile.
 */

let toastTimer = null;

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatRupiah(amount) {
  return "Rp" + Number(amount || 0).toLocaleString("id-ID");
}

export function getJogjaHour() {
  try {
    const formatted = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      hour12: false
    }).format(new Date());
    return parseInt(formatted, 10) % 24;
  } catch {
    return new Date().getHours();
  }
}

export function getJogjaClockText() {
  try {
    return (
      new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        weekday: "long",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date()) + " WIB"
    );
  } catch {
    return new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB";
  }
}

export function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2600);
}

export async function copyToClipboard(text, successMessage = "Disalin ke clipboard.") {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    showToast(successMessage);
    return true;
  } catch {
    showToast("Gagal menyalin otomatis. Silakan salin manual.");
    return false;
  }
}

export function renderPromoDuoHTML(promos) {
  return promos
    .map((promo) => {
      const chips = promo.items
        .map((item) => {
          const href = `#/menu?q=${encodeURIComponent(item)}`;
          return `<a class="promo-chip" href="${href}">${escapeHtml(item)}</a>`;
        })
        .join("");

      return `
        <article class="promo-card promo-card--${escapeHtml(promo.tone)}">
          <svg class="promo-wm" aria-hidden="true"><use href="#torte-turtle-line" /></svg>
          <h3>${escapeHtml(promo.title)}</h3>
          <p class="promo-price">
            <span data-count-target="${promo.priceNumber}">${promo.priceNumber}</span>${escapeHtml(promo.priceUnit)}
            <small>${escapeHtml(promo.note)}</small>
          </p>
          <p class="promo-desc">${escapeHtml(promo.description)}</p>
          <div class="promo-chips">${chips}</div>
        </article>
      `;
    })
    .join("");
}

export function renderFaqHTML(items) {
  return items
    .map(
      (item) => `
        <details>
          <summary>
            ${escapeHtml(item.question)}
            <span class="faq-plus" aria-hidden="true">
              <svg width="16" height="16"><use href="#ico-plus" /></svg>
            </span>
          </summary>
          <p>${escapeHtml(item.answer)}</p>
        </details>
      `
    )
    .join("");
}

export function renderCreditLinksHTML(prefix, credits, suffix = ", dipakai untuk demo konsep.") {
  const links = credits
    .map((c) => `<a href="${escapeHtml(c.url)}" target="_blank" rel="noopener">${escapeHtml(c.label)}</a>`)
    .join(", ");
  return `${prefix} ${links}${suffix}`;
}

export function initMobileNav() {
  const nav = document.getElementById("mainNav");
  const burger = document.getElementById("burger");
  if (!nav || !burger) return { close: () => {} };

  const setOpen = (isOpen) => {
    nav.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    burger.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    const use = burger.querySelector("use");
    if (use) use.setAttribute("href", isOpen ? "#ico-close" : "#ico-menu");
  };

  burger.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!nav.classList.contains("open"));
  });

  document.addEventListener("click", (e) => {
    if (nav.classList.contains("open") && !nav.contains(e.target) && !burger.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setOpen(false);
      burger.focus();
    }
  });

  return { close: () => setOpen(false) };
}
