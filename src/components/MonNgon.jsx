import { useEffect, useState } from "react";
import TS from "../data.js";
import { onPick } from "../nav.js";
import SectionHead from "./SectionHead.jsx";
import Product from "./Product.jsx";
import { Img, Reveal, Side, ext, isTall, order } from "./common.jsx";

export default function MonNgon() {
  const section = TS.sections[1];
  const [idx, setIdx] = useState(0);
  const g = section.groups[idx];

  useEffect(() => onPick(1, setIdx), []);

  return (
    <section className="block" id={section.id}>
      <div className="wrap">
        <SectionHead num="02" section={section} />
        <Product id={section.id} />
        <Reveal className="mn">
          <div className="mn-left">
            <div className="regions stg">
              {section.groups.map((grp, i) => (
                <button key={grp.name} className={`region${i === idx ? " on" : ""}`} onClick={() => setIdx(i)} style={order(i)}>
                  <strong>{grp.name}</strong>
                  <span>{grp.desc}</span>
                </button>
              ))}
            </div>
            {isTall(g.product) && <Side key={idx} p={g.product} className="pop-in" />}
          </div>
          <div className="mn-right">
            <div className="dishes stg" key={idx}>
              {g.posts.map((p, i) => (
                <a className={`dish${i === 0 ? " big" : ""}`} key={p.url} href={p.url} {...ext} style={order(i)}>
                  <div className="ph"><Img src={p.img} alt={p.title} /></div>
                  <div className="tx">
                    <h4>{p.title}</h4>
                    <p className={i === 0 ? "clamp-4" : "clamp-2"}>{p.excerpt}</p>
                  </div>
                </a>
              ))}
            </div>
            {g.product && !isTall(g.product) && <Side key={`w${idx}`} p={g.product} className="pop-in" />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
