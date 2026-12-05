import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { reloadOnce } from "./lib/chunk.js";
import "./styles/site.css";
import "./styles/motion.css";

/* Vite báo lỗi nạp file phụ thuộc: xử lý như file code cũ */
window.addEventListener("vite:preloadError", (e) => {
  e.preventDefault();
  reloadOnce(e.payload).catch(() => {});
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
