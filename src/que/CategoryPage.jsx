import { useEffect } from "react";
import TS from "../data.js";
import { Reveal, link, order } from "../components/common.jsx";
import { Photo, Tag } from "./ui.jsx";

/* Trang chuyên mục / danh mục con, cùng phong cách thẻ bài viết của trang chủ */
export default function CategoryPage({ sectionId, groupSlug }) {
  const s = TS.sections.find((x) => x.id === sectionId);
  const g = s?.groups.find((x) => x.slug === groupSlug) || null;

  useEffect(() => {
    if (!s) { window.location.hash = ""; return; }
    document.title = `${g ? g.name : s.name} | Thái Sơn Foods`;
  }, [s, g]);

  if (!s) return null;
  const shown = g ? [g] : s.groups;

  return (
    <div className="q-cat" key={`${sectionId}/${groupSlug || ""}`}>
      <header className="q-wrap q-art-head">
        <nav className="q-crumbs" aria-label="Đường dẫn">
          <a href="#top">Trang chủ</a>
          <i>/</i><a {...link(s.url)} aria-current={g ? undefined : "page"}>{s.name}</a>
          {g && <><i>/</i><a {...link(g.url)} aria-current="page">{g.name}</a></>}
        </nav>
        <h1>{g ? g.name : s.name}</h1>
        <nav className="q-tags q-cat-tags" aria-label="Danh mục con">
          <a className={`q-tag big t-${!g ? "on" : "beige"}`} {...link(s.url)}>Tất cả</a>
          {s.groups.map((x) => (
            <a key={x.slug} className={`q-tag big t-${x === g ? "on" : "beige"}`} {...link(x.url)}>{x.name}</a>
          ))}
        </nav>
      </header>

      {shown.map((x) => (
        <Reveal as="section" key={x.slug} className="q-wrap q-cat-group">
          {!g && <h2><a {...link(x.url)}>{x.name}</a></h2>}
          {x.desc && <p className="q-desc">{x.desc}</p>}
          <div className="q-cards stg">
            {x.posts.map((p, i) => (
              <a key={p.slug} className="q-card" {...link(p.url)} style={order(i)} data-tilt>
                <Photo src={p.img} alt={p.title} />
                <span className="q-card-tx">
                  <Tag name={x.name} />
                  <h3>{p.title}</h3>
                  {p.excerpt && <span className="q-excerpt">{p.excerpt}</span>}
                  <span className="q-read">Đọc tiếp</span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
