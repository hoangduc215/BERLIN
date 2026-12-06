const NAV_ITEMS = [
  { id: 'about', num: '01', label: 'About' },
  { id: 'journey', num: '02', label: 'Journey' },
  { id: 'interests', num: '03', label: 'My World' },
  { id: 'gallery', num: '04', label: 'Gallery' },
  { id: 'videos', num: '05', label: 'Videos' },
  { id: 'connect', num: '06', label: 'Connect' },
];

export function renderHeader() {
  const desktopLinks = NAV_ITEMS.map(
    (item) => `
      <a class="nav-link" href="#${item.id}" data-nav-target="${item.id}">
        <span class="nav-link__num">${item.num}</span>
        <span>${item.label}</span>
      </a>`
  ).join('');

  const mobileLinks = NAV_ITEMS.map(
    (item) => `
      <a class="mobile-drawer__link" href="#${item.id}" data-drawer-link>
        <span>${item.num}</span>
        <span>${item.label}</span>
      </a>`
  ).join('');

  return `
    <div class="scroll-progress" aria-hidden="true">
      <div class="scroll-progress__bar" id="scroll-progress-bar"></div>
    </div>

    <header class="site-header" id="site-header">
      <div class="container header-inner">
        <a class="brand-mark" href="#hero" aria-label="BERLIN — Trang chủ">
          <span class="brand-mark__word">BERLIN</span>
          <span class="brand-mark__tag">Archive ’26</span>
        </a>

        <nav class="nav-desktop" aria-label="Điều hướng chính">
          ${desktopLinks}
        </nav>

        <button
          type="button"
          class="nav-toggle"
          id="nav-toggle"
          aria-expanded="false"
          aria-controls="mobile-drawer"
          aria-label="Mở menu điều hướng"
        >
          <span>Menu</span>
          <i data-lucide="menu" width="16" height="16"></i>
        </button>
      </div>
    </header>

    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
      <div class="mobile-drawer__top">
        <span class="brand-mark__word" style="color: var(--bg-ivory)">BERLIN</span>
        <button
          type="button"
          class="mobile-drawer__close"
          id="drawer-close"
          aria-label="Đóng menu"
        >
          <span>Đóng</span>
          <i data-lucide="x" width="16" height="16"></i>
        </button>
      </div>

      <nav class="mobile-drawer__links" aria-label="Điều hướng di động">
        ${mobileLinks}
      </nav>

      <div class="mobile-drawer__meta">
        <span>Hoàng Minh Đức — 21/05/2003</span>
        <span>Hà Tĩnh • Huế</span>
      </div>
    </div>
  `;
}

export function initNavigation() {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const toggleBtn = document.getElementById('nav-toggle');
  const closeBtn = document.getElementById('drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('[data-drawer-link]');
  const navLinks = document.querySelectorAll('[data-nav-target]');

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 28);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setDrawerOpen = (open) => {
    if (!drawer || !toggleBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open);
    if (open) {
      closeBtn?.focus();
    } else {
      toggleBtn.focus();
    }
  };

  toggleBtn?.addEventListener('click', () => setDrawerOpen(true));
  closeBtn?.addEventListener('click', () => setDrawerOpen(false));
  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  // Active section indicator
  const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
    Boolean
  );

  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.navTarget === id);
            });
          }
        });
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}
