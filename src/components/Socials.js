import { SOCIAL_LINKS } from '../data/socials.js';

function isConfiguredLink(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('YOUR_')) return false;
  return true;
}

function formatHref(item) {
  const val = item.url.trim();
  if (item.id === 'email' && !val.startsWith('mailto:')) {
    return `mailto:${val}`;
  }
  return val;
}

export function renderSocials() {
  const cardsHtml = SOCIAL_LINKS.map((item) => {
    const active = isConfiguredLink(item.url);

    if (active) {
      const href = formatHref(item);
      const externalProps =
        item.id === 'email' ? '' : 'target="_blank" rel="noopener noreferrer"';
      return `
        <a class="social-card" href="${href}" ${externalProps}>
          <div class="social-card__left">
            <span class="social-card__icon">
              <i data-lucide="${item.icon}" width="20" height="20"></i>
            </span>
            <div>
              <span class="social-card__name">${item.name}</span>
              <span class="social-card__handle">${item.handle}</span>
            </div>
          </div>
          <div class="social-card__right">
            <i data-lucide="arrow-up-right" width="18" height="18"></i>
          </div>
        </a>
      `;
    }

    return `
      <button
        type="button"
        class="social-card"
        data-social-placeholder="${item.name}"
        data-social-token="${item.url}"
        aria-label="${item.name} — chưa gắn liên kết cá nhân"
      >
        <div class="social-card__left">
          <span class="social-card__icon">
            <i data-lucide="${item.icon}" width="20" height="20"></i>
          </span>
          <div>
            <span class="social-card__name">${item.name}</span>
            <span class="social-card__handle">${item.handle}</span>
          </div>
        </div>
        <div class="social-card__right">
          <span class="social-card__status">Chưa gắn link</span>
          <i data-lucide="arrow-up-right" width="18" height="18"></i>
        </div>
      </button>
    `;
  }).join('');

  return `
    <section class="section" id="connect" aria-labelledby="connect-heading">
      <div class="container">
        <header class="section-header section-header--split" data-reveal>
          <div>
            <span class="eyebrow">06 — Social & Connect</span>
            <h2 class="section-title" id="connect-heading">
              Kết nối & <em>trò chuyện</em> cùng mình.
            </h2>
          </div>
          <p class="section-lead">
            Các kênh mạng xã hội và email cá nhân được quản lý tập trung tại file
            <code>src/data/socials.js</code> để thay đổi liên kết bất cứ lúc nào.
          </p>
        </header>

        <div class="socials-grid" data-reveal>
          ${cardsHtml}
        </div>
      </div>
    </section>

    <div class="toast" id="social-toast" role="status" aria-live="polite">
      <i data-lucide="sparkles" width="16" height="16" style="color: var(--accent-burnt)"></i>
      <span id="social-toast-msg"></span>
    </div>
  `;
}

export function initSocials() {
  const buttons = document.querySelectorAll('[data-social-placeholder]');
  const toast = document.getElementById('social-toast');
  const toastMsg = document.getElementById('social-toast-msg');
  if (!toast || !toastMsg) return;

  let timer = null;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.socialPlaceholder;
      const token = btn.dataset.socialToken;
      toastMsg.textContent = `${name} đang dùng placeholder (${token}). Cập nhật link thật trong src/data/socials.js.`;
      toast.classList.add('is-visible');
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        toast.classList.remove('is-visible');
      }, 4200);
    });
  });
}
