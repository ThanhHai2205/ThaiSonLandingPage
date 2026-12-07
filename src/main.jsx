import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { reloadOnce } from "./lib/chunk.js";
import { applyContent, initContent, refreshContent } from "./lib/live.js";
import { setPreload } from "./lib/preload.js";
import { initRouter, parsePath } from "./lib/router.js";
import "./styles/site.css";
import "./styles/motion.css";

/* Vite báo lỗi nạp file phụ thuộc: xử lý như file code cũ */
window.addEventListener("vite:preloadError", (e) => {
  e.preventDefault();
  reloadOnce(e.payload).catch(() => {});
});

initRouter();

const root = document.getElementById("root");
const app = <StrictMode><App /></StrictMode>;
const trim = (p) => p.replace(/\/+$/, "") || "/";
const pre = window.__PRELOAD__;

/* Trang đã được dựng sẵn HTML lúc build (scripts/prerender.mjs), đúng với địa chỉ đang mở:
   dùng luôn dữ liệu nhúng kèm rồi hydrate, không chờ mạng. Cập nhật mới nhất lấy ngầm sau đó. */
if (pre && root.dataset.ssr && trim(root.dataset.ssr) === trim(window.location.pathname)) {
  setPreload(pre);
  if (pre.data) { applyContent(pre.data); refreshContent(); }
  /* Trang bài tải riêng: nạp xong rồi mới hydrate để khớp HTML có sẵn */
  const r = parsePath();
  (r.name === "article" || r.name === "page" ? import("./pages/ArticlePage.jsx").catch(reloadOnce) : Promise.resolve())
    .finally(() => hydrateRoot(root, app));
} else {
  /* Dev, trang quản trị, địa chỉ chưa dựng sẵn: nạp nội dung từ Supabase (nếu có) rồi vẽ; lỗi thì dùng dữ liệu tĩnh */
  initContent().finally(() => createRoot(root).render(app));
}
