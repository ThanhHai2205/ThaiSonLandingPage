/* Chuyển chuyên mục, danh mục con và 84 bài viết từ file trong dự án vào Supabase.
   Chạy:  node scripts/seed-supabase.mjs
   Cần: đã chạy migration, đã có tài khoản admin trong Supabase Auth, và .env.local có
   VITE_SUPABASE_URL + VITE_SUPABASE_PUBLISHABLE_KEY.
   Email / mật khẩu admin nhập lúc chạy (hoặc biến môi trường ADMIN_EMAIL / ADMIN_PASSWORD), không lưu lại.
   Chạy lại nhiều lần được: bài và danh mục cùng slug chỉ được cập nhật, không nhân đôi. */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
if (fs.existsSync(path.join(root, ".env.local"))) process.loadEnvFile(path.join(root, ".env.local"));
const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) { console.error("Thiếu VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY trong .env.local"); process.exit(1); }

/* Hỏi một dòng; hidden = không hiện ký tự đang gõ (mật khẩu) */
function ask(question, hidden = false) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      rl._writeToOutput = (s) => { if (s.includes(question)) process.stdout.write(s); };
    }
    rl.question(question, (a) => { rl.close(); if (hidden) process.stdout.write("\n"); resolve(a.trim()); });
  });
}

const sb = createClient(url, key, { auth: { persistSession: false } });
const email = process.env.ADMIN_EMAIL || await ask("Email admin: ");
const password = process.env.ADMIN_PASSWORD || await ask("Mật khẩu admin: ", true);
const { error: authErr } = await sb.auth.signInWithPassword({ email, password });
if (authErr) { console.error("Đăng nhập thất bại:", authErr.message); process.exit(1); }

const { default: TS } = await import(pathToFileURL(path.join(root, "src/content/site.js")).href);
const articleDir = path.join(root, "src/content/articles");
const must = ({ data, error }, what) => { if (error) { console.error(`Lỗi ${what}:`, error.message); process.exit(1); } return data; };

/* ---- Danh mục ---- */
const existing = must(await sb.from("categories").select("id,parent_id,slug"), "đọc danh mục");
const idOf = new Map(existing.map((c) => [`${c.parent_id}|${c.slug}`, c.id]));

async function upsertCategory(row) {
  const k = `${row.parent_id}|${row.slug}`;
  if (idOf.has(k)) {
    const { slug, parent_id, locked, ...changes } = row; // slug, cấp cha, khoá giữ nguyên
    must(await sb.from("categories").update(changes).eq("id", idOf.get(k)), `cập nhật danh mục ${row.slug}`);
  } else {
    const [made] = must(await sb.from("categories").insert(row).select("id"), `thêm danh mục ${row.slug}`);
    idOf.set(k, made.id);
  }
  return idOf.get(k);
}

let catCount = 0;
const catOfPost = new Map();
for (const [si, s] of TS.sections.entries()) {
  const sid = await upsertCategory({ parent_id: null, slug: s.id, name: s.name, description: s.lead || "", sort_order: si, locked: true });
  catCount++;
  for (const [gi, g] of s.groups.entries()) {
    const gid = await upsertCategory({ parent_id: sid, slug: g.slug, name: g.name, description: g.desc || "", sort_order: gi, locked: true });
    catCount++;
    g.posts.forEach((p) => catOfPost.set(p.slug, gid));
  }
}
console.log(`Danh mục: ${catCount}`);

/* ---- Bài viết ---- */
const rows = [];
for (const s of TS.sections) for (const g of s.groups) for (const p of g.posts) {
  const art = JSON.parse(fs.readFileSync(path.join(articleDir, `${p.slug}.json`), "utf8"));
  rows.push({
    slug: p.slug,
    title: p.title,
    category_id: catOfPost.get(p.slug),
    cover_path: art.cover || p.img,
    thumb_path: p.img,
    content: art.blocks,
    status: "published",
    published_at: p.date,
  });
}
let done = 0;
for (let i = 0; i < rows.length; i += 10) {
  must(await sb.from("posts").upsert(rows.slice(i, i + 10), { onConflict: "slug" }), "ghi bài viết");
  done += Math.min(10, rows.length - i);
  process.stdout.write(`\rBài viết: ${done}/${rows.length}`);
}
console.log("");

const { count } = await sb.from("posts").select("*", { count: "exact", head: true });
console.log(`Xong. Trong database hiện có ${count} bài viết.`);
await sb.auth.signOut();
