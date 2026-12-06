import { PROFILE } from '../data/profile.js';
import { getProfileImage } from '../data/gallery.js';

export function renderAbout() {
  const aboutImg = getProfileImage('about-portrait.jpg');

  const dossierItems = [
    { label: 'Họ và tên', value: PROFILE.fullName },
    { label: 'Ngày sinh', value: PROFILE.birthDate },
    { label: 'Quê quán', value: PROFILE.hometown, wide: true },
    { label: 'Chuyên ngành', value: PROFILE.major },
    { label: 'Công việc hiện tại', value: PROFILE.currentRole },
    {
      label: 'Đào tạo đại học',
      value: `${PROFILE.university} (${PROFILE.universityPeriod})`,
      wide: true,
    },
  ];

  return `
    <section class="section section--cream" id="about" aria-labelledby="about-heading">
      <div class="container">
        <header class="section-header section-header--split" data-reveal>
          <div>
            <span class="eyebrow">01 — About Me</span>
            <h2 class="section-title" id="about-heading">
              Chân dung <em>một góc nhìn</em> trẻ và tự do.
            </h2>
          </div>
          <p class="section-lead">
            Một hồ sơ cá nhân được viết như trang tạp chí — ghi lại xuất phát điểm,
            nền tảng công nghệ và nhịp sống hiện tại.
          </p>
        </header>

        <div class="about-spread">
          <div class="about-visual" data-reveal="scale">
            <figure class="about-photo-frame">
              <img
                src="${aboutImg}"
                alt="Không gian bàn sáng tạo với cà phê, sổ tay và máy ảnh phim — hình ảnh minh họa mục About Me"
                width="900"
                height="1200"
                loading="lazy"
              />
            </figure>

            <div class="about-quote-box">
              <blockquote>“${PROFILE.aboutQuote}”</blockquote>
            </div>
          </div>

          <div class="about-content" data-reveal>
            <div class="about-story">
              ${PROFILE.aboutEditorial.map((p) => `<p>${p}</p>`).join('')}
            </div>

            <dl class="dossier-grid" aria-label="Thông tin cá nhân">
              ${dossierItems
                .map(
                  (item) => `
                  <div class="dossier-card ${item.wide ? 'dossier-card--wide' : ''}">
                    <dt class="dossier-card__label">${item.label}</dt>
                    <dd class="dossier-card__value">${item.value}</dd>
                  </div>`
                )
                .join('')}
            </dl>
          </div>
        </div>
      </div>
    </section>
  `;
}
