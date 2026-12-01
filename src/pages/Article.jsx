import { Fragment, useEffect, useRef, useState } from "react";
import TS, { findPost } from "../data.js";
import { Arrow, Close } from "../components/Icons.jsx";
import { Img, Reveal, Side, link, order } from "../components/common.jsx";

const loaders = import.meta.glob("../articles/*.json");

/* Chữ có định dạng (đậm, nghiêng, liên kết) giữ nguyên như bài gốc */
function Rich({ segs = [] }) {
  return segs.map((s, i) => {
    if (s.t === "\n") return <br key={i} />;
    let el = s.t;
    if (s.b) el = <strong>{el}</strong>;
    if (s.i) el = <em>{el}</em>;
    if (s.href) el = <a className="inl" {...link(s.href)}>{el}</a>;
    return <Fragment key={i}>{el}</Fragment>;
  });
}

function Figure({ b, onZoom }) {
  return (
    <figure className="art-fig">
      <button className="zoom" onClick={() => onZoom(b)} aria-label={b.alt || "Phóng to"}>
        <Img src={b.src} alt={b.alt} />
      </button>
      {b.caption?.length > 0 && <figcaption><Rich segs={b.caption} /></figcaption>}
    </figure>
  );
}

function Block({ b, first, onZoom }) {
  switch (b.type) {
    case "p": return <p className={first ? "first" : undefined}><Rich segs={b.text} /></p>;
    case "h": { const H = `h${Math.min(Math.max(b.level, 2), 4)}`; return <H><Rich segs={b.text} /></H>; }
    case "img": return <Figure b={b} onZoom={onZoom} />;
    case "gallery":
      return (
        <figure className="art-gallery">
          <div>{b.images.map((im) => <button key={im.src} className="zoom" onClick={() => onZoom(im)}><Img src={im.src} alt={im.alt} /></button>)}</div>
          {b.caption?.length > 0 && <figcaption><Rich segs={b.caption} /></figcaption>}
        </figure>
      );
    case "list": {
      const L = b.ordered ? "ol" : "ul";
      return <L>{b.items.map((it, i) => <li key={i}><Rich segs={it} /></li>)}</L>;
    }
    case "quote": return <blockquote><Rich segs={b.text} /></blockquote>;
    case "hr": return <hr />;
    case "video":
      return (
        <div className="art-video">
          <iframe src={`https://www.youtube-nocookie.com/embed/${b.id}?rel=0`} title="YouTube" referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        </div>
      );
    default: return null;
  }
}

/* Xem ảnh phóng to */
function Lightbox({ img, onClose }) {
  useEffect(() => {
    if (!img) return;
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [img, onClose]);
  if (!img) return null;
  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button className="dx" aria-label="Đóng" onClick={onClose}><Close /></button>
      <img src={img.src} alt={img.alt} referrerPolicy="no-referrer" onClick={(e) => e.stopPropagation()} />
    </div>
  );
}

/* Thanh tiến độ đọc */
function Progress({ target }) {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = target.current;
      if (!el || !bar.current) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.35 - r.top) / r.height));
      bar.current.style.transform = `scaleX(${p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [target]);
  return <div className="read-bar" aria-hidden="true"><i ref={bar} /></div>;
}

function Card({ p, style }) {
  return (
    <a className="mini" {...link(p.url)} style={style}>
      <span className="ph"><Img src={p.img} alt={p.title} /></span>
      <span className="nm">{p.title}</span>
    </a>
  );
}

export default function Article({ slug, page = false }) {
  const [a, setA] = useState(null);
  const [missing, setMissing] = useState(false);
  const [zoom, setZoom] = useState(null);
  const body = useRef(null);
  const ctx = findPost(slug);

  useEffect(() => {
    let alive = true;
    setA(null);
    setMissing(false);
    const load = loaders[`../articles/${slug}.json`];
    if (!load) { setMissing(true); return; }
    load().then((m) => alive && setA(m.default || m));
    return () => { alive = false; };
  }, [slug]);

  useEffect(() => {
    if (a) document.title = `${a.title} | Thái Sơn Foods`;
  }, [a]);

  useEffect(() => {
    if (missing) window.location.hash = "";
  }, [missing]);

  if (missing) return null;
  if (!a) return <div className="art-loading"><span /></div>;

  const g = ctx?.group;
  const s = ctx?.section;
  const siblings = g ? g.posts.filter((p) => p.slug !== slug) : [];
  const prev = g ? g.posts[(ctx.index - 1 + g.posts.length) % g.posts.length] : null;
  const next = g ? g.posts[(ctx.index + 1) % g.posts.length] : null;
  /* Bài từ các danh mục con khác cùng chuyên mục, lấy xen kẽ */
  const others = s ? s.groups.filter((x) => x !== g) : [];
  const more = [];
  for (let k = 0; more.length < 3 && others.some((x) => x.posts[k]); k++) {
    others.forEach((x) => x.posts[k] && more.length < 3 && more.push(x.posts[k]));
  }
  const firstP = a.blocks.findIndex((b) => b.type === "p");

  return (
    <article className={`art${page ? " art-page" : ""}`} key={slug}>
      <Progress target={body} />

      <header className="art-head wrap">
        <nav className="crumbs">
          <a href="#top" aria-label="Thái Sơn Foods">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>
          </a>
          {s && <><i /><a {...link(s.url)}>{s.name}</a></>}
          {g && <><i /><a {...link(g.url)}>{g.name}</a></>}
        </nav>
        <h1 className="art-title">{a.title}</h1>
      </header>

      {!page && a.cover && (
        <div className="wrap">
          <div className="art-cover">
            <Img src={a.cover} alt={a.title} eager />
          </div>
        </div>
      )}

      <div className="wrap art-grid">
        <div className="art-body" ref={body}>
          {a.blocks.map((b, i) => <Block key={i} b={b} first={!page && i === firstP} onZoom={setZoom} />)}
        </div>

        {!page && g && (
          <aside className="art-aside">
            <div className="aside-in">
              <a className="aside-tag" {...link(g.url)}>{g.name}</a>
              <div className="aside-list">
                {siblings.map((p, i) => <Card key={p.slug} p={p} style={order(i)} />)}
              </div>
              {g.product && <Side p={g.product} className="aside-prod" />}
            </div>
          </aside>
        )}
      </div>

      {!page && g && (
        <div className="wrap">
          <nav className="pn">
            <a className="pn-card prev" {...link(prev.url)}>
              <span className="pn-ar"><Arrow dir={-1} /></span>
              <span className="ph"><Img src={prev.img} alt={prev.title} /></span>
              <span className="nm">{prev.title}</span>
            </a>
            <a className="pn-card next" {...link(next.url)}>
              <span className="nm">{next.title}</span>
              <span className="ph"><Img src={next.img} alt={next.title} /></span>
              <span className="pn-ar"><Arrow dir={1} /></span>
            </a>
          </nav>

          {more.length > 0 && (
            <Reveal className="art-more">
              <div className="shead">
                <div className="num">{String(TS.sections.indexOf(s) + 1).padStart(2, "0")}</div>
                <div><h2><a {...link(s.url)}>{s.name}</a></h2></div>
              </div>
              <div className="more-grid stg">
                {more.map((p, i) => (
                  <a key={p.slug} className="dish" {...link(p.url)} style={order(i)}>
                    <div className="ph"><Img src={p.img} alt={p.title} /></div>
                    <div className="tx">
                      <h4>{p.title}</h4>
                      <p className="clamp-2">{p.excerpt}</p>
                    </div>
                  </a>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      )}

      <Lightbox img={zoom} onClose={() => setZoom(null)} />
    </article>
  );
}
