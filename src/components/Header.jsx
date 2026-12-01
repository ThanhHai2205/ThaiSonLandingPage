import { useEffect, useState } from "react";
import TS from "../data.js";
import { Img, Socials, ext } from "./common.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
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

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="hot">Hotline: <b>{TS.contact.hotline}</b></span>
          <Socials />
        </div>
      </div>
      <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
        <div className="wrap">
          <a className="logo" href="#top"><Img src={TS.logo} alt="Thái Sơn — Món ngon quê Việt" eager /></a>
          <ul onClick={(e) => e.target.tagName === "A" && setOpen(false)}>
            {TS.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? "active" : ""}>{s.name}</a>
              </li>
            ))}
            <li><a className="shop" href={TS.shop} {...ext}>Cửa hàng</a></li>
          </ul>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}
