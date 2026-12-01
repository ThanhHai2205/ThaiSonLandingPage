import { useRef, useState } from "react";
import TS from "../data.js";
import { Img, Reveal, ext } from "./common.jsx";

const REDUCED = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Nghiêng 3D theo chuột */
function useTilt() {
  const ref = useRef(null);
  const fine = () => window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el || !fine() || el.classList.contains("playing")) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };
  const onMouseLeave = () => {
    const el = ref.current;
    if (el) ["--rx", "--ry", "--mx", "--my"].forEach((k) => el.style.removeProperty(k));
  };
  return { ref, onMouseMove, onMouseLeave };
}

const Fx = () => (
  <>
    <span className="sc-glare" aria-hidden="true" />
    <span className="sc-sheen" aria-hidden="true" />
  </>
);

/* Slider nhiều ảnh: chuyển mờ dần, ảnh chỉ tải khi tới lượt */
function Slides({ p, tilt }) {
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState([0]);
  const [hover, setHover] = useState(false);
  const go = (i) => {
    const k = (i + p.slides.length) % p.slides.length;
    setSeen((s) => (s.includes(k) ? s : [...s, k]));
    setAt(k);
  };
  const cur = p.slides[at];
  return (
    <>
      <a
        {...tilt}
        className="sc-card sc-slides"
        href={cur.url}
        {...ext}
        style={{ aspectRatio: `${p.w} / ${p.h}` }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={(e) => { setHover(false); tilt.onMouseLeave(e); }}
      >
        {p.slides.map((s, i) => (
          <span key={s.img} className={`sc-slide${i === at ? " on" : ""}`}>
            {seen.includes(i) && <Img src={s.img} alt={s.alt} />}
          </span>
        ))}
        <Fx />
      </a>
      <div className={`dots sc-dots${hover || REDUCED ? " paused" : ""}`} style={{ "--dur": "5.5s" }}>
        {p.slides.map((s, i) => (
          <button key={s.img} className={i === at ? "on" : ""} aria-label={s.alt} onClick={() => go(i)}>
            {i === at && <i key={at} onAnimationEnd={() => go(at + 1)} />}
          </button>
        ))}
      </div>
    </>
  );
}

/* Video YouTube: hiện ảnh bìa trước, bấm mới tải trình phát */
function Video({ p, tilt }) {
  const [play, setPlay] = useState(false);
  const thumb = `https://i.ytimg.com/vi/${p.video}/maxresdefault.jpg`;
  return (
    <div {...tilt} className={`sc-card sc-video${play ? " playing" : ""}`} style={{ aspectRatio: `${p.w} / ${p.h}` }}>
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${p.video}?autoplay=1&rel=0&playlist=${p.video}&loop=1`}
          title={p.alt}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button className="sc-play" onClick={() => setPlay(true)} aria-label="Phát video">
          <Img src={thumb} alt={p.alt} />
          <span className="sc-play-btn" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>
          </span>
          <Fx />
        </button>
      )}
    </div>
  );
}

/* Ảnh / slider / video nổi bật ở đầu mỗi mục */
export default function Product({ id }) {
  const p = TS.products[id];
  const tilt = useTilt();
  if (!p) return null;

  let body;
  if (p.slides) body = <Slides p={p} tilt={tilt} />;
  else if (p.video) body = <Video p={p} tilt={tilt} />;
  else
    body = (
      <a {...tilt} className="sc-card" href={p.url} {...ext} style={{ aspectRatio: `${p.w} / ${p.h}` }}>
        <Img src={p.img} alt={p.alt} />
        <Fx />
      </a>
    );

  return (
    <Reveal className="showcase" style={{ "--c1": p.tone[0], "--c2": p.tone[1] }}>
      <div className="sc-float">{body}</div>
    </Reveal>
  );
}
