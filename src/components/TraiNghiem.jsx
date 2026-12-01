import { useCallback, useEffect, useRef, useState } from "react";
import TS from "../data.js";
import { onPick } from "../nav.js";
import { Arrow } from "./Icons.jsx";
import { Img, Reveal, ext, order } from "./common.jsx";

function Group({ g, index }) {
  const rail = useRef(null);
  const drag = useRef(null);
  const [st, setSt] = useState({ p: 0, vis: 1, start: true, end: false });
  const [flash, setFlash] = useState(false);

  /* Nháy sáng nhẹ khi được chọn từ danh mục */
  useEffect(() => onPick(2, (gi) => {
    if (gi !== index) return;
    setFlash(false);
    requestAnimationFrame(() => setFlash(true));
  }), [index]);

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setSt({
      p: max > 0 ? el.scrollLeft / max : 0,
      vis: el.scrollWidth ? Math.min(1, el.clientWidth / el.scrollWidth) : 1,
      start: el.scrollLeft < 4,
      end: el.scrollLeft > max - 4,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const slide = (d) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.8, behavior: "smooth" });

  /* Kéo bằng chuột để lướt ngang */
  const onDown = (e) => {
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

  return (
    <Reveal className={`tn-group${flash ? " flash" : ""}`} id={`tn-${index}`} onAnimationEnd={(e) => e.animationName === "glow" && setFlash(false)}>
      <div className="lbl">
        <h3><a href={g.url} {...ext}>{g.name}</a></h3>
        {g.desc && <p>{g.desc}</p>}
        <div className="rail-nav">
          <button aria-label="Trước" onClick={() => slide(-1)} disabled={st.start}><Arrow dir={-1} /></button>
          <button aria-label="Sau" onClick={() => slide(1)} disabled={st.end}><Arrow dir={1} /></button>
        </div>
      </div>
      <div className="rail-wrap">
        <div
          className="rail stg"
          ref={rail}
          onScroll={measure}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          onClickCapture={onClickCapture}
          onDragStart={(e) => e.preventDefault()}
        >
          {g.posts.map((p, i) => (
            <a className="postcard" key={p.url} href={p.url} {...ext} style={order(i)}>
              <div className="ph"><Img src={p.img} alt={p.title} /></div>
              <h4>{p.title}</h4>
              <p className="clamp-2">{p.excerpt}</p>
            </a>
          ))}
        </div>
        {st.vis < 1 && (
          <div className="rail-bar">
            <i style={{ width: `${st.vis * 100}%`, transform: `translateX(${(st.p * (1 - st.vis) / st.vis) * 100}%)` }} />
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default function TraiNghiem() {
  const section = TS.sections[2];
  return (
    <section className="block" id={section.id}>
      <div className="wrap">
        <Reveal className="tn-banner">
          <Img src={TS.heroes.travel} alt={section.name} />
          <div className="tn-text stg">
            <div className="num" style={order(0)}>03</div>
            <h2 style={order(1)}><a href={section.url} {...ext}>{section.name}</a></h2>
            <p style={order(2)}>{section.lead}</p>
          </div>
        </Reveal>
        {section.groups.map((g, i) => <Group key={g.name} g={g} index={i} />)}
      </div>
    </section>
  );
}
