import { Fragment, useEffect, useRef, useState } from "react";
import { withBase } from "../../lib/base.js";
import { supabase } from "../../lib/supabase.js";
import { navigate } from "../../lib/router.js";
import { imgUrl, refreshContent } from "../../lib/live.js";
import { slugify } from "../../content/site.js";
import { fromMarkup, toMarkup } from "./markup.js";
import { removeImages, resizeImage, thumbImage, uploadImage } from "./images.js";
import { postImages } from "./Posts.jsx";

let uid = 0;
const nid = () => ++uid;
const p2 = (n) => String(n).padStart(2, "0");
const toLocal = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}`;
};

/* ---------- Khối nội dung: dạng lưu (jsonb) ⇄ dạng đang soạn ---------- */
const oneLine = (segs) => toMarkup(segs).replace(/\n/g, " ");
function toEditor(b) {
  switch (b.type) {
    case "p": { const md = toMarkup(b.text); return { k: nid(), type: "p", raw: b, md, orig: md }; }
    case "h": { const md = toMarkup(b.text); return { k: nid(), type: "h", raw: b, level: b.level || 2, md, orig: md }; }
    case "list": { const md = (b.items || []).map(oneLine).join("\n"); return { k: nid(), type: "list", raw: b, ordered: !!b.ordered, md, orig: md }; }
    case "img": { const md = toMarkup(b.caption); return { k: nid(), type: "img", raw: b, src: b.src, alt: b.alt || "", w: b.w, h: b.h, md, orig: md }; }
    default: return { k: nid(), type: b.type, raw: b, kept: true }; // gallery, quote, video...: giữ nguyên
  }
}
function toBlock(e) {
  switch (e.type) {
    case "p": return !e.md.trim() ? null : e.raw && e.md === e.orig ? e.raw : { type: "p", text: fromMarkup(e.md) };
    case "h": return !e.md.trim() ? null : e.raw && e.md === e.orig && e.level === e.raw.level ? e.raw : { type: "h", level: e.level, text: fromMarkup(e.md) };
    case "list": {
      const lines = e.md.split("\n").filter((l) => l.trim());
      if (!lines.length) return null;
      return e.raw && e.md === e.orig && e.ordered === !!e.raw.ordered ? e.raw : { type: "list", ordered: e.ordered, items: lines.map(fromMarkup) };
    }
    case "img": return e.src ? { ...(e.raw || {}), type: "img", src: e.src, alt: e.alt, w: e.w, h: e.h, caption: fromMarkup(e.md) } : null;
    default: return e.raw;
  }
}
const LABEL = { p: "Đoạn văn", h: "Tiêu đề phụ", list: "Danh sách", img: "Ảnh" };

/* Xem trước chữ có định dạng */
function Preview({ md }) {
  const segs = fromMarkup(md);
  if (!segs.length) return null;
  return (
    <div className="adm-preview">
      {segs.map((s, i) => {
        if (s.t === "\n") return <br key={i} />;
        let el = s.t;
        if (s.b) el = <strong>{el}</strong>;
        if (s.i) el = <em>{el}</em>;
        if (s.href) el = <a href={s.href} onClick={(e) => e.preventDefault()}>{el}</a>;
        return <Fragment key={i}>{el}</Fragment>;
      })}
    </div>
  );
}

export default function PostEditor({ id }) {
  const isNew = id === "moi";
  const [cats, setCats] = useState(null);
  const [f, setF] = useState(null);
  const [blocks, setBlocks] = useState([]);
  const [slugAuto, setSlugAuto] = useState(isNew);
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");
  const uploaded = useRef([]); // ảnh tải lên trong lần soạn này (xoá nếu huỷ)
  const trash = useRef([]);   // ảnh bị thay / bỏ (xoá khi lưu thành công nếu không còn dùng)

  useEffect(() => {
    (async () => {
      const c = await supabase.from("categories").select("id,parent_id,name").order("sort_order");
      if (c.error) { setErr(c.error.message); return; }
      setCats(c.data);
      if (isNew) {
        setF({ title: "", slug: "", category_id: "", status: "draft", published_at: "", cover_path: "", thumb_path: "" });
        return;
      }
      const { data, error } = await supabase.from("posts").select("*").eq("id", id).single();
      if (error) { setErr("Không tìm thấy bài viết."); return; }
      setF({ title: data.title, slug: data.slug, category_id: data.category_id, status: data.status, published_at: toLocal(data.published_at), cover_path: data.cover_path || "", thumb_path: data.thumb_path || "" });
      setBlocks((data.content || []).map(toEditor));
    })();
  }, [id, isNew]);

  if (err && !f) return <p className="adm-err" role="alert">{err} <a href={withBase("/admin/bai-viet")}>Về danh sách</a></p>;
  if (!f || !cats) return <div className="loading" />;

  const set = (k, v) => setF((x) => ({ ...x, [k]: v, ...(k === "title" && slugAuto ? { slug: slugify(v) } : {}) }));
  const upd = (k, patch) => setBlocks((bs) => bs.map((b) => (b.k === k ? { ...b, ...patch } : b)));
  const move = (i, d) => setBlocks((bs) => { const a = [...bs], j = i + d; if (j < 0 || j >= a.length) return bs; [a[i], a[j]] = [a[j], a[i]]; return a; });
  const drop = (b) => { if (b.src) trash.current.push(b.src); setBlocks((bs) => bs.filter((x) => x.k !== b.k)); };
  const add = (type) => setBlocks((bs) => [...bs, { k: nid(), type, md: "", orig: "", level: 2, ordered: false, src: "", alt: "" }]);

  const guard = async (label, job) => {
    setBusy(label);
    setErr("");
    try { await job(); } catch (e) { setErr(e.message || String(e)); }
    setBusy("");
  };

  const onCover = (file) => guard("Đang xử lý ảnh bìa…", async () => {
    const name = f.slug || "bia";
    const [full, th] = await Promise.all([resizeImage(file), thumbImage(file)]);
    const [cover, thumb] = await Promise.all([uploadImage(full.blob, name), uploadImage(th.blob, `${name}-nho`)]);
    uploaded.current.push(cover, thumb);
    trash.current.push(f.cover_path, f.thumb_path);
    setF((x) => ({ ...x, cover_path: cover, thumb_path: thumb }));
  });

  const onImage = (b, file) => guard("Đang tải ảnh lên…", async () => {
    const { blob, w, h } = await resizeImage(file);
    const path = await uploadImage(blob, f.slug || "anh");
    uploaded.current.push(path);
    if (b.src) trash.current.push(b.src);
    upd(b.k, { src: path, w, h });
  });

  const save = (thenView) => guard("Đang lưu…", async () => {
    if (!f.title.trim() || !f.slug || !f.category_id) throw new Error("Cần nhập tiêu đề, đường dẫn (slug) và chọn danh mục.");
    const content = blocks.map(toBlock).filter(Boolean);
    const published = f.status === "published";
    const row = {
      title: f.title.trim(), slug: f.slug, category_id: f.category_id, status: f.status,
      published_at: f.published_at ? new Date(f.published_at).toISOString() : published ? new Date().toISOString() : null,
      cover_path: f.cover_path || null, thumb_path: f.thumb_path || null, content,
    };
    const q = isNew ? supabase.from("posts").insert(row).select("id").single() : supabase.from("posts").update(row).eq("id", id).select("id").single();
    const { data, error } = await q;
    if (error) throw new Error(error.code === "23505" ? "Đường dẫn (slug) này đã có ở bài khác." : error.message);
    const used = new Set([row.cover_path, row.thumb_path, ...content.filter((b) => b.type === "img").map((b) => b.src)]);
    removeImages(trash.current.filter((p) => !used.has(p)));
    uploaded.current = [];
    refreshContent();
    navigate(thenView && published ? `/bai/${f.slug}` : "/admin/bai-viet");
    void data;
  });

  const cancel = () => { removeImages(uploaded.current); navigate("/admin/bai-viet"); };

  const remove = () => guard("Đang xoá…", async () => {
    if (!window.confirm(`Xoá bài "${f.title}"? Không thể khôi phục.`)) return;
    const imgs = await postImages(id);
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) throw error;
    removeImages(imgs);
    refreshContent();
    navigate("/admin/bai-viet");
  });

  const roots = cats.filter((c) => !c.parent_id);
  return (
    <div className="adm-editor">
      <div className="adm-bar">
        <h1>{isNew ? "Thêm bài viết" : "Sửa bài viết"}</h1>
        <a href={withBase("/admin/bai-viet")} onClick={(e) => { e.preventDefault(); cancel(); }}>← Về danh sách</a>
      </div>

      <section className="adm-card adm-form">
        <label className="wide">Tiêu đề<input value={f.title} onChange={(e) => set("title", e.target.value)} /></label>
        <label>Đường dẫn (slug)
          <input value={f.slug} onChange={(e) => { setSlugAuto(false); setF({ ...f, slug: slugify(e.target.value) }); }} />
          {!isNew && <small>Đổi slug sẽ đổi địa chỉ bài; link cũ sẽ không còn hoạt động.</small>}
        </label>
        <label>Danh mục
          <select value={f.category_id} onChange={(e) => set("category_id", e.target.value)}>
            <option value="">— Chọn danh mục —</option>
            {roots.map((r) => (
              <optgroup key={r.id} label={r.name}>
                {cats.filter((c) => c.parent_id === r.id).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label>Trạng thái
          <select value={f.status} onChange={(e) => set("status", e.target.value)}>
            <option value="draft">Bản nháp (khách không thấy)</option>
            <option value="published">Đã đăng</option>
          </select>
        </label>
        <label>Ngày đăng<input type="datetime-local" value={f.published_at} onChange={(e) => set("published_at", e.target.value)} /><small>Để trống: lấy giờ lúc lưu. Đặt giờ tương lai: bài hiện ra khi đến giờ.</small></label>
        <div className="wide adm-cover">
          <span>Ảnh bìa (tự tạo ảnh nhỏ 324×160 cho danh sách bài)</span>
          <div className="adm-row">
            {f.cover_path && <img src={imgUrl(f.cover_path)} alt="Ảnh bìa" className="cover" />}
            {f.thumb_path && <img src={imgUrl(f.thumb_path)} alt="Ảnh nhỏ" className="thumb" />}
            <input type="file" accept="image/*" onChange={(e) => { const x = e.target.files[0]; e.target.value = ""; if (x) onCover(x); }} />
          </div>
        </div>
      </section>

      <h2 className="adm-h2">Nội dung</h2>
      <p className="adm-note">Chữ đậm: <code>**đậm**</code> · nghiêng: <code>*nghiêng*</code> · liên kết: <code>[chữ](https://...)</code> · xuống dòng: Enter.</p>
      {blocks.map((b, i) => (
        <section className="adm-block" key={b.k}>
          <div className="adm-bh">
            <strong>{LABEL[b.type] || `Khối ${b.type}`}</strong>
            <span className="adm-row">
              <button type="button" className="adm-btn" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Lên">↑</button>
              <button type="button" className="adm-btn" disabled={i === blocks.length - 1} onClick={() => move(i, 1)} aria-label="Xuống">↓</button>
              <button type="button" className="adm-btn del" onClick={() => drop(b)} aria-label="Xoá khối">✕</button>
            </span>
          </div>
          {b.kept && <p className="adm-note">Khối này giữ nguyên như bài gốc (chưa sửa được trong trình soạn).</p>}
          {b.type === "p" && <><textarea rows="5" value={b.md} onChange={(e) => upd(b.k, { md: e.target.value })} /><Preview md={b.md} /></>}
          {b.type === "h" && (
            <>
              <div className="adm-row">
                <select value={b.level} onChange={(e) => upd(b.k, { level: Number(e.target.value) })} aria-label="Cấp tiêu đề"><option value="2">Tiêu đề lớn</option><option value="3">Tiêu đề nhỏ</option></select>
                <input className="grow" value={b.md} onChange={(e) => upd(b.k, { md: e.target.value.replace(/\n/g, " ") })} />
              </div>
            </>
          )}
          {b.type === "list" && (
            <>
              <label className="adm-check"><input type="checkbox" checked={b.ordered} onChange={(e) => upd(b.k, { ordered: e.target.checked })} /> Đánh số</label>
              <textarea rows="4" placeholder="Mỗi dòng là một mục" value={b.md} onChange={(e) => upd(b.k, { md: e.target.value })} />
            </>
          )}
          {b.type === "img" && (
            <>
              {b.src && <img className="adm-img" src={imgUrl(b.src)} alt={b.alt} />}
              <input type="file" accept="image/*" onChange={(e) => { const x = e.target.files[0]; e.target.value = ""; if (x) onImage(b, x); }} />
              <input placeholder="Mô tả ảnh (alt)" value={b.alt} onChange={(e) => upd(b.k, { alt: e.target.value })} />
              <input placeholder="Chú thích dưới ảnh (không bắt buộc)" value={b.md} onChange={(e) => upd(b.k, { md: e.target.value.replace(/\n/g, " ") })} />
            </>
          )}
        </section>
      ))}
      <div className="adm-add">
        <span>Thêm khối:</span>
        {["p", "h", "img", "list"].map((t) => <button key={t} type="button" className="adm-btn" onClick={() => add(t)}>+ {LABEL[t]}</button>)}
      </div>

      <div className="adm-save">
        {err && <p className="adm-err" role="alert">{err}</p>}
        {busy && <span className="adm-busy">{busy}</span>}
        <button type="button" className="adm-btn pri" disabled={!!busy} onClick={() => save(false)}>Lưu</button>
        {f.status === "published" && <button type="button" className="adm-btn" disabled={!!busy} onClick={() => save(true)}>Lưu và xem bài</button>}
        <button type="button" className="adm-btn" disabled={!!busy} onClick={cancel}>Huỷ</button>
        {!isNew && <button type="button" className="adm-btn del" disabled={!!busy} onClick={remove}>Xoá bài</button>}
      </div>
    </div>
  );
}
