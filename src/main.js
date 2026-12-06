import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/animations.css';

import { renderHeader, initNavigation } from './components/Navigation.js';
import { renderHero } from './components/Hero.js';
import { renderAbout } from './components/About.js';
import { renderJourney, initJourney } from './components/Journey.js';
import { renderInterests } from './components/Interests.js';
import { renderGallery, initGallery } from './components/Gallery.js';
import { renderVideoWall, initVideoWall } from './components/VideoWall.js';
import { renderSocials, initSocials } from './components/Socials.js';
import { renderFooter, initFooter } from './components/Footer.js';
import { hydrateIcons } from './utils/icons.js';
import { initMotion } from './utils/motion.js';

function mountApp() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <a class="skip-link" href="#main-content">Chuyển đến nội dung chính</a>
    <div class="grain-overlay" aria-hidden="true"></div>
    <div class="custom-cursor" id="custom-cursor" aria-hidden="true">
      <span class="custom-cursor__dot"></span>
    </div>
    <div class="intro-curtain" id="intro-curtain" aria-hidden="true">
      <div class="intro-curtain__inner">
        <span class="intro-curtain__word">BERLIN</span>
        <span class="intro-curtain__sub">Hoàng Minh Đức • 2026</span>
      </div>
    </div>

    ${renderHeader()}

    <main id="main-content">
      ${renderHero()}
      ${renderAbout()}
      ${renderJourney()}
      ${renderInterests()}
      ${renderGallery()}
      ${renderVideoWall()}
      ${renderSocials()}
    </main>

    ${renderFooter()}
  `;

  hydrateIcons(app);
  initNavigation();
  initJourney();
  initGallery();
  initVideoWall();
  initSocials();
  initFooter();
  initMotion();
}

mountApp();
