import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = path.resolve(".");
/* Ảnh gốc / file thiết kế đang được chép hoặc lưu bị Windows khóa, làm máy chủ chạy thử
   sập (EBUSY). Không theo dõi: design/, .cache/, file PSD và ảnh để tạm ở thư mục gốc. */
const ignoredWatch = (file) => {
  const rel = path.relative(root, file).split(path.sep);
  return rel[0] === "design" || rel[0] === ".cache" || /\.psd$/i.test(file)
    || (rel.length === 1 && /\.(jpe?g|png|webp|gif|tiff?)$/i.test(rel[0]));
};

/* Địa chỉ gốc của trang. Mặc định "/" (tên miền riêng, Vercel). Đặt BASE_PATH=/ThaiSonLandingPage/ khi chạy ở thư mục con (GitHub Pages) */
const seg = (process.env.BASE_PATH || "").split("/").filter(Boolean).join("/");
const base = seg ? `/${seg}/` : "/";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  /* Địa chỉ tuyệt đối (có / ở đầu): trang con như /bai/<slug> vẫn tìm đúng file js, css, ảnh */
  base,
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
