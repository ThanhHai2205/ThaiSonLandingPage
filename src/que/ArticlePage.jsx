import { Fragment, useEffect, useState } from "react";
import { findPost } from "../data.js";
import { Img, Reveal, ext, link, order } from "../components/common.jsx";
import { Close } from "../components/Icons.jsx";
import { BAP_NEP, Photo, SHOP, Tag } from "./ui.jsx";

const loaders = import.meta.glob("../articles/*.json");

/* Chữ có định dạng (đậm, nghiêng, liên kết) giữ nguyên như bài gốc */
function Rich({ segs = [] }) {
  return segs.map((s, i) => {
    if (s.t === "\n") return <br key={i} />;
    let el = s.t;
    if (s.b) el = <strong>{el}</strong>;
    if (s.i) el = <em>{el}</em>;
    if (s.href) el = <a className="q-inl" {...link(s.href)}>{el}</a>;
    return <Fragment key={i}>{el}</Fragment>;
  });
}

function Block({ b, onZoom }) {
  switch (b.type) {
    case "p": return <p><Rich segs={b.text} /></p>;
    case "h": { const H = `h${Math.min(Math.max(b.level, 2), 4)}`; return <H><Rich segs={b.text} /></H>; }
    case "img":
      return (
        <figure>
          <button className="q-zoom" onClick={() => onZoom(b)} aria-label={b.alt || "Phóng to ảnh"}><Img src={b.src} alt={b.alt} /></button>
          {b.caption?.length > 0 && <figcaption><Rich segs={b.caption} /></figcaption>}
        </figure>
      );
    case "gallery":
      return (
        <figure className="q-gallery">
          <div>{b.images.map((im) => <button key={im.src} className="q-zoom" onClick={() => onZoom(im)} aria-label={im.alt || "Phóng to ảnh"}><Img src={im.src} alt={im.alt} /></button>)}</div>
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
        <div className="q-video">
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

function Share({ title }) {
  const [copied, setCopied] = useState(false);
  const url = encodeURIComponent(window.location.href);
  const copy = () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };
  return (
    <div className="q-share">
      <span>Chia sẻ bài viết</span>
      <a className="q-btn ghost xs" href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} {...ext}>Facebook</a>
      <a className="q-btn ghost xs" href={`https://pinterest.com/pin/create/button/?url=${url}&description=${encodeURIComponent(title)}`} {...ext}>Pinterest</a>
      <button className="q-btn ghost xs" type="button" onClick={copy}>{copied ? "Đã sao chép" : "Sao chép liên kết"}</button>
    </div>
  );
}

/* Ước tính thời gian đọc */
function minutes(blocks) {
  const words = blocks
    .flatMap((b) => (b.type === "p" || b.type === "quote" ? b.text : b.type === "list" ? b.items.flat() : []))
    .reduce((n, s) => n + (s.t || "").split(/\s+/).filter(Boolean).length, 0);
  return Math.max(1, Math.round(words / 220));
}

export default function ArticlePage({ slug, page = false }) {
  const [a, setA] = useState(null);
  const [missing, setMissing] = useState(false);
  const [zoom, setZoom] = useState(null);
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

  const title = ctx?.post.title || a?.title;
  useEffect(() => { if (title) document.title = `${title} | Thái Sơn Foods`; }, [title]);
  useEffect(() => { if (missing) window.location.hash = ""; }, [missing]);

  if (missing) return null;
  if (!a) return <div className="art-loading"><span /></div>;

  const s = ctx?.section;
  const g = ctx?.group;

  /* Bài cùng chuyên mục: bài đầu của các danh mục con khác, rồi các bài cùng danh mục */
  const related = [];
  if (s) {
    s.groups.filter((x) => x !== g).forEach((x) => x.posts[0] && related.push({ p: x.posts[0], g: x }));
    g.posts.filter((p) => p.slug !== slug).forEach((p) => related.push({ p, g }));
  }

  return (
    <article className="q-art" key={slug}>
      <header className="q-wrap q-art-head">
        <nav className="q-crumbs" aria-label="Đường dẫn">
          <a href="#top">Trang chủ</a>
          {s && <><i>/</i><a {...link(s.url)}>{s.name}</a></>}
          {g && <><i>/</i><a {...link(g.url)} aria-current="page">{g.name}</a></>}
        </nav>
        {g && <Tag name={g.name} href={g.url} />}
        <h1>{title}</h1>
        {s && <p className="q-art-meta">{s.name} · Thái Sơn Foods</p>}
      </header>

      {!page && a.cover && (
        <div className="q-wrap">
          <Photo src={a.cover} alt={title} className="q-art-cover" eager />
        </div>
      )}

      <div className={`q-wrap q-art-grid${page || !g ? " solo" : ""}`}>
        <div className="q-prose">
          {a.blocks.map((b, i) => <Block key={i} b={b} onZoom={setZoom} />)}
          {!page && <Share title={title} />}
        </div>

        {!page && g && (
          <aside className="q-art-aside">
            <div className="q-info">
              <h2>Thông tin bài viết</h2>
              <dl>
                <div><dt>Chuyên mục</dt><dd><a {...link(s.url)}>{s.name}</a></dd></div>
                <div><dt>Danh mục</dt><dd><a {...link(g.url)}>{g.name}</a></dd></div>
                <div><dt>Thời gian đọc</dt><dd>Khoảng {minutes(a.blocks)} phút</dd></div>
              </dl>
            </div>
            <div className="q-prod">
              <Photo src={BAP_NEP} alt="Sữa Bắp Nếp Thái Sơn" pos="61% 50%" />
              <div>
                <small>Vị quê trong từng chai</small>
                <h2>Sữa Bắp Nếp Thái Sơn</h2>
                <b>18.000₫</b>
                <a className="q-btn block sm" {...link(SHOP)}>Mua tại cửa hàng</a>
              </div>
            </div>
          </aside>
        )}
      </div>

      {!page && related.length > 0 && (
        <section className="q-band q-related">
          <Reveal className="q-wrap">
            <h2>Bài viết cùng chuyên mục</h2>
            <div className="q-rel-grid stg">
              {related.slice(0, 3).map(({ p, g: rg }, i) => (
                <a key={p.slug} className="q-rel" {...link(p.url)} style={order(i)}>
                  <Photo src={p.img} alt={p.title} />
                  <Tag name={rg.name} />
                  <h3>{p.title}</h3>
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      <Lightbox img={zoom} onClose={() => setZoom(null)} />
    </article>
  );
}
