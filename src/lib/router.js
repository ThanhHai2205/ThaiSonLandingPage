import { useEffect, useState } from "react";
import { stripBase, withBase } from "./base.js";

/* Định tuyến bằng History API: địa chỉ thật (/bai/<slug>, /chuyen-muc/loi-song ...) để công cụ tìm kiếm
   lập chỉ mục từng trang. Máy chủ phải trả index.html cho mọi đường dẫn (vercel.json, vite dev đã có sẵn). */
/* Lúc dựng HTML trên máy build không có window: entry-server báo đường dẫn đang dựng */
let serverPath = "/";
export const setServerPath = (p) => { serverPath = p; };

export function parsePath(path = typeof window === "undefined" ? serverPath : window.location.pathname) {
  const parts = stripBase(path).split("/").filter(Boolean).map((s) => { try { return decodeURIComponent(s); } catch { return s; } });
  if (parts[0] === "bai" && parts[1]) return { name: "article", slug: parts[1] };
  if (parts[0] === "chuyen-muc" && parts[1]) return { name: "category", section: parts[1], group: parts[2] || null };
  if (parts[0] === "chinh-sach") return { name: "page", slug: "chinh-sach" };
  /* Trang quản trị: /admin/bai-viet, /admin/bai-viet/moi, /admin/bai-viet/<id>, /admin/danh-muc */
  if (parts[0] === "admin") return { name: "admin", sub: parts[1] || "bai-viet", id: parts[2] || null };
  return { name: "home" };
}

const EVENT = "ts:navigate";

/* Chuyển trang không tải lại. replace = thay mục hiện tại trong lịch sử (vd. chuyển hướng) */
export function navigate(url, { replace = false } = {}) {
  const u = new URL(withBase(url), window.location.origin);
  if (u.origin !== window.location.origin) { window.location.href = u.href; return; }
  const to = u.pathname + u.search + u.hash;
  if (to === window.location.pathname + window.location.search + window.location.hash) return;
  window.history[replace ? "replaceState" : "pushState"](null, "", to);
  window.dispatchEvent(new Event(EVENT));
}

/* Gọi một lần ở main.jsx, trước khi vẽ trang */
export function initRouter() {
  /* Địa chỉ cũ dạng #/bai/<slug> (đã chia sẻ trước đây) → địa chỉ mới /bai/<slug> */
  const legacy = () => {
    const h = window.location.hash;
    if (h.startsWith("#/")) { window.history.replaceState(null, "", withBase(h.slice(1))); window.dispatchEvent(new Event(EVENT)); }
  };
  legacy();
  window.addEventListener("hashchange", legacy);

  /* Bấm liên kết nội bộ: chuyển trang tại chỗ; chuột giữa, Ctrl/Cmd+bấm, target=_blank... để trình duyệt tự xử lý */
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.("a[href]");
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    const u = new URL(a.href, window.location.href);
    if (u.origin !== window.location.origin) return;
    if (/\.[a-z0-9]+$/i.test(u.pathname)) return; // file tĩnh (ảnh, pdf ...)
    if (u.pathname === window.location.pathname && u.search === window.location.search && u.hash) return; // neo trong trang
    e.preventDefault();
    navigate(u.pathname + u.search + u.hash);
  });
  window.addEventListener("popstate", () => window.dispatchEvent(new Event(EVENT)));
}

export function useRoute() {
  const [route, setRoute] = useState(parsePath);
  useEffect(() => {
    const on = () => setRoute(parsePath());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return route;
}
