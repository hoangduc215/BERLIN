export function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div>
          <div class="footer-brand">BERLIN — HOÀNG MINH ĐỨC</div>
          <p class="footer-passion">Made with passion.</p>
          <p class="footer-copy">© 2026 Hoàng Minh Đức.</p>
        </div>

        <button
          type="button"
          class="back-to-top"
          id="back-to-top"
          aria-label="Quay lại đầu trang"
          data-magnetic
        >
          <span>Back to top</span>
          <i data-lucide="arrow-up" width="16" height="16"></i>
        </button>
      </div>
    </footer>
  `;
}

export function initFooter() {
  const btn = document.getElementById('back-to-top');
  btn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
