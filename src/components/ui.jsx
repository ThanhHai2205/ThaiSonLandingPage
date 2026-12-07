import { useEffect, useState } from "react";
import TS from "../content/site.js";
import { withBase } from "../lib/base.js";

export { UPLOADS } from "../content/site.js";
export const ext = { target: "_blank", rel: "noopener noreferrer" };
/* Trang nội bộ (/bai/..., /chuyen-muc/...) mở tại chỗ, liên kết ngoài mở tab mới */
export const link = (url) => (url && !(url.startsWith("/") && !url.startsWith("//")) ? { href: url, ...ext } : { href: url || undefined });

/* ---------- Biểu tượng ---------- */
export const SOCIAL = ["facebook", "instagram", "pinterest", "youtube"];
export const SOC_NAME = { facebook: "Facebook", instagram: "Instagram", pinterest: "Pinterest", youtube: "Youtube" };
export function Icon({ k }) {
  const glyphs = { facebook: "\ue818", instagram: "\ue81d", pinterest: "\ue825", youtube: "\ue836" };
  return <i className={`social-icon social-icon-${k}`} aria-hidden="true">{glyphs[k]}</i>;
}
export function Socials({ className, hrefs = TS.social }) {
  return (
    <div className={className}>
      {SOCIAL.map((k) => <a key={k} href={hrefs[k]} aria-label={SOC_NAME[k]} {...ext}><Icon k={k} /></a>)}
    </div>
  );
}
export const Chev = ({ dir = "r" }) => (
  <svg viewBox="0 0 8 8" aria-hidden="true"><path d={dir === "r" ? "M2.5 1l3 3-3 3" : "M5.5 1l-3 3 3 3"} /></svg>
);

/* ---------- Khối ---------- */
/* solo: tiêu đề đứng riêng (cách khối sau 48px); không solo: nằm trong khối bài (26px) */
export function BlockTitle({ children, solo, href, h1 }) {
  const H = h1 ? "h1" : "h4"; // h1: tiêu đề chính của trang (mỗi trang đúng một h1)
  return <H className={solo ? "bt solo" : "bt"}>{href ? <a href={href}>{children}</a> : <span>{children}</span>}</H>;
}

/* Ảnh hiển thị bằng nền (giống ảnh trong các khối của trang gốc) */
export function Pic({ src, w, h, href, pos, contain, className = "", style, label }) {
  const st = { backgroundImage: `url("${src}")`, aspectRatio: w && h ? `${w} / ${h}` : undefined, ...(pos && { backgroundPosition: pos }), ...style };
  const cls = `pic${contain ? " contain" : ""} ${className}`.trim();
  return href
    ? <a className={cls} style={st} {...link(href)} aria-label={label} />
    : <div className={cls} style={st} role={label ? "img" : undefined} aria-label={label} />;
}

/* Một bài: ảnh 324×160 + tiêu đề */
export function Post({ p, center, badge, last }) {
  return (
    <div className={`mod${center ? " c" : ""}${last ? " last" : ""}`}>
      <a className="th" href={p.url} title={p.title}>
        <img src={p.thumbnail || p.img} alt={p.title} width="324" height="160" loading="lazy" decoding="async" />
        {badge && <span className="badge">{badge}</span>}
      </a>
      <h3><a href={p.url} title={p.title}>{p.title}</a></h3>
    </div>
  );
}

/* "Xem tất cả" */
export const SeeAll = ({ href }) => (
  <a className="see-all" href={href}>
    <span className="sa-txt">Xem tất cả</span>
    <span className="sa-ic" aria-hidden="true"><Chev /></span>
  </a>
);

/* Lưới bài có nút trang trước / sau (như các khối ajax của tagDiv).
   more: đường dẫn "Xem tất cả" */
export function Posts({ posts, cols = 3, per = cols, pager = true, center, className = "", more }) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(posts.length / per));
  const shown = posts.slice(page * per, page * per + per);
  const nav = pager && pages > 1 && (
    <div className="pager">
      <button type="button" aria-label="Trang trước" disabled={page === 0} onClick={() => setPage(page - 1)}><Chev dir="l" /></button>
      <button type="button" aria-label="Trang sau" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}><Chev /></button>
    </div>
  );
  return (
    <div className={className}>
      <div className={shown.length > cols && !(pager && pages > 1) ? "grid multi" : "grid"} style={{ "--n": cols }}>
        {shown.map((p, k) => <Post key={p.slug} p={p} center={center} last={k >= Math.floor((shown.length - 1) / cols) * cols} />)}
      </div>
      {more ? (
        <div className="bfoot">
          {nav}
          <SeeAll href={more} />
        </div>
      ) : nav}
    </div>
  );
}

/* Slider chuyển ảnh mờ dần (Revolution Slider trên trang gốc) */
export function Slider({ slides, w, h, className = "", delay = 5000 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), delay);
    return () => clearInterval(t);
  }, [slides.length, delay, i]); // bấm dấu chấm thì đếm giờ lại từ đầu
  return (
    <div className={`slider ${className}`.trim()} style={{ aspectRatio: `${w} / ${h}` }}>
      {slides.map((s, k) => {
        const props = { className: `slide${k === i ? " on" : ""}`, style: { backgroundImage: `url("${s.img}")`, backgroundPosition: s.pos, backgroundSize: s.size }, "aria-label": s.title, "aria-hidden": k !== i };
        return s.url ? <a key={s.img} {...props} {...link(s.url)} /> : <div key={s.img} {...props} role="img" />;
      })}
      {slides.length > 1 && (
        <div className="dots">
          {slides.map((s, k) => <button key={s.img} type="button" className={k === i ? "on" : undefined} aria-label={`Ảnh ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />)}
        </div>
      )}
    </div>
  );
}

/* Bài mới nhất trước */
export const byDate = (a, b) => (b.date || "").localeCompare(a.date || "");
export const sectionPosts = (s) => s.groups.flatMap((g) => g.posts).sort(byDate);
export const groupPosts = (g) => [...g.posts].sort(byDate);
export const allPosts = () => TS.sections.flatMap(sectionPosts).sort(byDate);
export const section = (id) => TS.sections.find((s) => s.id === id);
export const group = (sid, name) => section(sid).groups.find((g) => g.name === name);

/* ---------- Khung trang ---------- */
export const W = ({ children, className = "" }) => <div className={`w ${className}`.trim()}>{children}</div>;
export const S32 = () => <div className="s32" />;
export const Desc = ({ children, className = "" }) => <p className={`desc ${className}`.trim()}>{children}</p>;

/* Tiêu đề tab trình duyệt */
export function useTitle(name) {
  useEffect(() => { document.title = name ? `${name} | Thái Sơn Foods` : "Thái Sơn Foods | Món ngon quê Việt"; }, [name]);
}

/* Đường dẫn trang "Xem tất cả": theo mục, hoặc "moi-nhat" = mọi bài */
export const ALL = "tat-ca";
export const allUrl = (sid) => withBase(`/chuyen-muc/${sid}/${ALL}`);

/* true khi màn hình khớp media query (vd. điện thoại), tự cập nhật khi xoay / đổi cỡ */
export function useMedia(query) {
  /* Lần vẽ đầu luôn false (khớp HTML dựng sẵn); useEffect bên dưới cập nhật ngay sau đó */
  const [on, setOn] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const h = () => setOn(m.matches);
    h();
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, [query]);
  return on;
}
export const PHONE = "(max-width: 767px)";
