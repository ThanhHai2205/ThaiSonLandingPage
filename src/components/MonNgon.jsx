import { useEffect, useState } from "react";
import TS from "../data.js";
import { onPick } from "../nav.js";
import SectionHead from "./SectionHead.jsx";
import Product from "./Product.jsx";
import { Img, Reveal, Side, link, order } from "./common.jsx";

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
          </div>
          <div className="mn-right">
            {/* Chai Thái Sơn ở ô đầu lưới, các món xếp quanh */}
            <div className={`dishes stg${g.product ? " with-prod" : ""}`} key={idx}>
              {g.product && <Side p={g.product} className="mn-prod" style={order(0)} />}
              {g.posts.map((p, i) => (
                <a className={`dish${!g.product && i === 0 ? " big" : ""}`} key={p.url} {...link(p.url)} style={order(i + 1)}>
                  <div className="ph"><Img src={p.img} alt={p.title} /></div>
                  <div className="tx">
                    <h4>{p.title}</h4>
                    <p className={!g.product && i === 0 ? "clamp-4" : "clamp-3"}>{p.excerpt}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
