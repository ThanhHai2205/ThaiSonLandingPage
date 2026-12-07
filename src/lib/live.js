import { useSyncExternalStore } from "react";
import TS from "../content/site.js";
import { rebase, withBase } from "./base.js";

/* Nội dung động từ Supabase. Trang công khai chỉ đọc (fetch thuần, không kéo thư viện Supabase
   vào bản của khách). Dữ liệu dựng lại vào TS.sections đúng dạng cũ nên các trang không phải sửa.
   Chưa cấu hình, database trống hoặc lỗi mạng: giữ nguyên dữ liệu tĩnh trong dự án. */
const BASE = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const hasBackend = Boolean(BASE && KEY);

/* Ảnh: "uploads/..." (ảnh có sẵn của trang) và địa chỉ đầy đủ giữ nguyên; đường dẫn khác là ảnh trong kho Supabase */
export const imgUrl = (p) => (!p ? "" : p.startsWith("uploads/") ? withBase(`/${p}`) : p.startsWith("/") ? withBase(p) : /^(https?:|data:|blob:)/.test(p) ? p : `${BASE}/storage/v1/object/public/media/${p}`);

async function rest(query, signal) {
  const r = await fetch(`${BASE}/rest/v1/${query}`, { headers: { apikey: KEY }, signal });
  if (!r.ok) throw new Error(`Supabase ${r.status}`);
  return r.json();
}

/* Số danh mục con tạo sẵn vị trí trong bố cục từng chuyên mục (SectionPage). Danh mục thêm sau nằm ở khối cuối */
export const SLOTS = { "loi-song": 3, "mon-ngon-que-viet": 3, "trai-nghiem": 4 };

export const fetchData = async (signal) => {
  const [cats, posts] = await Promise.all([
    rest("categories?select=id,parent_id,slug,name,description,sort_order&order=sort_order", signal),
    // Không chọn cột content: danh sách chỉ cần tiêu đề, ảnh nhỏ, ngày
    rest("posts?select=slug,title,thumb_path,published_at,category_id&status=eq.published&order=published_at.desc", signal),
  ]);
  if (!cats.length) throw new Error("Database chưa có dữ liệu");
  return { cats, posts };
};

/* Dựng lại TS.sections (cùng mảng, cùng dạng với site.js) */
let current = null; // dữ liệu đang hiển thị, để biết khi nào có thay đổi
export function applyContent(data) {
  current = data;
  const { cats, posts } = data;
  const byCat = new Map();
  for (const p of posts) {
    const list = byCat.get(p.category_id) || [];
    list.push({ title: p.title, slug: p.slug, url: withBase(`/bai/${p.slug}`), img: imgUrl(p.thumb_path), date: p.published_at || "" });
    byCat.set(p.category_id, list);
  }
  const order = (a, b) => a.sort_order - b.sort_order;
  const sections = cats.filter((c) => !c.parent_id).sort(order).map((r) => ({
    id: r.slug, name: r.name, lead: r.description, url: withBase(`/chuyen-muc/${r.slug}`),
    groups: cats.filter((c) => c.parent_id === r.id).sort(order).map((g) => ({
      id: g.id, name: g.name, desc: g.description, slug: g.slug, url: withBase(`/chuyen-muc/${r.slug}/${g.slug}`),
      posts: byCat.get(g.id) || [],
    })),
  }));
  TS.sections.splice(0, TS.sections.length, ...sections);
  TS.source = "db";
}

/* Bộ nhớ đệm: lần sau vào trang dùng ngay dữ liệu lưu rồi cập nhật ngầm, khỏi chờ mạng */
const CACHE = "ts-content-v1";
const readCache = () => { try { return JSON.parse(localStorage.getItem(CACHE)); } catch { return null; } };
const writeCache = (d) => { try { localStorage.setItem(CACHE, JSON.stringify(d)); } catch { /* đầy bộ nhớ: bỏ qua */ } };

let version = 0;
const subs = new Set();
const bump = () => { version++; subs.forEach((f) => f()); };
export const useContentVersion = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => version, () => 0);

/* Tải lại từ database (sau khi admin sửa, hoặc cập nhật ngầm); chỉ vẽ lại khi dữ liệu có đổi */
export async function refreshContent() {
  if (!hasBackend) return;
  try {
    const data = await fetchData();
    if (JSON.stringify(data) !== JSON.stringify(current ?? readCache())) { writeCache(data); applyContent(data); bump(); }
  } catch { /* giữ dữ liệu đang có */ }
}

/* Gọi một lần trước khi vẽ trang. Có đệm: dùng ngay. Chưa có: chờ tối đa 2,5 giây rồi dùng dữ liệu tĩnh */
export async function initContent() {
  if (!hasBackend) return;
  const cached = readCache();
  if (cached) { applyContent(cached); refreshContent(); return; }
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 2500);
  try { const data = await fetchData(ctl.signal); writeCache(data); applyContent(data); } catch { /* dùng dữ liệu tĩnh */ }
  clearTimeout(timer);
}

/* Giữ các tab đang mở luôn mới:
   - tab khác (vd. trang quản trị) vừa ghi dữ liệu mới vào bộ nhớ đệm → áp dụng ngay;
   - quay lại tab sau một lúc → hỏi lại database (tối đa 30 giây một lần) */
if (hasBackend && typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== CACHE || !e.newValue) return;
    try { applyContent(JSON.parse(e.newValue)); bump(); } catch { /* bỏ qua dữ liệu hỏng */ }
  });
  let last = Date.now();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden || Date.now() - last < 30000) return;
    last = Date.now();
    refreshContent();
  });
}

/* Nội dung đầy đủ của một bài (chỉ tải khi mở bài). null = không có / chưa đăng */
export async function fetchArticle(slug) {
  const rows = await rest(`posts?select=title,cover_path,content&slug=eq.${encodeURIComponent(slug)}&limit=1`);
  const r = rows[0];
  return r ? { title: r.title, cover: imgUrl(r.cover_path), blocks: rebase(r.content, "blocks") } : null;
}
