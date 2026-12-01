import { Fragment, useEffect, useRef } from "react";
import TS from "../data.js";
import { Img, order } from "./common.jsx";
import suaHatSen from "../assets/images/sua-hat-sen-1100x440.jpg";

const TITLE = "Món ngon quê Việt";

export default function Hero() {
  const col = useRef(null);

  /* Parallax nhẹ cho cụm ảnh khi cuộn (chỉ trên màn hình lớn) */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1001px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = mq.matches ? Math.min(window.scrollY, 700) : 0;
      col.current?.style.setProperty("--sy", y.toFixed(1));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const words = TITLE.split(" ");

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-copy">
          <h1>
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="w"><span style={order(i)}>{w}</span></span>
                {i < words.length - 1 ? " " : ""}
              </Fragment>
            ))}
          </h1>
          <p className="lead">{TS.intro}</p>
          <div className="jump">
            {TS.sections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} style={order(i)}><b>0{i + 1}</b>{s.name}</a>
            ))}
          </div>
        </div>
        <div className="collage" ref={col}>
          <figure className="field"><Img src={suaHatSen} alt="Sữa Hạt Sen Thái Sơn" eager /></figure>
          <figure className="side-a"><Img src={TS.heroes.food} alt="" eager /></figure>
          <figure className="side-b"><Img src={TS.heroes.road} alt="" eager /></figure>
        </div>
      </div>
    </section>
  );
}
