# Thái Sơn Foods — Món ngon quê Việt

Trang web Thái Sơn Foods viết bằng React + Vite, thay thế cho trang WordPress thaisonfoods.vn.
Mọi nội dung và hình ảnh đều nằm trong dự án; trang không tải gì từ máy chủ cũ.

```bash
npm install
npm run dev      # chạy thử tại http://localhost:5173
npm run build    # xuất bản vào thư mục dist/, kèm HTML dựng sẵn cho từng trang (SEO)
npm run build:spa # chỉ build phần trình duyệt, không dựng sẵn HTML (nhanh hơn)
# Đặt trang ở thư mục con (GitHub Pages) thì thêm BASE_PATH và SITE_URL, vd. trên PowerShell:
#   $env:BASE_PATH="ThaiSonLandingPage"; $env:SITE_URL="https://tên.github.io"; npm run build
# (workflow deploy.yml đã tự đặt hai biến này)
npm run img -- <ảnh hoặc thư mục> [thư mục đích] [--width=1920] [--crop=324x160]   # đổi ảnh sang WebP
```

## Supabase (backend)

1. Tạo dự án tại https://supabase.com/dashboard.
2. Chép `.env.example` thành `.env.local`, điền Project URL và khoá công khai (publishable / anon), rồi chạy lại `npm run dev`.
3. Để bản trên GitHub Pages dùng được: vào repo GitHub → Settings → Secrets and variables → Actions → tab Variables,
   tạo hai biến `VITE_SUPABASE_URL` và `VITE_SUPABASE_PUBLISHABLE_KEY`.
4. Dùng trong mã: `import { supabase } from "../lib/supabase.js"` (bằng `null` khi chưa cấu hình).
5. Bật Row Level Security cho mọi bảng. Không đưa khoá secret / service_role vào dự án này.

### Quản lý bài viết và danh mục động

- `supabase/migrations/*.sql`: tạo bảng `categories`, `posts`, luật truy cập (RLS) và kho ảnh `media`.
  Supabase local (`supabase start`) tự áp dụng; trên cloud thì dán vào SQL Editor.
- `node scripts/seed-supabase.mjs`: chuyển 3 chuyên mục, 10 danh mục, 84 bài từ file vào database
  (hỏi email / mật khẩu admin lúc chạy, không lưu). Chạy lại không bị trùng.
- Trang quản trị: `/admin` (đăng nhập bằng tài khoản tạo trong Supabase Auth; tắt đăng ký công khai).
  Thêm, sửa, xoá bài viết và danh mục, tải ảnh (tự đổi WebP, thu nhỏ).
- Trang khách đọc dữ liệu từ Supabase (có bộ nhớ đệm); chưa cấu hình, database trống hoặc lỗi mạng thì dùng dữ liệu tĩnh
  trong `src/content`. Danh mục thêm sau hiện ở khối cuối trang chuyên mục.

## Cấu trúc

```
index.html               trang gốc (tiêu đề, favicon, font)
public/
  favicon.png
  uploads/YYYY/MM/*.webp  ảnh bài viết, ảnh thu nhỏ, banner (giữ cấu trúc thư mục của WordPress cũ)
src/
  main.jsx, App.jsx      khởi động và định tuyến trang
  entry-server.jsx       dựng HTML từng trang lúc build (scripts/prerender.mjs gọi file này)
  lib/                   router.js (định tuyến theo địa chỉ thật: /bai/..., /chuyen-muc/...), chunk.js (tự tải lại khi có bản mới), supabase.js (kết nối backend)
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
