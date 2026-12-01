import { useState } from "react";
import TS from "../data.js";
import SectionHead from "./SectionHead.jsx";
import { Img, Reveal, ext } from "./common.jsx";

export default function LoiSong() {
  const section = TS.sections[0];
  const [idx, setIdx] = useState(0);
  const g = section.groups[idx];
  const [first, ...rest] = g.posts;

  return (
    <section className="block" id={section.id}>
      <div className="wrap">
        <SectionHead num="01" section={section} />
        <Reveal className="tabs">
          {section.groups.map((grp, i) => (
            <button key={grp.name} className={i === idx ? "on" : ""} onClick={() => setIdx(i)}>{grp.name}</button>
          ))}
        </Reveal>
        <div className="ls-panel" key={idx}>
          <a className="feat" href={first.url} {...ext}>
            <div className="ph"><Img src={first.img} alt={first.title} /></div>
            <span className="tag">{g.name}</span>
            <h3>{first.title}</h3>
            <p className="clamp-3">{first.excerpt}</p>
          </a>
          <div className="side">
            {g.desc && <blockquote className="quote">“{g.desc}”</blockquote>}
            {rest.map((p) => (
              <a className="row" key={p.url} href={p.url} {...ext}>
                <div className="ph"><Img src={p.img} alt={p.title} /></div>
                <div>
                  <h4>{p.title}</h4>
                  <p className="clamp-2">{p.excerpt}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
