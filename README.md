# Thái Sơn Foods — Món ngon quê Việt

Trang web Thái Sơn Foods viết bằng React + Vite, thay thế cho trang WordPress thaisonfoods.vn.
Mọi nội dung và hình ảnh đều nằm trong dự án; trang không tải gì từ máy chủ cũ.

```bash
npm install
npm run dev      # chạy thử tại http://localhost:5173
npm run build    # xuất bản vào thư mục dist/
npm run img -- <ảnh hoặc thư mục> [thư mục đích] [--width=1920] [--crop=324x160]   # đổi ảnh sang WebP
```

## Cấu trúc

```
index.html               trang gốc (tiêu đề, favicon, font)
public/
  favicon.png
  uploads/YYYY/MM/*.webp  ảnh bài viết, ảnh thu nhỏ, banner (giữ cấu trúc thư mục của WordPress cũ)
src/
  main.jsx, App.jsx      khởi động và định tuyến trang
  lib/                   router.js (định tuyến #/...), chunk.js (tự tải lại khi có bản mới)
  content/
    site.js              chuyên mục, danh mục con, danh sách bài, liên hệ, mạng xã hội
    post-dates.js        ngày đăng từng bài
    articles/<slug>.json nội dung từng bài + bố cục cột bên (chỉ tải khi mở bài)
  components/            Layout (đầu/chân trang), ui (khối dùng chung), MilkScene (ảnh động)
  pages/                 Home, SectionPage (3 chuyên mục), GroupPage (danh mục / xem tất cả), ArticlePage
  styles/                site.css, milk-scene.css
  assets/
    fonts/               biểu tượng mạng xã hội
    images/              ảnh giao diện: home/, loi-song/, menu/, brand/
scripts/optimize-images.mjs   đổi JPG/PNG sang WebP, thu nhỏ / cắt khung
design/                  ảnh gốc, file PSD (không đưa lên git)
```

## Thêm ảnh

- **Ảnh giao diện** (slider, banner, logo): đổi sang WebP vào `src/assets/images/...` rồi `import` trong trang.
  `npm run img -- design/HomePage/anh01.png src/assets/images/home`
- **Ảnh bài viết**: đặt vào `public/uploads/YYYY/MM/` và ghi đường dẫn `uploads/YYYY/MM/ten-anh.webp` trong file bài.
  Ảnh thu nhỏ của bài dùng khung 324×160: `npm run img -- design/bia.jpg public/uploads/2027/01 --crop=324x160`
- Ảnh gốc / PSD để trong `design/` (không đưa lên web).

## Thêm bài viết

1. Tạo `src/content/articles/<slug>.json` (`title`, `cover`, `blocks`, tuỳ chọn `layout`).
2. Thêm `p("Tiêu đề", "<slug>", "YYYY/MM/anh-324x160.webp")` vào danh mục con trong `src/content/site.js`.
3. Thêm ngày đăng vào `src/content/post-dates.js`.
