import { useEffect, useLayoutEffect, useRef, useState } from "react";
import TS from "../data.js";
import { goTo } from "../nav.js";
import Drawer from "./Drawer.jsx";
import { Chevron } from "./Icons.jsx";
import { Img, Socials, link } from "./common.jsx";

export default function Header({ routeSection = null }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrollActive, setActive] = useState(null);
  const active = routeSection ?? scrollActive;
  const [hover, setHover] = useState(null);
  const lastY = useRef(0);
  const menu = useRef(null);
  const pill = useRef(null);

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

  /* Viên nền trượt theo mục đang rê chuột / đang xem */
  useLayoutEffect(() => {
    const place = () => {
      const ul = menu.current, el = pill.current;
      if (!ul || !el) return;
      const ai = TS.sections.findIndex((s) => s.id === active);
      const t = hover ?? (ai >= 0 ? ai : null);
      const a = t == null ? null : ul.querySelectorAll(".has-sub > a")[t];
      if (!a) { el.style.opacity = "0"; return; }
      el.style.opacity = "1";
      el.style.width = `${a.offsetWidth}px`;
      el.style.transform = `translateX(${a.parentElement.offsetLeft}px)`;
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [hover, active]);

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
          <div className="nav-r">
          <ul className="menu" ref={menu} onMouseLeave={() => setHover(null)}>
            <li className="pill" ref={pill} aria-hidden="true" />
            {TS.sections.map((s, si) => (
              <li key={s.id} className="has-sub" onMouseEnter={() => setHover(si)}>
                <a href={`#${s.id}`} className={active === s.id ? "active" : ""} onClick={pick(si, null)}>
                  <i>0{si + 1}</i>{s.name}<Chevron />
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
          </ul>
          <a className="shop-btn" {...link(TS.shop)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
            <span>Cửa hàng</span>
          </a>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
          </div>
        </div>
      </header>
      <Drawer open={open} active={active} onClose={() => setOpen(false)} />
    </>
  );
}
