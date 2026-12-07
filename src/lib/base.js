/* Trang có thể nằm ở thư mục con (vd. GitHub Pages: https://tên.github.io/ThaiSonLandingPage/).
   BASE = "" khi ở gốc tên miền, hoặc "/ThaiSonLandingPage". Lấy từ `base` của Vite (biến BASE_PATH lúc build).
   Trong mã, đường dẫn nội bộ vẫn viết dạng "/bai/<slug>"; withBase thêm tiền tố khi tạo link, ảnh. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const inBase = (p) => p === BASE || p.startsWith(BASE + "/");
/* Thêm tiền tố (không thêm hai lần; bỏ qua địa chỉ đầy đủ http, "//", "#...") */
export const withBase = (p) => (BASE && typeof p === "string" && p.startsWith("/") && !p.startsWith("//") && !inBase(p) ? BASE + p : p);
/* Ngược lại: bỏ tiền tố để định tuyến theo đường dẫn "/bai/<slug>" */
export const stripBase = (p) => (BASE && inBase(p) ? p.slice(BASE.length) || "/" : p);

/* Nội dung bài (file JSON hoặc Supabase) có sẵn link, ảnh dạng "/uploads/...", "/bai/...": thêm tiền tố cho đúng chỗ đặt trang */
const KEYS = new Set(["cover", "src", "url", "img", "href", "figures"]);
export function rebase(o, key) {
  if (!BASE || o == null) return o;
  if (typeof o === "string") return KEYS.has(key) ? withBase(o) : o;
  if (Array.isArray(o)) return o.map((x) => rebase(x, key));
  if (typeof o === "object") return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rebase(v, k)]));
  return o;
}
