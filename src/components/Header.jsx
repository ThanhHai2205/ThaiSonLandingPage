import { useEffect, useRef, useState } from "react";
import TS from "../data.js";
import { Img, Socials, ext } from "./common.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState(null);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      /* Ẩn thanh menu khi cuộn xuống, hiện lại khi cuộn lên */
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 320);
        lastY.current = y;
      }
      let cur = null;
      TS.sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < 140) cur = s.id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cls = ["nav", scrolled && "scrolled", open && "open", hidden && !open && "hide"].filter(Boolean).join(" ");

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="hot">Hotline: <b>{TS.contact.hotline}</b></span>
          <Socials />
        </div>
      </div>
      <header className={cls}>
        <div className="wrap">
          <a className="logo" href="#top"><Img src={TS.logo} alt="Thái Sơn — Món ngon quê Việt" eager /></a>
          <ul onClick={(e) => e.target.tagName === "A" && setOpen(false)}>
            {TS.sections.map((s, i) => (
              <li key={s.id} style={{ "--i": i }}>
                <a href={`#${s.id}`} className={active === s.id ? "active" : ""}>{s.name}</a>
              </li>
            ))}
            <li style={{ "--i": TS.sections.length }}><a className="shop" href={TS.shop} {...ext}>Cửa hàng</a></li>
          </ul>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}
