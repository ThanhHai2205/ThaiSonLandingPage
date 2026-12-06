import { useEffect, useState } from "react";

/* Định tuyến bằng hash để chạy được trên GitHub Pages.
   "#/..." là trang riêng; "#loi-song" ... là neo cuộn trên trang chủ. */
export function parseHash(h = window.location.hash) {
  if (!h.startsWith("#/")) return { name: "home", anchor: h.slice(1) || null };
  const parts = h.slice(2).split("/").filter(Boolean).map(decodeURIComponent);
  if (parts[0] === "bai" && parts[1]) return { name: "article", slug: parts[1] };
  if (parts[0] === "chuyen-muc" && parts[1]) return { name: "category", section: parts[1], group: parts[2] || null };
  if (parts[0] === "chinh-sach") return { name: "page", slug: "chinh-sach" };
  /* Trang quản trị: #/admin/bai-viet, #/admin/bai-viet/moi, #/admin/bai-viet/<id>, #/admin/danh-muc */
  if (parts[0] === "admin") return { name: "admin", sub: parts[1] || "bai-viet", id: parts[2] || null };
  return { name: "home", anchor: null };
}

export function useRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const on = () => setRoute(parseHash());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}
