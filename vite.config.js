import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  server: {
    watch: {
      /* Ảnh gốc / file thiết kế đang được chép hoặc lưu (Photoshop…) bị Windows khóa,
         làm máy chủ chạy thử sập với lỗi EBUSY. Web chỉ dùng bản trong HomePage/web. */
      ignored: [
        "**/*.psd",
        "**/src/assets/HomePage/*.{png,jpg,jpeg,webp}",
        "**/src/assets/HomePage/{02,03}/**",
        "**/src/assets/HomePage/web/anh bai viet/**",
      ],
    },
  },
});
