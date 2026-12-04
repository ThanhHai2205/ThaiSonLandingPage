/*
 * Tải nguyên văn nội dung bài viết từ thaisonfoods.vn về src/articles/*.json
 * Chạy: node scripts/scrape-articles.mjs            (tải lại tất cả)
 *       node scripts/scrape-articles.mjs --missing  (chỉ tải bài chưa có file .json)
 * Chỉ lấy lại nội dung (chữ + ảnh) — không sửa, không thêm chữ.
 */
import { access, mkdir, writeFile } from "node:fs/promises";
import { parse } from "node-html-parser";
import TS from "../src/data.js";

const SITE = "https://thaisonfoods.vn";
const OUT = new URL("../src/articles/", import.meta.url);
const UA = "Mozilla/5.0 (compatible; landing-page-builder)";

const slugOf = (url) => url.replace(SITE, "").replace(/^\/|\/$/g, "");

/* Danh sách cần tải: mọi bài trong data + bài của slider + trang chính sách */
const pages = new Map();
TS.sections.forEach((s) => s.groups.forEach((g) => g.posts.forEach((p) => pages.set(p.slug, p.src))));
Object.values(TS.products).forEach((p) => p.slides?.forEach((s) => s.url.startsWith(SITE) && pages.set(slugOf(s.url), s.url)));
pages.set("chinh-sach", TS.contact.policy);
const known = new Set(pages.keys());

const clean = (s) => s.replace(/ /g, " ").replace(/[ \t\r\n]+/g, " ");
const decode = (s) => parse(`<i>${s}</i>`).text;

/* Chuyển nội dung inline thành các đoạn chữ có định dạng */
function inline(node, fmt = {}, out = []) {
  for (const n of node.childNodes) {
    if (n.nodeType === 3) {
      const t = clean(decode(n.rawText));
      if (t) out.push({ t, ...fmt });
      continue;
    }
    if (n.nodeType !== 1) continue;
    const tag = n.tagName;
    if (tag === "BR") { out.push({ t: "\n" }); continue; }
    if (tag === "IMG" || tag === "SCRIPT" || tag === "STYLE") continue;
    const f = { ...fmt };
    if (tag === "STRONG" || tag === "B") f.b = true;
    if (tag === "EM" || tag === "I") f.i = true;
    if (tag === "A" && n.getAttribute("href")) {
      const href = n.getAttribute("href");
      const sl = href.startsWith(SITE) ? slugOf(href.split("#")[0].split("?")[0]) : null;
      f.href = sl && known.has(sl) ? `#/bai/${sl}` : href;
    }
    inline(n, f, out);
  }
  return out;
}

/* Gộp các đoạn liền nhau cùng định dạng, bỏ khoảng trắng thừa đầu/cuối */
function tidy(segs) {
  const r = [];
  for (const s of segs) {
    const last = r[r.length - 1];
    if (last && last.b === s.b && last.i === s.i && last.href === s.href && s.t !== "\n" && last.t !== "\n") last.t += s.t;
    else r.push({ ...s });
  }
  while (r.length && !r[0].t.trim()) r.shift();
  while (r.length && !r[r.length - 1].t.trim()) r.pop();
  if (r.length) { r[0].t = r[0].t.replace(/^\s+/, ""); r[r.length - 1].t = r[r.length - 1].t.replace(/\s+$/, ""); }
  return r.map((s) => Object.fromEntries(Object.entries(s).filter(([, v]) => v !== undefined)));
}

const imgOf = (img) => {
  const src = img.getAttribute("data-src") || img.getAttribute("src") || "";
  if (!src || src.startsWith("data:")) return null;
  return {
    src,
    alt: clean(img.getAttribute("alt") || "").trim(),
    w: +img.getAttribute("width") || undefined,
    h: +img.getAttribute("height") || undefined,
  };
};

