/*
 * Dựng sẵn HTML cho từng trang (trang chủ, chuyên mục, danh mục con, bài viết, chính sách).
 * Chạy tự động trong `npm run build`, sau khi đã build xong phần trình duyệt (dist) và phần máy chủ (dist-server).
 *
 * Mỗi trang ra một file dist/<đường dẫn>/index.html có sẵn nội dung, <title>, mô tả, và dữ liệu nhúng
 * (window.__PRELOAD__) để trình duyệt hydrate ngay mà không phải tải lại.
 * dist/shell.html là khung rỗng cũ, dùng cho các đường dẫn không dựng sẵn (vd. /admin): xem vercel.json.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const DIST = path.resolve("dist");
const SERVER = path.resolve("dist-server");
const CONCURRENCY = 6;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/* JSON nhúng trong <script>: chặn "</script>" và ký tự phân dòng đặc biệt */
const jsonForScript = (o) => JSON.stringify(o).replace(/</g, "\\u003c").split(String.fromCharCode(0x2028)).join("\\u2028").split(String.fromCharCode(0x2029)).join("\\u2029");

const template = await fs.readFile(path.join(DIST, "index.html"), "utf8");
await fs.writeFile(path.join(DIST, "shell.html"), template);
/* GitHub Pages trả 404.html cho địa chỉ không có file (vd. /admin): cùng khung rỗng nên trang vẫn chạy */
await fs.writeFile(path.join(DIST, "404.html"), template);

const need = (re, what) => { if (!re.test(template)) throw new Error(`dist/index.html thiếu ${what}, không thay được`); };
need(/<title>[^<]*<\/title>/, "<title>");
need(/<meta name="description" content="[^"]*" \/>/, "meta description");
need(/<div id="root"><\/div>/, '<div id="root"></div>');

const server = await import(pathToFileURL(path.join(SERVER, "entry-server.js")).href);

console.log("Dựng HTML: lấy nội dung...");
const data = await server.loadContent();
console.log(data ? `  nguồn: Supabase (${data.posts.length} bài)` : "  nguồn: dữ liệu tĩnh trong dự án");

/* Địa chỉ chính thức của site (canonical, og:url, ảnh chia sẻ, sitemap đều cần địa chỉ đầy đủ):
   biến SITE_URL (.env.local hoặc Environment Variables của Vercel), không có thì lấy tên miền production của Vercel */
