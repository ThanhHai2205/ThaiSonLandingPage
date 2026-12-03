import { useEffect, useRef, useState } from "react";
import { Img, link } from "../components/common.jsx";
import { PRODUCTS, SHOP, Tag } from "./ui.jsx";

/* ---------- Đọc tiếp: các bài khác cùng danh mục ---------- */
export function ReadNext({ s, g, slug }) {
  const list = g.posts.filter((p) => p.slug !== slug);
  /* Thiếu thì lấy thêm bài từ các danh mục khác cùng chuyên mục */
  s.groups.filter((x) => x !== g).forEach((x) => x.posts.forEach((p) => list.push(p)));
  return (
    <div className="q-next">
      <p className="q-side-k">Đọc tiếp trong</p>
      <h2><a {...link(g.url)}>{g.name}</a></h2>
      <ol>
        {list.slice(0, 3).map((p, i) => (
          <li key={p.slug}>
            <a {...link(p.url)}>
              <span className="q-next-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="q-next-ph"><Img src={p.img} alt="" /></span>
              <span className="q-next-t">{p.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Tiến độ đọc: vòng tròn % và số phút còn lại ---------- */
const R = 26;
const C = 2 * Math.PI * R;

export function ReadProgress({ target, total, s, g }) {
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
  return (
    <div className={`q-prog${done ? " done" : ""}`}>
      <div className="q-prog-row">
        <svg className="q-ring" viewBox="0 0 64 64" aria-hidden="true">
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
      <div className="q-prog-tags">
        <Tag name={s.name} href={s.url} />
        <Tag name={g.name} href={g.url} />
      </div>
    </div>
  );
}

/* ---------- Thức uống Thái Sơn: thẻ sản phẩm tự chuyển ---------- */
const DELAY = 5000;

export function ProductSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const still = useRef(typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const n = PRODUCTS.length;
  const go = (k) => setI((k + n) % n);

  /* Tự chuyển khi vạch thời gian dưới chấm chạy hết (dừng theo khi rê chuột) */
  const p = PRODUCTS[i];
  return (
    <div
      className={`q-slide${paused ? " paused" : ""}`}
      style={{ "--tone": p.tone }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Thức uống Thái Sơn"
    >
      <div className="q-slide-media">
        {PRODUCTS.map((x, k) => (
          <a key={x.name} className={`q-slide-img${k === i ? " on" : ""}`} {...link(SHOP)} tabIndex={k === i ? 0 : -1} aria-hidden={k !== i}>
            <span className="q-slide-blur" style={{ backgroundImage: `url("${x.img}")` }} aria-hidden="true" />
            <Img src={x.img} alt={x.name} />
          </a>
        ))}
        <span className="q-slide-badge">Thức uống Thái Sơn</span>
        <button className="q-slide-ar prev" type="button" aria-label="Sản phẩm trước" onClick={() => go(i - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <button className="q-slide-ar next" type="button" aria-label="Sản phẩm sau" onClick={() => go(i + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
      <div className="q-slide-tx">
        <div className="q-slide-copy" key={i} aria-live="polite">
          <small>{p.tag}</small>
          <h2>{p.name}</h2>
          {p.price && <b>{p.price}</b>}
        </div>
        <div className="q-dots" role="tablist" aria-label="Chọn sản phẩm">
          {PRODUCTS.map((x, k) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-label={x.name}
              className={k === i ? "on" : undefined}
              onClick={() => go(k)}
            >
              {k === i && !still.current && <i key={i} style={{ animationDuration: `${DELAY}ms` }} onAnimationEnd={() => go(i + 1)} />}
            </button>
          ))}
        </div>
        <a className="q-btn block sm" {...link(SHOP)}>Mua tại cửa hàng</a>
      </div>
    </div>
  );
}
