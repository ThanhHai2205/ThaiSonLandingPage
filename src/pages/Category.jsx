import { useEffect } from "react";
import TS from "../data.js";
import Product from "../components/Product.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { Img, Reveal, Side, isTall, link, order } from "../components/common.jsx";

function Group({ g }) {
  const tall = isTall(g.product);
  return (
    <Reveal className={`cat-group${tall ? " with-prod" : ""}`} id={`g-${g.slug}`}>
      <div className="cat-main">
        <div className="cat-head">
          <h3><a {...link(g.url)}>{g.name}</a></h3>
          {g.desc && <p className="quote">“{g.desc}”</p>}
        </div>
        {g.product && !tall && <Side p={g.product} className="cat-wide" />}
        <div className="cat-grid stg">
          {g.posts.map((p, i) => (
            <a key={p.slug} className="dish" {...link(p.url)} style={order(i)}>
              <div className="ph"><Img src={p.img} alt={p.title} /></div>
              <div className="tx">
                <h4>{p.title}</h4>
                <p className="clamp-3">{p.excerpt}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
      {tall && <div className="cat-side"><Side p={g.product} /></div>}
    </Reveal>
  );
}

export default function Category({ sectionId, groupSlug }) {
  const si = TS.sections.findIndex((s) => s.id === sectionId);
  const s = TS.sections[si];
  const g = s?.groups.find((x) => x.slug === groupSlug) || null;

  useEffect(() => {
    if (!s) { window.location.hash = ""; return; }
    document.title = `${g ? g.name : s.name} | Thái Sơn Foods`;
  }, [s, g]);

  if (!s) return null;
  const shown = g ? [g] : s.groups;

  return (
    <section className="block cat" key={`${sectionId}/${groupSlug || ""}`}>
      <div className="wrap">
        <SectionHead num={String(si + 1).padStart(2, "0")} section={s} />
        <nav className="chips">
          <a className={!g ? "on" : ""} {...link(s.url)}>{s.name}</a>
          {s.groups.map((x) => (
            <a key={x.slug} className={x === g ? "on" : ""} {...link(x.url)}>{x.name}</a>
          ))}
        </nav>
        {!g && <Product id={s.id} />}
        {shown.map((x) => <Group key={x.slug} g={x} />)}
      </div>
    </section>
  );
}
