import {
  VIDEO_ITEMS,
  getLocalVideoUrl,
  resolveReelFrames,
  resolveVideoThumbnail,
} from '../data/videos.js';

export function renderVideoWall() {
  const cardsHtml = VIDEO_ITEMS.map((item) => {
    const thumb = resolveVideoThumbnail(item);
    return `
      <article class="video-card" data-reveal>
        <button
          type="button"
          class="video-card__thumb-btn"
          data-video-trigger="${item.id}"
          aria-label="Phát video: ${item.title}"
        >
          <img
            class="video-card__thumb"
            src="${thumb}"
            alt="Ảnh đại diện video ${item.title}"
            loading="lazy"
          />
          <span class="video-card__play" aria-hidden="true">
            <i data-lucide="play" width="24" height="24"></i>
          </span>
          <span class="video-card__duration">${item.duration}</span>
        </button>

        <div class="video-card__body">
          <div class="video-card__eyebrow">
            <span>REEL ${item.index}</span>
            <span>${item.category}</span>
          </div>
          <h3 class="video-card__title">${item.title}</h3>
          <p class="video-card__desc">${item.description}</p>
        </div>
      </article>
    `;
  }).join('');

  return `
    <section class="section section--cream" id="videos" aria-labelledby="videos-heading">
      <div class="container">
        <header class="section-header section-header--split" data-reveal>
          <div>
            <span class="eyebrow">05 — Video Wall</span>
            <h2 class="section-title" id="videos-heading">
              Những thước phim <em>ngắn & âm hưởng</em> riêng.
            </h2>
          </div>
          <p class="section-lead">
            Video chỉ được tải và phát trong cửa sổ popup khi bạn nhấn xem — đảm bảo
            tốc độ tải trang nhanh và không tự động phát âm thanh.
          </p>
        </header>

        <div class="video-grid">
          ${cardsHtml}
        </div>

        <div class="video-guide-strip" data-reveal>
          <span>
            <strong>Thêm video cá nhân:</strong> đặt file <code>.mp4</code> / <code>.webm</code>
            vào <code>assets/videos/</code> hoặc gắn <code>youtubeId</code> trong
            <code>src/data/videos.js</code>.
          </span>
          <span style="font-family: var(--font-mono); font-size: 0.76rem; color: var(--accent-rust);">
            Lazy playback • No autoplay audio
          </span>
        </div>
      </div>
    </section>

    <!-- Video Modal -->
    <div
      class="video-modal"
      id="video-modal"
      role="dialog"
      aria-modal="true"
      aria-hidden="true"
      aria-labelledby="video-modal-title"
    >
      <div class="video-modal__dialog">
        <div class="video-modal__top">
          <div class="video-modal__meta">
            <span class="video-modal__cat" id="video-modal-cat"></span>
            <h3 class="video-modal__title" id="video-modal-title"></h3>
          </div>
          <button
            type="button"
            class="lightbox__close"
            id="video-modal-close"
            aria-label="Đóng trình phát video"
          >
            <span>Đóng</span>
            <i data-lucide="x" width="16" height="16"></i>
          </button>
        </div>

        <div class="video-modal__stage" id="video-modal-stage"></div>

        <div class="video-modal__foot">
          <span id="video-modal-desc"></span>
          <span id="video-modal-mode" style="font-family: var(--font-mono); font-size: 0.74rem; color: var(--accent-burnt);"></span>
        </div>
      </div>
    </div>
  `;
}

