import { useEffect, useRef } from "react";
import "../styles/magnifier.css";

/* Ảnh có kính lúp: kính chỉ hiện khi rê chuột vào ảnh và đi theo con trỏ, phóng to chỗ đang trỏ. */
export default function Magnifier({ src, iw, ih, w, h, zoom = 2.2, lens = 0.42, label, className = "", style }) {
  const box = useRef(null);
  const glass = useRef(null);

  useEffect(() => {
    const el = box.current, g = glass.current;
    let W = 0, H = 0, s = 1, ox = 0, oy = 0, L = 0;
    const measure = () => {
      W = el.clientWidth; H = el.clientHeight;
      s = Math.max(W / iw, H / ih); // ảnh phủ kín khung (background-size: cover)
      ox = (W - iw * s) / 2; oy = (H - ih * s) / 2;
      L = Math.round(W * lens);
      g.style.width = g.style.height = `${L}px`;
      g.style.backgroundSize = `${iw * s * zoom}px ${ih * s * zoom}px`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    /* Đặt kính tại vị trí con trỏ (toạ độ trong khung) */
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      g.style.transform = `translate(${x - L / 2}px, ${y - L / 2}px)`;
      g.style.backgroundPosition = `${L / 2 - (x - ox) * zoom}px ${L / 2 - (y - oy) * zoom}px`;
      el.classList.add("on");
    };
    const leave = () => el.classList.remove("on");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { ro.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, [iw, ih, zoom, lens]);

  return (
    <div ref={box} className={`pic mag ${className}`.trim()} role="img" aria-label={label}
      style={{ backgroundImage: `url("${src}")`, aspectRatio: `${w} / ${h}`, ...style }}>
      <span ref={glass} className="mag-lens" style={{ backgroundImage: `url("${src}")` }} aria-hidden="true" />
    </div>
  );
}
