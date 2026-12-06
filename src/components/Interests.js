import { INTERESTS } from '../data/profile.js';
import { getGalleryImage } from '../data/gallery.js';

export function renderInterests() {
  const panels = INTERESTS.map((item, idx) => {
    const imgSrc = getGalleryImage(item.imageKey);
    const isMusic = item.id === 'rap-music';
    const isFootball = item.id === 'football';
    const reverseClass = idx % 2 === 1 ? 'interest-panel--reverse' : '';
    const themeClass = isMusic
      ? 'interest-panel--music'
      : isFootball
        ? 'interest-panel--football'
        : '';

    const soundwave = isMusic
      ? `<div class="soundwave" aria-hidden="true">
           <span></span><span></span><span></span><span></span><span></span>
         </div>`
      : '';

    return `
      <article class="interest-panel ${reverseClass} ${themeClass}" data-reveal>
        <div class="interest-panel__media">
          <img
            src="${imgSrc}"
            alt="${item.title} — ${item.subtitle}"
            loading="lazy"
          />
          <span class="interest-panel__badge">${item.badge}</span>
        </div>

        <div class="interest-panel__content">
          <div class="interest-panel__header">
            <span class="interest-panel__index">CHAPTER ${item.index}</span>
            ${soundwave}
          </div>

          <h3 class="interest-panel__title">${item.title}</h3>
          <p class="interest-panel__subtitle">${item.subtitle}</p>
          <p class="interest-panel__desc">${item.description}</p>

          <ul class="interest-tags" aria-label="Chủ đề liên quan">
            ${item.tags.map((t) => `<li class="interest-tag">${t}</li>`).join('')}
          </ul>

          <p class="interest-panel__note">${item.note}</p>
        </div>
      </article>
    `;
  }).join('');

  return `
    <section class="section section--cream" id="interests" aria-labelledby="interests-heading">
      <div class="container">
        <header class="section-header section-header--split" data-reveal>
          <div>
            <span class="eyebrow">03 — My World & Interests</span>
            <h2 class="section-title" id="interests-heading">
              Ba mảnh ghép tạo nên <em>nhịp điệu</em> cuộc sống.
            </h2>
          </div>
          <p class="section-lead">
            Bóng đá và nguồn cảm hứng từ Lionel Messi, không gian nhạc Rap cuối ngày,
            và niềm đam mê khám phá thế giới Công nghệ thông tin.
          </p>
        </header>

        <div class="interests-stack">
          ${panels}
        </div>
      </div>
    </section>
  `;
}