function blocks(node, out = []) {
  for (const n of node.childNodes) {
    if (n.nodeType === 3) {
      const t = clean(decode(n.rawText)).trim();
      if (t) out.push({ type: "p", text: [{ t }] });
      continue;
    }
    if (n.nodeType !== 1) continue;
    const tag = n.tagName;
    const cls = n.getAttribute("class") || "";
    if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(tag) || /sharedaddy|jp-relatedposts|td-a-rec|code-block/.test(cls)) continue;

    if (tag === "FIGURE" || (tag === "DIV" && /wp-caption/.test(cls))) {
      const imgs = n.querySelectorAll("img").map(imgOf).filter(Boolean);
      const cap = n.querySelector("figcaption, .wp-caption-text");
      const caption = cap ? tidy(inline(cap)) : [];
      const iframe = n.querySelector("iframe");
      if (iframe) { pushVideo(iframe, out); continue; }
      if (imgs.length > 1) out.push({ type: "gallery", images: imgs, caption });
      else if (imgs.length === 1) out.push({ type: "img", ...imgs[0], caption });
      else blocks(n, out);
      continue;
    }
    if (tag === "IMG") { const im = imgOf(n); if (im) out.push({ type: "img", ...im, caption: [] }); continue; }
    if (tag === "IFRAME") { pushVideo(n, out); continue; }
    if (/^H[1-6]$/.test(tag)) { const text = tidy(inline(n)); if (text.length) out.push({ type: "h", level: +tag[1], text }); continue; }
    if (tag === "UL" || tag === "OL") {
      const items = n.querySelectorAll("li").map((li) => tidy(inline(li))).filter((x) => x.length);
      if (items.length) out.push({ type: "list", ordered: tag === "OL", items });
      continue;
    }
    if (tag === "BLOCKQUOTE") { const text = tidy(inline(n)); if (text.length) out.push({ type: "quote", text }); continue; }
    if (tag === "P") {
      const imgs = n.querySelectorAll("img").map(imgOf).filter(Boolean);
      const text = tidy(inline(n));
      imgs.forEach((im) => out.push({ type: "img", ...im, caption: [] }));
      if (text.length && text.some((s) => s.t.trim())) out.push({ type: "p", text });
      continue;
    }
    if (tag === "HR") { out.push({ type: "hr" }); continue; }
    blocks(n, out);
  }
  return out;
}

function pushVideo(iframe, out) {
  const src = iframe.getAttribute("data-src") || iframe.getAttribute("src") || "";
  const m = src.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{6,})/);
  if (m) out.push({ type: "video", id: m[1] });
}

async function scrape(slug, url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const root = parse(await res.text());
  const title = clean(root.querySelector("h1.tdb-title-text, h1.entry-title, .tdb_title h1, h1")?.text || "").trim();
  const bg = root.querySelector(".tdb_single_bg_featured_image")?.toString().match(/url\(['"]?([^'")]+)['"]?\)/);
  const cover = bg?.[1] || root.querySelector('meta[property="og:image"]')?.getAttribute("content") || null;
  const content = root.querySelector(".tdb_single_content .tdb-block-inner") || root.querySelector(".td-page-content, .td-post-content, .entry-content");
  if (!content) throw new Error(`no content: ${url}`);
  const body = blocks(content);
  const date = root.querySelector('meta[property="article:published_time"]')?.getAttribute("content")
    || root.querySelector("time[datetime]")?.getAttribute("datetime") || null;
  return { slug, url, title, cover, date, blocks: body };
}

await mkdir(OUT, { recursive: true });
const exists = (slug) => access(new URL(`${slug}.json`, OUT)).then(() => true, () => false);
let list = [...pages.entries()];
if (process.argv.includes("--missing")) {
  const have = await Promise.all(list.map(([slug]) => exists(slug)));
  list = list.filter((_, i) => !have[i]);
  pages.clear();
  list.forEach(([slug, url]) => pages.set(slug, url));
}
let done = 0;
const failed = [];
async function worker() {
  while (list.length) {
    const [slug, url] = list.shift();
    try {
      const a = await scrape(slug, url);
      await writeFile(new URL(`${slug}.json`, OUT), JSON.stringify(a, null, 1));
      done++;
      console.log(`✓ ${slug}  (${a.blocks.length} khối)`);
    } catch (e) {
      failed.push(slug);
      console.log(`✗ ${slug}  ${e.message}`);
    }
  }
}
await Promise.all([worker(), worker(), worker()]);
console.log(`\nXong ${done}/${pages.size}.${failed.length ? " Lỗi: " + failed.join(", ") : ""}`);
