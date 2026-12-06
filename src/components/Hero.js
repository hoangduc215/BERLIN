import { PROFILE } from '../data/profile.js';
import { getProfileImage } from '../data/gallery.js';

export function renderHero() {
  const heroImg = getProfileImage('hero-editorial.jpg');

  return `
    <section class="hero" id="hero" aria-labelledby="hero-title">
      <div class="hero__ambient" aria-hidden="true"></div>

      <div class="container hero__grid">
        <div class="hero__content">
          <div class="hero__issue-bar" data-hero-stagger>
            <span class="hero__issue-pill">
              <span class="hero__issue-dot" aria-hidden="true"></span>
              Personal Edition 2026
            </span>
            <span class="hero__issue-meta">Hà Tĩnh → Huế • Freelancer</span>
          </div>

          <h1 class="hero__brand" id="hero-title" data-hero-stagger>
            ${PROFILE.brand}
          </h1>

          <div class="hero__name-row" data-hero-stagger>
            <span class="hero__fullname">${PROFILE.fullName}</span>
            <span class="hero__rule" aria-hidden="true"></span>
          </div>

          <p class="hero__tagline" data-hero-stagger>
            ${PROFILE.taglineEn}
          </p>

          <p class="hero__intro" data-hero-stagger>
            “${PROFILE.heroIntroVi}”
          </p>

          <div class="hero__actions" data-hero-stagger>
            <a class="btn btn--primary" href="#about" data-magnetic>
              <span>About Me</span>
              <i data-lucide="arrow-down-right" width="18" height="18"></i>
            </a>
            <a class="btn btn--outline" href="#gallery" data-magnetic>
              <span>Photo Gallery</span>
              <i data-lucide="arrow-up-right" width="18" height="18"></i>
            </a>
          </div>
        </div>

        <div class="hero__visual" data-hero-visual>
          <div class="hero__frame-backdrop" aria-hidden="true"></div>

          <figure class="hero__card" data-parallax="0.08">
            <div class="hero__media-wrap">
              <img
                class="hero__media"
                src="${heroImg}"
                alt="Khung hình nghệ thuật đại diện cho không gian cá nhân BERLIN — Hoàng Minh Đức"
                width="900"
                height="1200"
                fetchpriority="high"
              />
            </div>
            <figcaption class="hero__card-caption">
              <span>Vol. 01 — Editorial Portrait</span>
              <span>${PROFILE.birthDate}</span>
            </figcaption>
          </figure>

          <div class="hero__floating-note" aria-hidden="true">
            <span class="hero__floating-label">Currently</span>
            <span class="hero__floating-value">
              ${PROFILE.currentRole} • ${PROFILE.major}
            </span>
          </div>
        </div>
      </div>
    </section>
  `;
}
