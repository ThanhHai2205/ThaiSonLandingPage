/* Dựng HTML từng trang lúc build (chạy bởi scripts/prerender.mjs, không đưa lên web).
   Dùng đúng App của trình duyệt nên HTML sinh ra khớp với trang chạy thật. */
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import ArticlePage from "./pages/ArticlePage.jsx";
import TS, { findPost } from "./content/site.js";
import { ALL, groupPosts, section } from "./components/ui.jsx";
import { applyContent, fetchArticle, fetchData, hasBackend } from "./lib/live.js";
import { parsePath, setServerPath } from "./lib/router.js";
import { setPreload } from "./lib/preload.js";

const loaders = import.meta.glob("./content/articles/*.json");
export const SITE_TITLE = "Thái Sơn Foods | Món ngon quê Việt";
export const SITE_DESC = "Thái Sơn Foods – Món ngon quê Việt: lối sống, ẩm thực và những trải nghiệm trên khắp mọi miền quê hương.";

/* Nội dung: từ Supabase nếu đã cấu hình (lỗi thì dừng build, giữ bản đang chạy), không thì dữ liệu tĩnh trong dự án.
   Trả về dữ liệu để nhúng vào từng trang cho trình duyệt dùng lại. */
export async function loadContent() {
  if (!hasBackend) return null;
  const data = await fetchData();
  applyContent(data);
  return data;
}

/* Mọi địa chỉ cần dựng sẵn */
export function listRoutes() {
  const routes = ["/", "/chinh-sach"];
  for (const s of TS.sections) {
    routes.push(`/chuyen-muc/${s.id}`, `/chuyen-muc/${s.id}/${ALL}`);
    for (const g of s.groups) {
      routes.push(`/chuyen-muc/${s.id}/${g.slug}`);
      for (const p of g.posts) routes.push(`/bai/${p.slug}`);
    }
  }
  return [...new Set(routes)];
}

async function loadArticle(slug, page) {
  if (TS.source === "db" && !page) return fetchArticle(slug);
  const load = loaders[`./content/articles/${slug}.json`];
  if (!load) return null;
  const m = await load();
  return m.default || m;
}

const text = (segs = []) => segs.map((s) => s.t).join("").replace(/\s+/g, " ").trim();
const cut = (s, n = 160) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");

/* Dựng một trang. null = địa chỉ không có nội dung (bỏ qua) */
export async function renderPage(url, data) {
  const route = parsePath(url);
  const articles = {};
  let title = null;
  let description = SITE_DESC;

  if (route.name === "article" || route.name === "page") {
    const a = await loadArticle(route.slug, route.name === "page");
    if (!a) return null;
    articles[route.slug] = a;
    title = findPost(route.slug)?.post.title || a.title;
    const first = a.blocks?.find((b) => b.type === "p" && text(b.text).length > 40);
    if (first) description = cut(text(first.text));
  } else if (route.name === "category") {
    const s = section(route.section);
    if (!s) return null;
    if (!route.group) { title = s.name; if (s.lead) description = cut(s.lead); }
    else if (route.group === ALL) title = s.name;
    else {
      const g = s.groups.find((x) => x.slug === route.group);
      if (!g) return null;
      title = g.name;
      description = `${g.name} – ${groupPosts(g).length} bài viết trong chuyên mục ${s.name} của Thái Sơn Foods.`;
    }
  }

  /* Đặt trạng thái chung ngay trước khi vẽ (sau mọi await), kẻo hai trang dựng song song ghi đè nhau */
  setServerPath(url);
  setPreload({ data, articles });
  const html = renderToString(<App Article={ArticlePage} />);
  return {
    html,
    title: title ? `${title} | Thái Sơn Foods` : SITE_TITLE,
    description,
    preload: { data, articles },
  };
}
