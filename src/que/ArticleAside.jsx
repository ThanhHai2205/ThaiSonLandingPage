import { useEffect, useState } from "react";
import { Img, link } from "../components/common.jsx";
import { ArrowR, Tag } from "./ui.jsx";

/* Các bài để đọc tiếp: cùng danh mục trước, thiếu thì lấy từ danh mục khác cùng chuyên mục */
export function nextPosts(s, g, slug, n = 3) {
  const list = g.posts.filter((p) => p.slug !== slug).map((p) => ({ ...p, gname: g.name }));
  s.groups.filter((x) => x !== g).forEach((x) => x.posts.forEach((p) => list.push({ ...p, gname: x.name })));
  return list.slice(0, n);
}

/* ---------- Đọc tiếp ---------- */
export function ReadNext({ s, g, slug }) {
  const list = nextPosts(s, g, slug);
  return (
    <div className="q-next">
      <svg className="q-next-leaf" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M6 34C6 18 16 6 34 6c0 18-12 28-28 28z" />
        <path className="v" d="M8 32C15 24 22 17 31 9" />
      </svg>
      <p className="q-side-k">Đọc tiếp trong</p>
      <h2><a {...link(g.url)}>{g.name}</a></h2>
      <ol>
        {list.map((p, i) => (
          <li key={p.slug} style={{ "--i": i }}>
            <a {...link(p.url)}>
              <span className="q-next-ph">
                <Img src={p.img} alt="" />
                <span className="q-next-n">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <span className="q-next-tx">
                <small>{p.gname}</small>
                <span className="q-next-t">{p.title}</span>
              </span>
              <span className="q-next-go" aria-hidden="true"><ArrowR /></span>
            </a>
          </li>
        ))}
      </ol>
      <a className="q-next-all" {...link(g.url)}>Xem tất cả bài {g.name} <ArrowR /></a>
    </div>
  );
}

/* ---------- Tiến độ đọc: vòng tròn % và số phút còn lại ---------- */
const R = 26;
const C = 2 * Math.PI * R;

export function ReadProgress({ target, total, s, g, slug }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = target.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.45 - r.top) / r.height;
      setPct(Math.round(Math.min(1, Math.max(0, p)) * 100));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    update();
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [target]);

  const left = Math.max(1, Math.ceil(total * (1 - pct / 100)));
  const done = pct >= 98;
  const next = nextPosts(s, g, slug, 1)[0];
  return (
    <div className={`q-prog${done ? " done" : ""}`} style={{ "--pct": pct / 100 }}>
      <div className="q-prog-row">
        <svg className="q-ring" viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="q-ring-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#C9A227" />
              <stop offset="1" stopColor="#56653A" />
            </linearGradient>
          </defs>
          <circle className="trk" cx="32" cy="32" r={R} />
          <circle className="bar" cx="32" cy="32" r={R} style={{ strokeDasharray: C, strokeDashoffset: C * (1 - pct / 100) }} />
          {done
            ? <path className="ok" d="M23 32.5l6 6 12-13" />
            : <text x="32" y="32" dominantBaseline="central" textAnchor="middle">{pct}%</text>}
        </svg>
        <div role="status" aria-live="polite">
          <p className="q-side-k">{done ? "Hoàn thành" : "Đang đọc"}</p>
          <b>{done ? "Bạn đã đọc xong bài" : `Còn khoảng ${left} phút`}</b>
          <span>Cả bài khoảng {total} phút</span>
        </div>
      </div>
      <div className="q-prog-line" aria-hidden="true"><i /></div>
      {done && next ? (
        <a className="q-prog-next" {...link(next.url)}>
          <small>Bài tiếp theo</small>
          <span>{next.title}</span>
          <ArrowR />
        </a>
      ) : (
        <div className="q-prog-tags">
          <Tag name={s.name} href={s.url} />
          <Tag name={g.name} href={g.url} />
        </div>
      )}
    </div>
  );
}
