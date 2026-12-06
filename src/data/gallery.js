/**
 * Photo Gallery & Profile Visuals Loader
 * -------------------------------------------------------------------------
 * Hướng dẫn thêm ảnh mới:
 * 1. Bỏ file ảnh (.jpg, .jpeg, .png, .webp, .avif) vào thư mục:
 *    assets/images/gallery/
 * 2. Ảnh mới sẽ TỰ ĐỘNG xuất hiện trong Gallery.
 * 3. (Tuỳ chọn) Thêm mô tả, danh mục và tỷ lệ khung hình vào GALLERY_METADATA bên dưới.
 */

const galleryModules = import.meta.glob(
  '/assets/images/gallery/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
);

const profileModules = import.meta.glob(
  '/assets/images/profile/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
);

export function getProfileImage(filename) {
  const key = `/assets/images/profile/${filename}`;
  return profileModules[key] || '';
}

export function getGalleryImage(filename) {
  const key = `/assets/images/gallery/${filename}`;
  return galleryModules[key] || '';
}

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'life', label: 'Đời sống' },
  { id: 'football', label: 'Bóng đá' },
  { id: 'music', label: 'Âm nhạc' },
  { id: 'tech', label: 'Công nghệ' },
];

const GALLERY_METADATA = {
  'coastal-hatinh.svg': {
    title: 'Hoàng hôn miền biển quê nhà',
    caption: 'Ánh chiều ấm áp gợi nhớ vùng biển Hoành Sơn, Hà Tĩnh.',
    category: 'life',
    categoryLabel: 'Đời sống',
    year: '2026',
    aspect: 'portrait', // 3/4
  },
  'football-messi.jpg': {
    title: 'Cảm hứng số 10',
    caption: 'Khoảnh khắc nghệ thuật tôn vinh đam mê bóng đá và thần tượng Lionel Messi.',
    category: 'football',
    categoryLabel: 'Bóng đá',
    year: '2026',
    aspect: 'tall', // 3/4
  },
  'hue-architecture.svg': {
    title: 'Khoảng sân nắng Huế',
    caption: 'Nhịp sống tĩnh lặng và sắc nắng ấm trong những năm tháng đại học tại Huế.',
    category: 'life',
    categoryLabel: 'Đời sống',
    year: '2022–2026',
    aspect: 'landscape', // 4/3
  },
  'rap-music.jpg': {
    title: 'Góc âm thanh cuối ngày',
    caption: 'Không gian nghe nhạc Rap với ánh đèn ấm và nhịp điệu sâu lắng.',
    category: 'music',
    categoryLabel: 'Âm nhạc',
    year: '2026',
    aspect: 'square', // 1/1
  },
  'tech-craft.jpg': {
    title: 'Bàn làm việc tự do',
    caption: 'Nơi những dòng code, ý tưởng công nghệ và công việc Freelancer diễn ra mỗi ngày.',
    category: 'tech',
    categoryLabel: 'Công nghệ',
    year: '2026',
    aspect: 'wide', // 16/9
  },
  'evening-pitch.jpg': {
    title: 'Sân cỏ lúc chạng vạng',
    caption: 'Ánh đèn sân bóng buổi tối — nơi mọi mệt mỏi đều tan biến sau tiếng còi.',
    category: 'football',
    categoryLabel: 'Bóng đá',
    year: '2026',
    aspect: 'wide', // 16/9
  },
};

const ORDER = [
  'coastal-hatinh.svg',
  'football-messi.jpg',
  'hue-architecture.svg',
  'rap-music.jpg',
  'tech-craft.jpg',
  'evening-pitch.jpg',
];

export function getGalleryItems() {
  const entries = Object.entries(galleryModules).map(([path, url]) => {
    const filename = path.split('/').pop();
    const meta = GALLERY_METADATA[filename] || {
      title: filename.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
      caption: 'Khoảnh khắc được lưu giữ trong nhật ký hình ảnh BERLIN.',
      category: 'life',
      categoryLabel: 'Đời sống',
      year: '2026',
      aspect: 'portrait',
    };
    return {
      id: filename,
      filename,
      src: url,
      ...meta,
    };
  });

  return entries.sort((a, b) => {
    const idxA = ORDER.indexOf(a.filename);
    const idxB = ORDER.indexOf(b.filename);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.filename.localeCompare(b.filename);
  });
}
