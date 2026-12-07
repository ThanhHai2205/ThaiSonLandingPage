import { useEffect, useMemo, useState } from "react";
import { withBase } from "../../lib/base.js";
import { supabase } from "../../lib/supabase.js";
import { refreshContent } from "../../lib/live.js";
import { removeImages } from "./images.js";

const PER = 20;
const fmt = (iso) => (iso ? new Date(iso).toLocaleDateString("vi-VN") : "—");

/* Ảnh trong kho cần xoá khi xoá bài: ảnh bìa, ảnh nhỏ và ảnh trong nội dung */
export async function postImages(id) {
  const { data } = await supabase.from("posts").select("cover_path,thumb_path,content").eq("id", id).single();
  if (!data) return [];
  return [data.cover_path, data.thumb_path, ...(data.content || []).filter((b) => b.type === "img").map((b) => b.src)];
}

export default function Posts() {
  const [rows, setRows] = useState(null);
  const [cats, setCats] = useState([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const [err, setErr] = useState("");

  const load = async () => {
    // Không tải cột content (nặng): danh sách chỉ cần thông tin chung
    const [p, c] = await Promise.all([
      supabase.from("posts").select("id,slug,title,category_id,status,published_at,updated_at").order("updated_at", { ascending: false }).limit(1000),
      supabase.from("categories").select("id,parent_id,name").order("sort_order"),
    ]);
    if (p.error || c.error) { setErr((p.error || c.error).message); return; }
    setRows(p.data);
    setCats(c.data);
  };
  useEffect(() => { load(); }, []);

  const catName = useMemo(() => Object.fromEntries(cats.map((c) => [c.id, c.name])), [cats]);
  const children = cats.filter((c) => c.parent_id);
  const shown = useMemo(() => {
    const k = q.trim().toLowerCase();
    return (rows || []).filter((r) => (!k || r.title.toLowerCase().includes(k)) && (!cat || r.category_id === cat) && (!status || r.status === status));
  }, [rows, q, cat, status]);
  useEffect(() => setPage(0), [q, cat, status]);
  const pages = Math.max(1, Math.ceil(shown.length / PER));

  const remove = async (r) => {
    if (!window.confirm(`Xoá bài "${r.title}"? Không thể khôi phục.`)) return;
    const imgs = await postImages(r.id);
    const { error } = await supabase.from("posts").delete().eq("id", r.id);
    if (error) { setErr(error.message); return; }
    removeImages(imgs);
    await load();
    refreshContent();
  };

  if (err) return <p className="adm-err" role="alert">Lỗi: {err}</p>;
  if (!rows) return <div className="loading" />;
  return (
    <>
      <div className="adm-bar">
        <h1>Bài viết ({shown.length}{shown.length !== rows.length ? `/${rows.length}` : ""})</h1>
        <a className="adm-btn pri" href={withBase("/admin/bai-viet/moi")}>+ Thêm bài viết</a>
      </div>
      <div className="adm-filters">
        <input type="search" placeholder="Tìm theo tiêu đề…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Lọc theo danh mục">
          <option value="">Mọi danh mục</option>
          {children.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Lọc theo trạng thái">
          <option value="">Mọi trạng thái</option>
          <option value="published">Đã đăng</option>
          <option value="draft">Bản nháp</option>
        </select>
      </div>
      <div className="adm-scroll">
        <table className="adm-table">
          <thead><tr><th>Tiêu đề</th><th>Danh mục</th><th>Trạng thái</th><th>Ngày đăng</th><th /></tr></thead>
          <tbody>
            {shown.slice(page * PER, page * PER + PER).map((r) => (
              <tr key={r.id}>
                <td><a href={withBase(`/admin/bai-viet/${r.id}`)}>{r.title}</a></td>
                <td>{catName[r.category_id] || "—"}</td>
                <td><span className={`adm-tag ${r.status}`}>{r.status === "published" ? "Đã đăng" : "Nháp"}</span></td>
                <td>{fmt(r.published_at)}</td>
                <td className="adm-act">
                  <a className="adm-btn" href={withBase(`/admin/bai-viet/${r.id}`)}>Sửa</a>
                  {r.status === "published" && <a className="adm-btn" href={withBase(`/bai/${r.slug}`)} target="_blank" rel="noopener">Xem</a>}
                  <button type="button" className="adm-btn del" onClick={() => remove(r)}>Xoá</button>
                </td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan="5" className="adm-empty">Không có bài viết nào.</td></tr>}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <div className="adm-pager">
          <button type="button" className="adm-btn" disabled={page === 0} onClick={() => setPage(page - 1)}>‹ Trước</button>
          <span>Trang {page + 1}/{pages}</span>
          <button type="button" className="adm-btn" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Sau ›</button>
        </div>
      )}
    </>
  );
}