export function initVideoWall() {
  const modal = document.getElementById('video-modal');
  const stage = document.getElementById('video-modal-stage');
  const closeBtn = document.getElementById('video-modal-close');
  const titleEl = document.getElementById('video-modal-title');
  const catEl = document.getElementById('video-modal-cat');
  const descEl = document.getElementById('video-modal-desc');
  const modeEl = document.getElementById('video-modal-mode');
  const triggers = document.querySelectorAll('[data-video-trigger]');

  if (!modal || !stage) return;

  let lastTrigger = null;
  let reelTimer = null;

  const stopReel = () => {
    if (reelTimer) {
      window.clearInterval(reelTimer);
      reelTimer = null;
    }
  };

  const closeModal = () => {
    if (!modal.classList.contains('is-open')) return;
    stopReel();
    stage.innerHTML = ''; // Unload video/iframe immediately
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    lastTrigger?.focus();
  };

  const mountMotionReel = (item) => {
    const frames = resolveReelFrames(item);
    const thumb = resolveVideoThumbnail(item);
    const slides = frames.length ? frames : [thumb];

    stage.innerHTML = `
      <div class="motion-reel" id="motion-reel">
        ${slides
          .map(
            (src, idx) => `
            <div class="motion-reel__slide ${idx === 0 ? 'is-current' : ''}">
              <img src="${src}" alt="${item.title}" />
            </div>`
          )
          .join('')}
        <div class="motion-reel__scrim"></div>
        <div class="motion-reel__hud">
          <span class="motion-reel__badge">EDITORIAL MOTION REEL • MUTED PREVIEW</span>
          <div class="motion-reel__bottom">
            <p class="motion-reel__subtitle">${item.reelSubtitle || item.title}</p>
            <div class="motion-reel__controls">
              <button type="button" class="motion-reel__btn" id="reel-toggle">Tạm dừng</button>
              <button type="button" class="motion-reel__btn" id="reel-restart" style="background: rgba(247,243,235,0.16)">Phát lại</button>
              <div class="motion-reel__bar" aria-hidden="true">
                <div class="motion-reel__fill" id="reel-fill"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const reelEl = document.getElementById('motion-reel');
    const toggleBtn = document.getElementById('reel-toggle');
    const restartBtn = document.getElementById('reel-restart');
    const fillEl = document.getElementById('reel-fill');
    const slideEls = stage.querySelectorAll('.motion-reel__slide');

    let elapsed = 0;
    const totalMs = 12000;
    let paused = false;

    const updateTick = () => {
      if (paused) return;
      elapsed = (elapsed + 200) % totalMs;
      const pct = (elapsed / totalMs) * 100;
      if (fillEl) fillEl.style.width = `${pct}%`;

      if (slideEls.length > 1) {
        const activeSlide = Math.floor((elapsed / totalMs) * slideEls.length);
        slideEls.forEach((s, idx) => s.classList.toggle('is-current', idx === activeSlide));
      }
    };

    reelTimer = window.setInterval(updateTick, 200);

    toggleBtn?.addEventListener('click', () => {
      paused = !paused;
      reelEl?.classList.toggle('is-paused', paused);
      toggleBtn.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
    });

    restartBtn?.addEventListener('click', () => {
      elapsed = 0;
      if (fillEl) fillEl.style.width = '0%';
      slideEls.forEach((s, idx) => s.classList.toggle('is-current', idx === 0));
    });
  };

  const openModal = (item) => {
    stopReel();
    titleEl.textContent = item.title;
    catEl.textContent = `${item.category} • ${item.duration}`;
    descEl.textContent = item.description;

    const localUrl = getLocalVideoUrl(item.localFile);

    if (item.sourceType === 'youtube' && item.youtubeId && !item.youtubeId.startsWith('YOUR_')) {
      modeEl.textContent = 'YouTube Embed (Lazy Loaded)';
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
        item.youtubeId
      )}?rel=0&modestbranding=1`;
      iframe.title = item.title;
      iframe.allow =
        'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      stage.innerHTML = '';
      stage.appendChild(iframe);
    } else if (item.sourceType === 'local' && localUrl) {
      modeEl.textContent = 'Local Video • assets/videos/';
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.muted = true; // Never autoplay audio unexpectedly
      video.src = localUrl;
      stage.innerHTML = '';
      stage.appendChild(video);
    } else {
      modeEl.textContent = 'Sample Motion Reel — Thay bằng .mp4 hoặc YouTube trong src/data/videos.js';
      mountMotionReel(item);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeBtn?.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = VIDEO_ITEMS.find((v) => v.id === btn.dataset.videoTrigger);
      if (!item) return;
      lastTrigger = btn;
      openModal(item);
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}
