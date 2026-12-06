import { JOURNEY } from '../data/profile.js';

export function renderJourney() {
  const milestonesHtml = JOURNEY.map(
    (step) => `
      <article class="journey-item" data-journey-item data-reveal>
        <span class="journey-item__node" aria-hidden="true"></span>
        <div class="journey-item__top">
          <span class="journey-item__stage">${step.index} — ${step.stage}</span>
          <span class="journey-item__period">${step.period}</span>
        </div>
        <h3 class="journey-item__school">${step.school}</h3>
        <div class="journey-item__location">
          <i data-lucide="map-pin" width="14" height="14"></i>
          <span>${step.location}</span>
        </div>
        <p class="journey-item__summary">${step.summary}</p>
      </article>
    `
  ).join('');

  return `
    <section class="section" id="journey" aria-labelledby="journey-heading">
      <div class="container journey-wrap">
        <div class="journey-sticky" data-reveal>
          <span class="eyebrow">02 — My Journey</span>
          <h2 class="section-title" id="journey-heading">
            Từ Kỳ Lợi đến Huế, <em>từng dấu mốc</em> trưởng thành.
          </h2>
          <p class="section-lead">
            Hành trình học tập từ những ngày đầu tiểu học tại quê nhà Hà Tĩnh đến
            giảng đường Công nghệ thông tin tại Huế và con đường làm việc tự do hôm nay.
          </p>

          <div class="journey-summary-card">
            <div class="journey-summary-card__big">2022–2026</div>
            <p style="font-size: 0.94rem; color: var(--text-umber);">
              Cử nhân Công nghệ thông tin — Trường Đại học Khoa học, Đại học Huế.
              Nền tảng cho tư duy hệ thống và hành trình Freelancer hiện tại.
            </p>
          </div>
        </div>

        <div class="journey-timeline" id="journey-timeline">
          <div class="journey-timeline__rail" aria-hidden="true">
            <div class="journey-timeline__progress" id="journey-progress"></div>
          </div>
          ${milestonesHtml}
        </div>
      </div>
    </section>
  `;
}

export function initJourney() {
  const timeline = document.getElementById('journey-timeline');
  const progress = document.getElementById('journey-progress');
  const items = document.querySelectorAll('[data-journey-item]');
  if (!timeline || !progress) return;

  const updateProgress = () => {
    const rect = timeline.getBoundingClientRect();
    const viewportMid = window.innerHeight * 0.58;
    const total = rect.height;
    if (total <= 0) return;

    const passed = viewportMid - rect.top;
    const ratio = Math.min(1, Math.max(0, passed / total));
    progress.style.transform = `scaleY(${ratio})`;

    items.forEach((item) => {
      const itemRect = item.getBoundingClientRect();
      item.classList.toggle('is-active', itemRect.top < viewportMid && itemRect.bottom > 80);
    });
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}
