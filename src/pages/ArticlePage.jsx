import { Fragment, useEffect, useState } from "react";
import TS, { findPost } from "../content/site.js";
import { reloadOnce } from "../lib/chunk.js";
import { navigate } from "../lib/router.js";
import { preloadedArticle } from "../lib/preload.js";
import { rebase } from "../lib/base.js";
import { fetchArticle, imgUrl } from "../lib/live.js";
import { Post, Posts, SeeAll, allUrl, link, sectionPosts } from "../components/ui.jsx";
import logoGroup from "../assets/images/brand/logo-thai-son-group.webp";

/* Mỗi bài một file JSON (nội dung + bố cục cột bên), chỉ tải khi mở bài */
const loaders = import.meta.glob("../content/articles/*.json");

/* Chữ có định dạng (đậm, nghiêng, liên kết) giữ nguyên như bài gốc */
function Rich({ segs = [] }) {
  return segs.map((s, i) => {
    if (s.t === "\n") return <br key={i} />;
    let el = s.t;
    if (s.b) el = <strong>{el}</strong>;
    if (s.i) el = <em>{el}</em>;
    if (s.href) el = <a {...link(s.href)}>{el}</a>;
    return <Fragment key={i}>{el}</Fragment>;
  });
}

const Cap = ({ c }) => (c?.length ? <figcaption><Rich segs={c} /></figcaption> : null);
const Im = ({ im, alt }) => <img src={imgUrl(im.src)} alt={im.alt || alt || ""} width={im.w} height={im.h} loading="lazy" decoding="async" />;

/* alt: tên bài, dùng khi ảnh trong bài không có mô tả riêng */
const plain = (segs) => (segs || []).map((s) => s.t).join("").replace(/\s+/g, " ").trim();
function Block({ b, figures = [], alt }) {
  switch (b.type) {
    case "p": return <p><Rich segs={b.text} /></p>;
    case "h": { const H = `h${Math.min(Math.max(b.level, 2), 5)}`; return <H><Rich segs={b.text} /></H>; }
    case "img": return <figure className={`img${figures.includes(b.src) ? " wp-figure" : ""}`}><Im im={b} alt={plain(b.caption) || alt} /><Cap c={b.caption} /></figure>;
    case "gallery": return <figure><div className="gal">{b.images.map((im) => <Im key={im.src} im={im} alt={alt} />)}</div><Cap c={b.caption} /></figure>;
    case "list": { const L = b.ordered ? "ol" : "ul"; return <L>{b.items.map((it, i) => <li key={i}><Rich segs={it} /></li>)}</L>; }
    case "quote": return <blockquote><Rich segs={b.text} /></blockquote>;
    case "hr": return <hr />;
    case "video":
      return (
        <div className="vid">
          <iframe src={`https://www.youtube.com/embed/${b.id}?rel=0`} title="YouTube" referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        </div>
      );
    default: return null;
  }
}

export default function ArticlePage({ slug, page = false }) {
  /* Bài đã nhúng sẵn trong HTML dựng lúc build thì dùng luôn, không tải lại (khớp HTML để hydrate) */
  const [st, setSt] = useState(() => { const p = preloadedArticle(slug); return p ? { slug, a: p } : { slug: null, a: null }; });
  const a = st.slug === slug ? st.a : null;
  const setA = (x) => setSt({ slug, a: x });
  const [missing, setMissing] = useState(false);
  const ctx = findPost(slug);

  useEffect(() => {
    if (st.slug === slug) return;
    let alive = true;
    setMissing(false);
    /* Bài viết lấy từ Supabase; trang tĩnh (Chính sách) và chế độ dự phòng lấy từ file JSON */
    if (TS.source === "db" && !page) {
      fetchArticle(slug).then((r) => alive && (r ? setA(r) : setMissing(true))).catch(() => alive && setMissing(true));
      return () => { alive = false; };
    }
    const load = loaders[`../content/articles/${slug}.json`];
    if (!load) { setMissing(true); return; }
    load().catch(reloadOnce).then((m) => alive && setA(rebase(m.default || m))).catch(() => alive && setMissing(true));
    return () => { alive = false; };
  }, [slug, page]);

  const title = ctx?.post.title || a?.title;
  useEffect(() => { if (title) document.title = `${title} | Thái Sơn Foods`; }, [title]);
  useEffect(() => { if (missing) navigate("/", { replace: true }); }, [missing]);

  if (missing) return null;
  if (!a) return <div className="loading" />;

  /* Trang tĩnh (Chính sách bán hàng) */
  if (page || !ctx) {
    return (
      <div className="w page">
        <h1>{a.title}</h1>
        <div className="body">{a.blocks.map((b, i) => <Block key={i} b={b} />)}</div>
      </div>
    );
  }

  const { section: s, group: g, post } = ctx;
  const layout = a.layout;
  const list = sectionPosts(s);
  const k = list.findIndex((p) => p.slug === slug);
  const prev = layout ? layout.previous : list[k + 1];
  const next = layout ? layout.next : list[k - 1];
  const captured = layout?.side.length ? layout.side.map(item => {
    const p = findPost(item.slug)?.post;
    return p && { ...p, thumbnail: item.img };
  }).filter(Boolean) : [];
  const others = [...captured, ...list.filter(p => p.slug !== slug && !captured.some(item => item.slug === p.slug))];
  const related = layout?.recommended?.length ? layout.recommended.map(item => {
    const p = findPost(item.slug)?.post;
    return p && { ...p, thumbnail: item.img };
  }).filter(Boolean) : sectionPosts(s).filter((p) => p.slug !== slug && !others.slice(0, 4).some(item => item.slug === p.slug)).slice(0, 3);
  const cover = imgUrl(a.cover) || post.img;

  return (
    <>
      <div className="art" key={slug}>
        <div className="art-main">
          <img className="art-cover" src={cover} alt={post.title} decoding="async" fetchpriority="high" />
          <h1>{post.title}</h1>
          <div className="art-cat">Chuyên mục{(layout?.categories || [{ title: g.name, url: g.url }]).map(c => <a key={c.url} href={c.url}>{c.title}</a>)}</div>
          <div className="body">{a.blocks.map((b, i) => <Block key={i} b={b} figures={layout?.figures} alt={post.title} />)}</div>
          <div className="sep" />
          <div className="prevnext">
            <div>{prev && <><span>Bài trước</span><a href={prev.url}>{prev.title}</a></>}</div>
            <div className="nx">{next && <><span>Bài tiếp theo</span><a href={next.url}>{next.title}</a></>}</div>
          </div>
        </div>
        <aside className="art-side">
          <img className="side-badge" src={logoGroup} alt="Thái Sơn Group" width="341" height="341" />
          <Posts key={slug} posts={others} cols={1} per={4} center className="side-list" more={allUrl(s.id)} />
        </aside>
      </div>
      {related.length > 0 && (
        <div className="related">
          <div className="rel-title">Bạn có thể thích</div>
          <div className="grid">{related.map((p) => <Post key={p.slug} p={p} center />)}</div>
          <div className="bfoot"><SeeAll href={g.url} /></div>
        </div>
      )}
    </>
  );
}
