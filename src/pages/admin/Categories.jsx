import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { refreshContent } from "../../lib/live.js";
import { slugify } from "../../content/site.js";

const blank = { name: "", slug: "", description: "" };

/* Form thêm / sửa một danh mục */
function Form({ init, locked, onSave, onCancel, saving }) {
  const [f, setF] = useState(init);
  const [auto, setAuto] = useState(!init.slug);
  const set = (k, v) => setF((x) => ({ ...x, [k]: v, ...(k === "name" && auto ? { slug: slugify(v) } : {}) }));
  return (
    <form className="adm-form inline" onSubmit={(e) => { e.preventDefault(); onSave(f); }}>
      <label>Tên<input value={f.name} onChange={(e) => set("name", e.target.value)} required /></label>
      <label>Đường dẫn (slug)
        <input value={f.slug} disabled={locked} onChange={(e) => { setAuto(false); setF({ ...f, slug: slugify(e.target.value) }); }} required pattern="[a-z0-9]+(-[a-z0-9]+)*" />
      </label>
      <label className="wide">Mô tả (hiện dưới tiêu đề khối)<textarea rows="2" value={f.description} onChange={(e) => set("description", e.target.value)} /></label>
      <div className="adm-row">
        <button className="adm-btn pri" disabled={saving}>{saving ? "Đang lưu…" : "Lưu"}</button>
        <button type="button" className="adm-btn" onClick={onCancel}>Huỷ</button>
      </div>
    </form>
  );
}

export default function Categories() {
  const [cats, setCats] = useState(null);
  const [counts, setCounts] = useState({});
  const [edit, setEdit] = useState(null); // id đang sửa, hoặc "new:<id chuyên mục>"
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const load = async () => {
    const [c, p] = await Promise.all([
      supabase.from("categories").select("*").order("sort_order"),
      supabase.from("posts").select("category_id").limit(5000),
    ]);
    if (c.error || p.error) { setErr((c.error || p.error).message); return; }
    const n = {};
    p.data.forEach((r) => { n[r.category_id] = (n[r.category_id] || 0) + 1; });
    setCats(c.data);
    setCounts(n);
  };
  useEffect(() => { load(); }, []);

  const done = async () => { setEdit(null); setErr(""); await load(); refreshContent(); };
  const fail = (e) => setErr(e.code === "23505" ? "Đường dẫn (slug) này đã có trong cùng chuyên mục." : e.message);

  const save = async (f, row, parent) => {
    setSaving(true);
    const body = { name: f.name.trim(), description: f.description.trim() };
    let res;
    if (row) {
      res = await supabase.from("categories").update(row.locked ? body : { ...body, slug: f.slug }).eq("id", row.id);
    } else {
      const sib = cats.filter((c) => c.parent_id === parent.id).map((c) => c.sort_order);
      res = await supabase.from("categories").insert({ ...body, slug: f.slug, parent_id: parent.id, sort_order: (sib.length ? Math.max(...sib) : -1) + 1 });
    }
    setSaving(false);
    if (res.error) fail(res.error); else done();
  };

  const remove = async (c) => {
    if (!window.confirm(`Xoá danh mục "${c.name}"?`)) return;
    const { error } = await supabase.from("categories").delete().eq("id", c.id);
    if (error) fail(error); else done();
  };

  if (!cats) return err ? <p className="adm-err" role="alert">Lỗi: {err}</p> : <div className="loading" />;
  const roots = cats.filter((c) => !c.parent_id);
  return (
    <>
      <div className="adm-bar"><h1>Danh mục</h1></div>
      <p className="adm-note">Danh mục mới thêm vào một chuyên mục sẽ hiện thành khối cuối trang chuyên mục đó. Danh mục gốc (có biểu tượng khoá) chỉ sửa được tên và mô tả; danh mục chỉ xoá được khi không còn bài viết.</p>
      {err && <p className="adm-err" role="alert">{err}</p>}
      {roots.map((r) => {
        const kids = cats.filter((c) => c.parent_id === r.id);
        return (
          <section className="adm-card" key={r.id}>
            <div className="adm-bar">
              <h2>{r.name}</h2>
              <div className="adm-row">
                <button type="button" className="adm-btn" onClick={() => setEdit(r.id)}>Sửa chuyên mục</button>
                <button type="button" className="adm-btn pri" onClick={() => setEdit(`new:${r.id}`)}>+ Thêm danh mục</button>
              </div>
            </div>
            {edit === r.id && <Form init={{ name: r.name, slug: r.slug, description: r.description }} locked saving={saving} onSave={(f) => save(f, r)} onCancel={() => setEdit(null)} />}
            {edit === `new:${r.id}` && <Form init={blank} saving={saving} onSave={(f) => save(f, null, r)} onCancel={() => setEdit(null)} />}
            <ul className="adm-list">
              {kids.map((c) => (
                <li key={c.id}>
                  <div className="adm-li">
                    <span>{c.locked && <span title="Danh mục gốc" aria-label="Danh mục gốc">🔒 </span>}<strong>{c.name}</strong> <small>/{c.slug} · {counts[c.id] || 0} bài</small></span>
                    <span className="adm-act">
                      <button type="button" className="adm-btn" onClick={() => setEdit(c.id)}>Sửa</button>
                      <button type="button" className="adm-btn del" disabled={c.locked || !!counts[c.id]} title={c.locked ? "Danh mục gốc không xoá được" : counts[c.id] ? "Còn bài viết, hãy chuyển bài sang danh mục khác trước" : ""} onClick={() => remove(c)}>Xoá</button>
                    </span>
                  </div>
                  {edit === c.id && <Form init={{ name: c.name, slug: c.slug, description: c.description }} locked={c.locked} saving={saving} onSave={(f) => save(f, c)} onCancel={() => setEdit(null)} />}
                </li>
              ))}
              {!kids.length && <li className="adm-empty">Chưa có danh mục con.</li>}
            </ul>
          </section>
        );
      })}
    </>
  );
}
