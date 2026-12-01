import { useCallback, useEffect, useRef, useState } from "react";
import TS from "../data.js";
import { onPick } from "../nav.js";
import { Arrow } from "./Icons.jsx";
import Product from "./Product.jsx";
import SectionHead from "./SectionHead.jsx";
import traiNghiemBanner from "../assets/images/trai-nghiem-1100x440.jpg";
import { Img, Reveal, Side, link, order } from "./common.jsx";

const REDUCED = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Group({ g, index }) {
  const rail = useRef(null);
  const wrap = useRef(null);
  const drag = useRef(null);
  const [pos, setPos] = useState({ n: 1, at: 0 });
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [inView, setInView] = useState(false);
  const [flash, setFlash] = useState(false);

  /* Nháy sáng nhẹ khi được chọn từ danh mục */
  useEffect(() => onPick(2, (gi) => {
    if (gi !== index) return;
    setFlash(false);
    requestAnimationFrame(() => setFlash(true));
  }), [index]);

  /* Số vị trí trượt và vị trí hiện tại */
  const geo = () => {
    const el = rail.current;
    const kids = el.children;
    const step = kids.length > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : el.clientWidth;
    const max = el.scrollWidth - el.clientWidth;
    const n = max <= 2 ? 1 : Math.ceil(max / step - 0.05) + 1;
    return { step, max, n };
  };
  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const { step, max, n } = geo();
    const at = el.scrollLeft >= max - 4 ? n - 1 : Math.round(el.scrollLeft / step);
    setPos((p) => (p.n === n && p.at === at ? p : { n, at }));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(wrap.current);
    return () => { window.removeEventListener("resize", measure); io.disconnect(); };
  }, [measure]);

  const goIdx = (i) => {
    const el = rail.current;
    if (!el) return;
    const { step, max, n } = geo();
    const k = ((i % n) + n) % n;
    el.scrollTo({ left: Math.min(k * step, max), behavior: "smooth" });
  };
  const slide = (d) => goIdx(pos.at + d);

  /* Kéo bằng chuột để lướt ngang */
  const onDown = (e) => {
    setDown(true);
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, moved: false };
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      rail.current.classList.add("dragging");
    }
    if (d.moved) rail.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    setDown(false);
    const d = drag.current;
    drag.current = null;
    if (d?.moved) {
      rail.current.classList.remove("dragging");
      rail.current.dataset.justDragged = "1";
      setTimeout(() => { if (rail.current) delete rail.current.dataset.justDragged; }, 0);
    }
  };
  const onClickCapture = (e) => {
    if (rail.current?.dataset.justDragged) { e.preventDefault(); e.stopPropagation(); }
  };

  /* Tự lướt: chấm đang chọn "nạp" đầy thì chuyển sang ảnh kế tiếp */
  const paused = REDUCED || hover || down || !inView;

  return (
    <Reveal className={`tn-group${g.product ? " with-stage" : ""}${index % 2 ? " flip" : ""}${flash ? " flash" : ""}`} id={`tn-${index}`} onAnimationEnd={(e) => e.animationName === "glow" && setFlash(false)}>
      {/* Chai Thái Sơn trên "sân khấu" màu, xen kẽ trái/phải giữa các nhóm */}
      {g.product && (
        <div className="tn-stage" style={{ "--tone": g.product.tone || "#7FB241" }}>
          <span className="tn-ring" aria-hidden="true" />
          <Side p={g.product} className="tn-prod" />
        </div>
      )}
      <div className="tn-body">
      <div className="lbl">
        <h3><a {...link(g.url)}>{g.name}</a></h3>
        {g.desc && <p>{g.desc}</p>}
        <div className="rail-nav">
          <button aria-label="Trước" onClick={() => slide(-1)}><Arrow dir={-1} /></button>
          <button aria-label="Sau" onClick={() => slide(1)}><Arrow dir={1} /></button>
        </div>
      </div>
      <div className="rail-wrap" ref={wrap} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div
          className="rail stg"
          ref={rail}
          onScroll={measure}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={onUp}
          onClickCapture={onClickCapture}
          onDragStart={(e) => e.preventDefault()}
        >
          {g.posts.map((p, i) => (
            <a className="postcard" key={p.url} {...link(p.url)} style={order(i)}>
              <div className="ph"><Img src={p.img} alt={p.title} /></div>
              <h4>{p.title}</h4>
              <p className="clamp-2">{p.excerpt}</p>
            </a>
          ))}
        </div>
        {pos.n > 1 && (
          <div className={`dots${paused ? " paused" : ""}`} style={{ "--dur": `${4.5 + index * 0.4}s` }}>
            {Array.from({ length: pos.n }, (_, i) => (
              <button key={i} className={i === pos.at ? "on" : ""} aria-label={`${i + 1}`} onClick={() => goIdx(i)}>
                {i === pos.at && <i key={pos.at} onAnimationEnd={() => goIdx(pos.at + 1)} />}
              </button>
            ))}
          </div>
        )}
      </div>
      </div>
    </Reveal>
  );
}

export default function TraiNghiem() {
  const section = TS.sections[2];
  return (
    <section className="block" id={section.id}>
      <div className="wrap">
        <SectionHead num="03" section={section} />
        {/* Ảnh lớn giữ nguyên khung gốc, không cắt */}
        <Reveal className="tn-photo">
          <Img src={traiNghiemBanner} alt={section.name} />
        </Reveal>
        <Product id={section.id} />
        {section.groups.map((g, i) => <Group key={g.name} g={g} index={i} />)}
        <Product id="yoo" />
      </div>
    </section>
  );
}
