import { useState } from "react";
import TS from "../data.js";
import { Img, Reveal, link } from "./common.jsx";

const REDUCED = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Slider nhiều ảnh: chuyển mờ dần, ảnh giữ nguyên khung gốc, chỉ tải khi tới lượt */
function Slides({ p }) {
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
        className="sc-card sc-slides"
        {...link(cur.url)}
        style={{ aspectRatio: `${p.w} / ${p.h}` }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {p.slides.map((s, i) => (
          <span key={s.img} className={`sc-slide${i === at ? " on" : ""}`}>
            {seen.includes(i) && <Img src={s.img} alt={s.alt} />}
          </span>
        ))}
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
function Video({ p }) {
  const [play, setPlay] = useState(false);
  const thumb = `https://i.ytimg.com/vi/${p.video}/maxresdefault.jpg`;
  return (
    <div className={`sc-card sc-video${play ? " playing" : ""}`} style={{ aspectRatio: `${p.w} / ${p.h}` }}>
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
        </button>
      )}
    </div>
  );
}

/* Ảnh / slider / video lớn ở đầu mỗi mục — giữ nguyên khung ảnh gốc */
export default function Product({ id }) {
  const p = TS.products[id];
  if (!p) return null;

  let body;
  if (p.slides) body = <Slides p={p} />;
  else if (p.video) body = <Video p={p} />;
  else
    body = (
      <a className="sc-card" {...link(p.url)} style={{ aspectRatio: `${p.w} / ${p.h}` }}>
        <Img src={p.img} alt={p.alt} />
      </a>
    );

  return (
    <Reveal className="showcase" style={{ "--c1": p.tone[0], "--c2": p.tone[1] }}>
      <div className="sc-float">{body}</div>
    </Reveal>
  );
}