const env = { ...loadEnv("production", process.cwd(), ""), ...process.env };
const rawSite = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : "");
/* Trang đặt ở thư mục con (GitHub Pages): BASE_PATH=/ThaiSonLandingPage/, khớp với `base` trong vite.config.js */
const BASE = (env.BASE_PATH || "").split("/").filter(Boolean).map((x) => "/" + x).join("");
const withBase = (p) => (BASE && !(p === BASE || p.startsWith(BASE + "/")) ? BASE + p : p);
let ORIGIN = "";
try { if (rawSite) ORIGIN = new URL(/^https?:\/\//.test(rawSite) ? rawSite : `https://${rawSite}`).origin; } catch { /* SITE_URL sai định dạng: coi như chưa đặt */ }
const SITE = ORIGIN ? ORIGIN + BASE : ""; // gốc của trang, không có / cuối
const PREVIEW = env.VERCEL_ENV === "preview"; // bản xem thử của Vercel: không cho công cụ tìm kiếm lập chỉ mục
if (!SITE) console.warn("  CẢNH BÁO: chưa có SITE_URL nên bỏ qua canonical, og:url, og:image, JSON-LD và sitemap.xml. Đặt SITE_URL=https://tên-miền-của-bạn");
else console.log(`  địa chỉ site: ${SITE}`);

const abs = (u) => (/^https?:/.test(u) ? u : new URL(withBase(u), ORIGIN).href);
/* Địa chỉ trang: có / cuối, đúng dạng máy chủ tĩnh (GitHub Pages) chuyển hướng tới, để canonical và sitemap khớp */
const absPage = (u) => { const a = abs(u); return a.endsWith("/") ? a : a + "/"; };
const attr = (s) => esc(String(s));
const meta = (k, v, name = "property") => `    <meta ${name}="${k}" content="${attr(v)}" />`;
const dateOnly = (d) => (/^\d{4}-\d{2}-\d{2}/.test(d || "") ? d.slice(0, 10) : null);

/* Thẻ <head> riêng của từng trang: robots, canonical, Open Graph (Facebook, Zalo), Twitter */
function headTags(url, r) {
  const m = r.meta;
  const lines = [];
  if (m.noindex || PREVIEW) lines.push(meta("robots", "noindex,follow", "name"));
  if (SITE && !m.noindex) lines.push(`    <link rel="canonical" href="${attr(absPage(url))}" />`);
  lines.push(meta("og:site_name", server.SITE_INFO.name), meta("og:locale", "vi_VN"), meta("og:type", m.type), meta("og:title", r.title), meta("og:description", r.description));
  if (SITE) lines.push(meta("og:url", absPage(url)), meta("og:image", abs(m.image)));
  if (m.type === "article" && m.published) lines.push(meta("article:published_time", m.published));
  lines.push(meta("twitter:card", "summary_large_image", "name"), meta("twitter:title", r.title, "name"), meta("twitter:description", r.description, "name"));
  if (SITE) lines.push(meta("twitter:image", abs(m.image), "name"));
  return lines.join("\n");
}

/* Ảnh đầu trang (slider) là nền CSS nên trình duyệt chỉ biết tới khi dựng xong giao diện: báo trước để tải sớm hơn (LCP) */
function preloadHero(html) {
  const m = html.match(/class="slide on" style="background-image:url\(&quot;([^&]+)&quot;\)/);
  return m ? `    <link rel="preload" as="image" href="${attr(m[1])}" fetchpriority="high" />\n` : "";
}

/* Dữ liệu có cấu trúc (JSON-LD): thương hiệu, bài viết, đường dẫn chuyên mục */
function jsonLd(url, r) {
  if (!SITE) return "";
  const m = r.meta;
  const info = server.SITE_INFO;
  const org = { "@type": "Organization", "@id": `${SITE}/#organization`, name: info.name, url: `${SITE}/`, logo: { "@type": "ImageObject", url: abs(info.logo) }, sameAs: info.social,
    contactPoint: [{ "@type": "ContactPoint", telephone: info.telephone, contactType: "customer service", areaServed: "VN", availableLanguage: "vi" }],
    address: { "@type": "PostalAddress", streetAddress: info.address, addressCountry: "VN" } };
  const graph = [org];
  if (url === "/") graph.push({ "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: info.name, description: r.description, inLanguage: "vi", publisher: { "@id": org["@id"] } });
  if (m.type === "article") {
    graph.push({ "@type": "Article", "@id": `${absPage(url)}#article`, headline: r.title.replace(/ \| [^|]*$/, ""), description: r.description, image: [abs(m.image)], ...(m.published && { datePublished: m.published, dateModified: m.published }),
      inLanguage: "vi", mainEntityOfPage: { "@type": "WebPage", "@id": absPage(url) }, author: { "@id": org["@id"] }, publisher: { "@id": org["@id"] } });
  }
  if (m.crumbs.length > 1) {
    graph.push({ "@type": "BreadcrumbList", itemListElement: m.crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absPage(c.path) })) });
  }
  return `    <script type="application/ld+json">${jsonForScript({ "@context": "https://schema.org", "@graph": graph })}</script>\n`;
}

const routes = server.listRoutes();
const fileFor = (url) => path.join(DIST, ...url.split("/").filter(Boolean), "index.html");
const pages = []; // các trang đã dựng, để lập sitemap

async function build(url) {
  const r = await server.renderPage(url, data);
  if (!r) { console.warn(`  bỏ qua (không có nội dung): ${url}`); return false; }
  const html = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(r.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, () => `<meta name="description" content="${esc(r.description)}" />\n${headTags(url, r)}`)
    .replace('<div id="root"></div>', () => `<div id="root" data-ssr="${esc(withBase(url))}">${r.html}</div>`)
    .replace("</head>", () => `${preloadHero(r.html)}${jsonLd(url, r)}    <script>window.__PRELOAD__=${jsonForScript(r.preload)}</script>\n  </head>`);
  const file = fileFor(url);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);
  pages.push({ url, noindex: r.meta.noindex, lastmod: dateOnly(r.meta.published) });
  return true;
}

/* Trang chủ ghi sau cùng: dist/index.html là khung mà các trang khác đang dùng làm mẫu */
const home = routes.filter((u) => u === "/");
const rest = routes.filter((u) => u !== "/");
let done = 0;
const queue = [...rest];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) if (await build(queue.shift())) done++;
}));
for (const u of home) if (await build(u)) done++;

/* sitemap.xml: chỉ các trang cho phép lập chỉ mục. Trang chủ đứng đầu, bài mới nhất trước */
if (SITE && !PREVIEW) {
  const rank = (p) => (p.url === "/" ? 0 : p.url.startsWith("/bai/") ? 2 : 1);
  const list = pages.filter((p) => !p.noindex).sort((a, b) => rank(a) - rank(b) || (b.lastmod || "").localeCompare(a.lastmod || "") || a.url.localeCompare(b.url));
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...list.map((p) => `  <url><loc>${esc(absPage(p.url))}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ""}</url>`), "</urlset>", ""].join("\n");
  await fs.writeFile(path.join(DIST, "sitemap.xml"), xml);
  console.log(`  sitemap.xml: ${list.length} địa chỉ`);
}
/* robots.txt: chặn trang quản trị; bản xem thử của Vercel thì chặn hết */
const robots = PREVIEW ? ["User-agent: *", "Disallow: /"] : ["User-agent: *", "Allow: /", "Disallow: /admin", ...(SITE ? ["", `Sitemap: ${SITE}/sitemap.xml`] : [])];
await fs.writeFile(path.join(DIST, "robots.txt"), robots.join("\n") + "\n");

await fs.rm(SERVER, { recursive: true, force: true });
console.log(`Đã dựng sẵn ${done}/${routes.length} trang.`);
