import { useRef } from "react";
import TS from "../data.js";
import { Arrow } from "./Icons.jsx";
import { Img, Reveal, ext } from "./common.jsx";

function Group({ g }) {
  const rail = useRef(null);
  const slide = (d) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <Reveal className="tn-group">
      <div className="lbl">
        <h3><a href={g.url} {...ext}>{g.name}</a></h3>
        {g.desc && <p>{g.desc}</p>}
        <div className="rail-nav">
          <button aria-label="Trước" onClick={() => slide(-1)}><Arrow dir={-1} /></button>
          <button aria-label="Sau" onClick={() => slide(1)}><Arrow dir={1} /></button>
        </div>
      </div>
      <div className="rail-wrap">
        <div className="rail" ref={rail}>
          {g.posts.map((p) => (
            <a className="postcard" key={p.url} href={p.url} {...ext}>
              <div className="ph"><Img src={p.img} alt={p.title} /></div>
              <h4>{p.title}</h4>
              <p className="clamp-2">{p.excerpt}</p>
            </a>
          ))}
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
        <Reveal className="tn-banner">
          <Img src={TS.heroes.travel} alt={section.name} />
          <div className="in">
            <div className="num">03</div>
            <h2><a href={section.url} {...ext}>{section.name}</a></h2>
            <p>{section.lead}</p>
          </div>
        </Reveal>
        {section.groups.map((g) => <Group key={g.name} g={g} />)}
      </div>
    </section>
  );
}
