import { useEffect, useLayoutEffect, useRef, useState } from "react";
import TS from "../data.js";
import { onPick } from "../nav.js";
import SectionHead from "./SectionHead.jsx";
import { Img, Reveal, ext, order } from "./common.jsx";

export default function LoiSong() {
  const section = TS.sections[0];
  const [idx, setIdx] = useState(0);
  const bar = useRef(null);
  const g = section.groups[idx];
  const [first, ...rest] = g.posts;

  useEffect(() => onPick(0, setIdx), []);

  /* Gạch chân trượt theo tab đang chọn */
  useLayoutEffect(() => {
    const place = () => {
      const el = bar.current;
      const btn = el?.parentElement.querySelectorAll("button")[idx];
      if (!btn) return;
      el.style.width = `${btn.offsetWidth - 40}px`;
      el.style.transform = `translateX(${btn.offsetLeft + 20}px)`;
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [idx]);

  return (
    <section className="block" id={section.id}>
      <div className="wrap">
        <SectionHead num="01" section={section} />
        <Reveal className="tabs">
          {section.groups.map((grp, i) => (
            <button key={grp.name} className={i === idx ? "on" : ""} onClick={() => setIdx(i)}>{grp.name}</button>
          ))}
          <span className="tab-bar" ref={bar} />
        </Reveal>
        <Reveal className="ls-panel stg" key={idx}>
          <a className="feat" href={first.url} {...ext} style={order(0)}>
            <div className="ph"><Img src={first.img} alt={first.title} /></div>
            <span className="tag">{g.name}</span>
            <h3>{first.title}</h3>
            <p className="clamp-3">{first.excerpt}</p>
          </a>
          <div className="side stg" style={order(1)}>
            {g.desc && <blockquote className="quote" style={order(1)}>“{g.desc}”</blockquote>}
            {rest.map((p, i) => (
              <a className="row" key={p.url} href={p.url} {...ext} style={order(i + 2)}>
                <div className="ph"><Img src={p.img} alt={p.title} /></div>
                <div>
                  <h4>{p.title}</h4>
                  <p className="clamp-2">{p.excerpt}</p>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
