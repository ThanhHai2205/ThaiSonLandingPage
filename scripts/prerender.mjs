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

const DIST = path.resolve("dist");
const SERVER = path.resolve("dist-server");
const CONCURRENCY = 6;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/* JSON nhúng trong <script>: chặn "</script>" và ký tự phân dòng đặc biệt */
const jsonForScript = (o) => JSON.stringify(o).replace(/</g, "\\u003c").split(String.fromCharCode(0x2028)).join("\\u2028").split(String.fromCharCode(0x2029)).join("\\u2029");

const template = await fs.readFile(path.join(DIST, "index.html"), "utf8");
await fs.writeFile(path.join(DIST, "shell.html"), template);

const need = (re, what) => { if (!re.test(template)) throw new Error(`dist/index.html thiếu ${what}, không thay được`); };
need(/<title>[^<]*<\/title>/, "<title>");
need(/<meta name="description" content="[^"]*" \/>/, "meta description");
need(/<div id="root"><\/div>/, '<div id="root"></div>');

const server = await import(pathToFileURL(path.join(SERVER, "entry-server.js")).href);

console.log("Dựng HTML: lấy nội dung...");
const data = await server.loadContent();
console.log(data ? `  nguồn: Supabase (${data.posts.length} bài)` : "  nguồn: dữ liệu tĩnh trong dự án");

const routes = server.listRoutes();
const fileFor = (url) => path.join(DIST, ...url.split("/").filter(Boolean), "index.html");

async function build(url) {
  const r = await server.renderPage(url, data);
  if (!r) { console.warn(`  bỏ qua (không có nội dung): ${url}`); return false; }
  const html = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(r.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, () => `<meta name="description" content="${esc(r.description)}" />`)
    .replace('<div id="root"></div>', () => `<div id="root" data-ssr="${esc(url)}">${r.html}</div>`)
    .replace("</head>", () => `    <script>window.__PRELOAD__=${jsonForScript(r.preload)}</script>\n  </head>`);
  const file = fileFor(url);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);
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

await fs.rm(SERVER, { recursive: true, force: true });
console.log(`Đã dựng sẵn ${done}/${routes.length} trang.`);
