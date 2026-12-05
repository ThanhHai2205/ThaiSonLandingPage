import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  /* Đường dẫn tương đối: chạy được cả trên GitHub Pages lẫn tên miền riêng */
  base: "./",
  build: {
    /* Ảnh nhỏ (logo, chữ mục lục) vẫn để file riêng cho trình duyệt lưu đệm */
    assetsInlineLimit: 2048,
    rollupOptions: {
      output: {
        /* React tách riêng: đổi nội dung trang không làm tải lại thư viện */
        manualChunks: { react: ["react", "react-dom"] },
      },
    },
  },
});
