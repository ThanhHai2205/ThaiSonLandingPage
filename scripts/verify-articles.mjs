import { readdir, readFile } from "node:fs/promises";
import { parse } from "node-html-parser";
const dir = process.argv[2];
const norm = (s) => s.replace(/ /g, " ").replace(/\s+/g, "");
const files = (await readdir(dir)).filter((f) => f.endsWith(".json"));
let bad = 0;
for (const f of files) {
  const a = JSON.parse(await readFile(dir + f, "utf8"));
  const html = await (await fetch(a.url, { headers: { "User-Agent": "Mozilla/5.0" } })).text();
  const root = parse(html);
  const c = root.querySelector(".tdb_single_content .tdb-block-inner") || root.querySelector(".td-page-content, .td-post-content, .entry-content");
  c.querySelectorAll("script,style,noscript").forEach((n) => n.remove());
  const orig = norm(c.text);
  const mine = norm(a.blocks.flatMap((b) => [...(b.text || []), ...(b.caption || []), ...((b.items || []).flat())]).map((s) => s.t).join(""));
  const imgsO = c.querySelectorAll("img").length, imgsM = a.blocks.reduce((n, b) => n + (b.type === "img" ? 1 : b.type === "gallery" ? b.images.length : 0), 0);
  const ok = orig === mine && imgsO === imgsM;
  if (!ok) bad++;
  console.log(ok ? "OK " : "DIFF", f, orig.length, mine.length, "img", imgsO, imgsM);
}
console.log("khác biệt:", bad);
