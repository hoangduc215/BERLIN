# BERLIN — Hoàng Minh Đức (Personal Portfolio 2026)

Website portfolio cá nhân của **Hoàng Minh Đức**, được thiết kế theo phong cách **Warm Minimalism & Modern Editorial** — lưu giữ câu chuyện cá nhân, hành trình học vấn, sở thích (Bóng đá & Lionel Messi, Nhạc Rap, Công nghệ thông tin), nhật ký hình ảnh và video.

---

## Cấu trúc thư mục

```text
BERLIN/
├── .github/workflows/deploy.yml   # Workflow tự động build & deploy lên GitHub Pages
├── assets/
│   ├── images/
│   │   ├── gallery/               # Ảnh hiển thị trong Photo Gallery (tự động nhận ảnh mới)
│   │   └── profile/               # Ảnh đại diện Hero & About Me
│   └── videos/                    # Video cá nhân (.mp4 / .webm) cho Video Wall
├── public/
│   └── favicon.svg                # Biểu tượng tab trình duyệt
├── src/
│   ├── components/                # Các section & component tương tác (Hero, About, Journey, Gallery, VideoWall, Socials, Footer)
│   ├── data/
│   │   ├── profile.js             # Thông tin cá nhân, hành trình học vấn, sở thích
│   │   ├── gallery.js             # Metadata & bộ lọc cho Photo Gallery
│   │   ├── videos.js              # Cấu hình Video Wall (local hoặc YouTube)
│   │   └── socials.js             # File cấu hình riêng cho liên kết mạng xã hội & Email
│   ├── styles/                    # Hệ thống CSS (base, layout, components, animations)
│   ├── utils/                     # Khởi tạo icons (Lucide) và motion (GSAP)
│   └── main.js                    # Entry point
├── index.html
├── 404.html
├── package.json
└── vite.config.js                 # Cấu hình base path `/BERLIN/` cho GitHub Pages
```

---

## 1. Cài đặt Node.js

Website sử dụng **Vite** để phát triển và đóng gói production (không cần backend hay database).

- Kiểm tra xem máy đã có Node.js chưa bằng terminal:
  ```bash
  node -v
  npm -v
  ```
- Nếu chưa có, tải và cài đặt bản **Node.js LTS** (khuyến nghị v20 hoặc v22 trở lên) tại: https://nodejs.org/

---

## 2. Chạy website trên máy cá nhân (Local)

Mở terminal tại thư mục `BERLIN` và chạy:

```bash
npm install
npm run dev
```

Sau khi chạy xong, mở trình duyệt tại địa chỉ hiển thị trên terminal (thường là `http://localhost:5173`).

---

## 3. Thay ảnh và video cá nhân

### Thay ảnh đại diện (Hero & About Me)
1. Chuẩn bị ảnh của bạn và thay thế hai file trong thư mục `assets/images/profile/`:
   - `hero-editorial.jpg` (ảnh lớn ở Hero Section)
   - `about-portrait.jpg` (ảnh ở mục About Me)
2. Giữ nguyên tên file hoặc cập nhật tên file mới trong `src/components/Hero.js` và `src/components/About.js`.

### Thêm hoặc thay ảnh vào Photo Gallery
1. Chép file ảnh (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`) vào thư mục:
   ```text
   assets/images/gallery/
   ```
2. Hệ thống dùng `import.meta.glob` nên ảnh mới sẽ **tự động xuất hiện** trong Gallery.
3. Nếu muốn đặt tiêu đề, mô tả, danh mục (`life`, `football`, `music`, `tech`) và tỷ lệ khung hình (`portrait`, `tall`, `landscape`, `square`, `wide`), thêm mục tương ứng vào `GALLERY_METADATA` trong file `src/data/gallery.js`.

### Thêm video vào Video Wall
Có 2 cách trong file `src/data/videos.js`:

- **Cách 1 — Dùng file video cá nhân (local):**
  1. Chép file `.mp4` hoặc `.webm` vào thư mục `assets/videos/`.
  2. Trong `src/data/videos.js`, cập nhật card tương ứng:
     ```js
     sourceType: 'local',
     localFile: 'ten-video-cua-ban.mp4',
     ```
- **Cách 2 — Nhúng video YouTube:**
  1. Lấy ID của video YouTube (ví dụ link `https://www.youtube.com/watch?v=ABC123XYZ` thì ID là `ABC123XYZ`).
  2. Trong `src/data/videos.js`, cập nhật:
     ```js
     sourceType: 'youtube',
     youtubeId: 'ABC123XYZ',
     ```

---

## 4. Thay link mạng xã hội & Email

Mở file `src/data/socials.js` và thay các placeholder `YOUR_*` bằng đường dẫn thật của bạn:

```js
Facebook: 'https://facebook.com/ten-cua-ban'
YouTube:  'https://youtube.com/@kenh-cua-ban'
Zalo:     'https://zalo.me/so-dien-thoai'
GitHub:   'https://github.com/ten-github'
Instagram:'https://instagram.com/ten-instagram'
Email:    'email-cua-ban@example.com'
```

Những mục vẫn giữ placeholder `YOUR_*` sẽ tự động hiển thị trạng thái **Chưa gắn link** và không tạo liên kết giả.

---

## 5. Build bản Production

Kiểm tra build hoàn chỉnh trước khi đưa lên GitHub:

```bash
npm run build
```

Để xem thử bản build production (với base path `/BERLIN/`) ngay trên máy:

```bash
npm run preview
```

---

## 6. Đưa source code lên GitHub

1. Tạo một repository mới trên GitHub với tên chính xác là **`BERLIN`** (chế độ Public để dùng GitHub Pages miễn phí).
   > Lưu ý: Nếu bạn đặt tên repository khác `BERLIN`, hãy sửa dòng `base: command === 'build' || isPreview ? '/BERLIN/' : '/'` trong `vite.config.js` thành `'/TEN_REPO_CUA_BAN/'`.
2. Đẩy toàn bộ code trong thư mục `BERLIN` lên nhánh `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: BERLIN personal portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/BERLIN.git
   git push -u origin main
   ```

---

## 7. Bật GitHub Pages

Dự án đã có sẵn GitHub Actions workflow tại `.github/workflows/deploy.yml`.

1. Vào repository **`BERLIN`** trên GitHub → chọn tab **Settings**.
2. Ở menu bên trái, chọn **Pages**.
3. Tại mục **Build and deployment → Source**, chọn **GitHub Actions**.
4. Chờ workflow **Deploy BERLIN to GitHub Pages** ở tab **Actions** chạy xong (khoảng 1 phút).

---

## 8. Kiểm tra website online

Sau khi workflow hoàn tất, truy cập địa chỉ:

```text
https://<username>.github.io/BERLIN/
```

Kiểm tra các mục:
- Ảnh Hero, About Me, Gallery và Lightbox hiển thị đầy đủ.
- Video Wall mở popup mượt mà.
- Các liên kết mạng xã hội trỏ đúng trang cá nhân của bạn.
- Giao diện hiển thị tốt trên cả máy tính và điện thoại.
