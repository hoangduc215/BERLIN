import { GALLERY_CATEGORIES, getGalleryItems } from '../data/gallery.js';
import { hydrateIcons } from '../utils/icons.js';

export function renderGallery() {
  const items = getGalleryItems();

  const filtersHtml = GALLERY_CATEGORIES.map(
    (cat, idx) => `
      <button
        type="button"
        class="filter-btn ${idx === 0 ? 'is-active' : ''}"
        data-gallery-filter="${cat.id}"
        aria-pressed="${idx === 0 ? 'true' : 'false'}"
      >
        ${cat.label}
      </button>
    `
  ).join('');

  return `
    <section class="section" id="gallery" aria-labelledby="gallery-heading">
      <div class="container">
        <header class="section-header section-header--split" data-reveal>
          <div>
            <span class="eyebrow">04 — Photo Gallery</span>
            <h2 class="section-title" id="gallery-heading">
              Nhật ký <em>hình ảnh</em> & khoảnh khắc.
            </h2>
          </div>
          <p class="section-lead">
            Bộ sưu tập hình ảnh mang tông màu ấm áp. Nhấn vào từng khung hình để
            mở Lightbox xem chi tiết, hoặc bỏ thêm ảnh mới vào thư mục
            <code>assets/images/gallery/</code>.
          </p>
        </header>

        <div class="gallery-toolbar" data-reveal>
          <div class="gallery-filters" role="group" aria-label="Lọc hình ảnh theo chủ đề">
            ${filtersHtml}
          </div>
          <span class="gallery-count" id="gallery-count">${items.length} khung hình</span>
        </div>

        <div class="gallery-masonry" id="gallery-grid" data-reveal></div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div
      class="lightbox"
      id="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-hidden="true"
      aria-labelledby="lightbox-title"
    >
      <div class="lightbox__header">
        <span class="lightbox__counter" id="lightbox-counter">01 / 06</span>
        <button
          type="button"
          class="lightbox__close"
          id="lightbox-close"
          aria-label="Đóng trình xem ảnh (ESC)"
        >
          <span>ESC / Đóng</span>
          <i data-lucide="x" width="16" height="16"></i>
        </button>
      </div>

      <div class="lightbox__stage" id="lightbox-stage">
        <button
          type="button"
          class="lightbox__nav lightbox__nav--prev"
          id="lightbox-prev"
          aria-label="Ảnh trước"
        >
          <i data-lucide="chevron-left" width="22" height="22"></i>
        </button>

        <figure class="lightbox__figure">
          <img class="lightbox__img" id="lightbox-img" src="" alt="" />
        </figure>

        <button
          type="button"
          class="lightbox__nav lightbox__nav--next"
          id="lightbox-next"
          aria-label="Ảnh tiếp theo"
        >
          <i data-lucide="chevron-right" width="22" height="22"></i>
        </button>
      </div>

      <div class="lightbox__footer">
        <div>
          <h3 class="lightbox__title" id="lightbox-title"></h3>
          <p class="lightbox__caption" id="lightbox-caption"></p>
        </div>
        <span class="gallery-card__cat" id="lightbox-cat" style="color: var(--accent-burnt)"></span>
      </div>
    </div>
  `;
}

export function initGallery() {
  const allItems = getGalleryItems();
  const grid = document.getElementById('gallery-grid');
  const countEl = document.getElementById('gallery-count');
  const filterBtns = document.querySelectorAll('[data-gallery-filter]');

  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCat = document.getElementById('lightbox-cat');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const stage = document.getElementById('lightbox-stage');

  if (!grid || !lightbox) return;

  let activeCategory = 'all';
  let visibleItems = [...allItems];
  let currentIndex = 0;
  let lastTrigger = null;

  const renderCards = () => {
    visibleItems =
      activeCategory === 'all'
        ? allItems
        : allItems.filter((item) => item.category === activeCategory);

    if (countEl) {
      countEl.textContent = `${visibleItems.length} khung hình`;
    }

    grid.innerHTML = visibleItems
      .map(
        (item, idx) => `
        <button
          type="button"
          class="gallery-card gallery-card--${item.aspect || 'portrait'}"
          data-gallery-index="${idx}"
          aria-label="Mở ảnh ${item.title}"
        >
          <div class="gallery-card__media">
            <img src="${item.src}" alt="${item.title}" loading="lazy" />
            <div class="gallery-card__overlay">
              <span style="font-size: 0.84rem; line-height: 1.4;">${item.caption}</span>
              <i data-lucide="maximize-2" width="18" height="18"></i>
            </div>
          </div>
          <div class="gallery-card__meta">
            <span class="gallery-card__title">${item.title}</span>
            <span class="gallery-card__cat">${item.categoryLabel}</span>
          </div>
        </button>
      `
      )
      .join('');

    // Re-attach click listeners
    grid.querySelectorAll('[data-gallery-index]').forEach((card) => {
      card.addEventListener('click', () => {
        lastTrigger = card;
        openLightbox(Number(card.dataset.galleryIndex));
      });
    });

    hydrateIcons(grid);
  };

  const updateLightboxView = () => {
    const item = visibleItems[currentIndex];
    if (!item) return;

    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    lightboxCat.textContent = `${item.categoryLabel} • ${item.year}`;
    lightboxCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
      visibleItems.length
    ).padStart(2, '0')}`;
  };

  const openLightbox = (index) => {
    if (!visibleItems.length) return;
    currentIndex = (index + visibleItems.length) % visibleItems.length;
    updateLightboxView();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    lastTrigger?.focus();
  };

  const stepLightbox = (delta) => {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + delta + visibleItems.length) % visibleItems.length;
    updateLightboxView();
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.galleryFilter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderCards();
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => stepLightbox(-1));
  nextBtn?.addEventListener('click', () => stepLightbox(1));

  stage?.addEventListener('click', (e) => {
    if (e.target === stage) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  renderCards();
}
