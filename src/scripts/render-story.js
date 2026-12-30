/**
 * Renderer halaman Cerita Kami: galeri editorial, timeline perjalanan, prinsip, dan FAQ.
 */

import { STORY_GALLERY, PHOTO_CREDITS, STORY_TIMELINE, STORY_PRINCIPLES } from "../data/site.js";
import { FAQ_ITEMS } from "../data/faq.js";
import { escapeHtml, renderCreditLinksHTML, renderFaqHTML } from "./ui.js";

export function renderStory() {
  const galleryEl = document.getElementById("storyGallery");
  const creditEl = document.getElementById("storyPhotoCredit");
  const timelineEl = document.getElementById("storyTimeline");
  const principlesEl = document.getElementById("storyPrinciples");
  const faqEl = document.getElementById("storyFaq");

  if (galleryEl) {
    const figures = STORY_GALLERY.map(
      (item) => `
        <figure class="${escapeHtml(item.className)}">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
          <figcaption>${escapeHtml(item.caption)}</figcaption>
        </figure>
      `
    ).join("");

    galleryEl.innerHTML = `${figures}
      <div class="story-quote-card">
        <svg class="g-turtle" aria-hidden="true"><use href="#torte-turtle-line" /></svg>
        <blockquote>Ada tempat yang membuatmu ingin tinggal sedikit lebih lama.</blockquote>
        <p>Selesaikan pekerjaanmu, berbagi cerita dengan teman, atau ambil jeda sebentar. Pintu Torte terbuka 24 jam untuk ritmemu.</p>
      </div>
    `;
  }

  if (creditEl) {
    creditEl.innerHTML = renderCreditLinksHTML(
      "Foto suasana asli dari Instagram @torte.coffee:",
      PHOTO_CREDITS.story
    );
  }

  if (timelineEl) {
    timelineEl.innerHTML = STORY_TIMELINE.map((step) => {
      const iconHref = step.icon === "turtle" ? "#torte-turtle" : `#ico-${step.icon}`;
      const size = step.icon === "turtle" ? 30 : 24;
      return `
        <div class="step">
          <div class="step-ico" aria-hidden="true">
            <svg width="${size}" height="${size}"><use href="${iconHref}" /></svg>
          </div>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.description)}</p>
        </div>
      `;
    }).join("");
  }

  if (principlesEl) {
    principlesEl.innerHTML = STORY_PRINCIPLES.map(
      (item) => `
        <article class="principle">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </article>
      `
    ).join("");
  }

  if (faqEl) {
    faqEl.innerHTML = renderFaqHTML(FAQ_ITEMS.filter((f) => f.scope.includes("cerita")));
  }
}
