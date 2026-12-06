/**
 * Video Wall Configuration
 * -------------------------------------------------------------------------
 * Hướng dẫn thêm video mới:
 * Cách 1 — Video local (.mp4 / .webm):
 *   1. Đặt file video vào thư mục: assets/videos/
 *   2. Đặt `sourceType: 'local'` và `localFile: 'ten-file.mp4'`
 *
 * Cách 2 — Video YouTube:
 *   1. Đặt `sourceType: 'youtube'` và `youtubeId: 'ID_VIDEO_YOUTUBE'`
 *      (Ví dụ: https://www.youtube.com/watch?v=abcd1234 -> youtubeId: 'abcd1234')
 *
 * Lưu ý:
 * - Video KHÔNG tự động phát âm thanh khi mở trang.
 * - Trình phát chỉ tải video/iframe khi người dùng bấm mở modal.
 * - Khi chưa thêm file .mp4 hoặc YouTube ID, card sẽ mở Editorial Motion Reel minh họa.
 */

import { getGalleryImage, getProfileImage } from './gallery.js';

const videoModules = import.meta.glob('/assets/videos/*.{mp4,webm,mov}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function getLocalVideoUrl(filename) {
  if (!filename) return '';
  const key = `/assets/videos/${filename}`;
  return videoModules[key] || '';
}

export const VIDEO_ITEMS = [
  {
    id: 'berlin-reel-01',
    index: '01',
    title: 'Golden Hour — Nhịp sống & Sân cỏ',
    category: 'Football & Mood',
    duration: '00:12',
    description:
      'Đoạn phim ngắn lưu giữ không khí ấm áp của những buổi chiều trên sân bóng và nguồn cảm hứng từ Lionel Messi.',
    sourceType: 'local',
    localFile: '', // Ví dụ: 'football-evening.mp4' trong assets/videos/
    youtubeId: '',
    thumbnailKey: 'evening-pitch.jpg',
    thumbnailSource: 'gallery',
    reelFrames: ['evening-pitch.jpg', 'football-messi.jpg'],
    reelSubtitle: 'Cảm hứng bóng đá • Ánh đèn sân cỏ lúc chạng vạng',
  },
  {
    id: 'berlin-reel-02',
    index: '02',
    title: 'Late Night Flow — Âm nhạc & Công nghệ',
    category: 'Rap & Craft',
    duration: '00:12',
    description:
      'Khoảng lặng cuối ngày cùng giai điệu Rap, ánh đèn vàng ấm và không gian làm việc tự do.',
    sourceType: 'local',
    localFile: '', // Ví dụ: 'studio-night.mp4' trong assets/videos/
    youtubeId: '',
    thumbnailKey: 'rap-music.jpg',
    thumbnailSource: 'gallery',
    reelFrames: ['rap-music.jpg', 'tech-craft.jpg'],
    reelSubtitle: 'Nhạc Rap & Công nghệ • Nhịp điệu cuối ngày',
  },
  {
    id: 'berlin-reel-03',
    index: '03',
    title: 'Hoành Sơn đến Huế — Hành trình 2022–2026',
    category: 'Personal Story',
    duration: '00:12',
    description:
      'Tóm lược hành trình trưởng thành từ quê hương Hà Tĩnh đến những năm tháng Đại học Khoa học Huế.',
    sourceType: 'local',
    localFile: '', // Ví dụ: 'hue-journey.mp4' trong assets/videos/
    youtubeId: '',
    thumbnailKey: 'hero-editorial.jpg',
    thumbnailSource: 'profile',
    reelFrames: ['coastal-hatinh.svg', 'hue-architecture.svg'],
    reelSubtitle: 'Hoành Sơn, Hà Tĩnh → Đại học Khoa học Huế',
  },
];

export function resolveVideoThumbnail(item) {
  if (item.thumbnailSource === 'profile') {
    return getProfileImage(item.thumbnailKey);
  }
  return getGalleryImage(item.thumbnailKey);
}

export function resolveReelFrames(item) {
  return (item.reelFrames || [])
    .map((key) => getGalleryImage(key) || getProfileImage(key))
    .filter(Boolean);
}
