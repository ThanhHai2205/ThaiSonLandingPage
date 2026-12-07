import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const root = path.resolve(".");
/* Ảnh gốc / file thiết kế đang được chép hoặc lưu bị Windows khóa, làm máy chủ chạy thử
   sập (EBUSY). Không theo dõi: design/, .cache/, file PSD và ảnh để tạm ở thư mục gốc. */
const ignoredWatch = (file) => {
  const rel = path.relative(root, file).split(path.sep);
  return rel[0] === "design" || rel[0] === ".cache" || /\.psd$/i.test(file)
    || (rel.length === 1 && /\.(jpe?g|png|webp|gif|tiff?)$/i.test(rel[0]));
};

/* Địa chỉ gốc của trang, đọc từ biến BASE_PATH (.env.local, .env.production hoặc biến môi trường của nơi deploy).
   Để trống = "/" (tên miền riêng như thaison.vn, Vercel). Thư mục con (GitHub Pages): BASE_PATH=/ten-repo/ */
const baseFrom = (mode) => {
  const seg = (loadEnv(mode, process.cwd(), "").BASE_PATH || "").split("/").filter(Boolean).join("/");
  return seg ? `/${seg}/` : "/";
};

export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react()],
  /* Địa chỉ tuyệt đối (có / ở đầu): trang con như /bai/<slug> vẫn tìm đúng file js, css, ảnh */
  base: baseFrom(mode),
  server: { watch: { ignored: ignoredWatch } },
  build: {
    /* Ảnh nhỏ (logo, chữ mục lục) vẫn để file riêng cho trình duyệt lưu đệm */
    assetsInlineLimit: 2048,
    rollupOptions: {
      output: {
        /* React tách riêng: đổi nội dung trang không làm tải lại thư viện */
        manualChunks: isSsrBuild ? undefined : { react: ["react", "react-dom"] },
      },
    },
  },
}));
