import { useEffect, useRef, useState } from "react";
import TS from "../data.js";
import { goTo } from "../nav.js";
import Drawer from "./Drawer.jsx";
import { Chevron } from "./Icons.jsx";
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

  const pick = (si, gi) => (e) => {
    e.preventDefault();
    e.currentTarget.blur();
    goTo(si, gi);
  };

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
          <ul className="menu">
            {TS.sections.map((s, si) => (
              <li key={s.id} className="has-sub">
                <a href={`#${s.id}`} className={active === s.id ? "active" : ""} onClick={pick(si, null)}>
                  {s.name}<Chevron />
                </a>
                <div className="sub">
                  <div className="sub-in">
                    {s.groups.map((g, gi) => (
                      <a key={g.name} href={`#${s.id}`} onClick={pick(si, gi)} style={{ "--j": gi }}>
                        <span className="th"><Img src={g.posts[0].img} alt="" eager /></span>
                        <span className="nm">{g.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            ))}
            <li><a className="shop" href={TS.shop} {...ext}>Cửa hàng</a></li>
          </ul>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      <Drawer open={open} active={active} onClose={() => setOpen(false)} />
    </>
  );
}
