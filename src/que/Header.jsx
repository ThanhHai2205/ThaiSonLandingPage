import { useEffect, useState } from "react";
import TS from "../data.js";
import { link } from "../components/common.jsx";
import { goTo } from "../nav.js";
import { HOTLINE, LOGO, SHOP, SearchIcon } from "./ui.jsx";

/* Thanh thông báo + đầu trang (logo, menu chính, tìm kiếm, đăng nhập) */
export default function Header({ routeSection = null }) {
  const [scrolled, setScrolled] = useState(false);
  const [spy, setSpy] = useState(null);
  const [open, setOpen] = useState(false);
  const active = routeSection ?? spy;

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 8);
      let cur = null;
      TS.sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < 160) cur = s.id;
      });
      setSpy(cur);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  /* Đóng menu điện thoại khi chuyển trang hoặc bấm Esc */
  useEffect(() => {
    const close = () => setOpen(false);
    const key = (e) => e.key === "Escape" && close();
    window.addEventListener("hashchange", close);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("hashchange", close); window.removeEventListener("keydown", key); };
  }, []);

  const jump = (si) => (e) => {
    e.preventDefault();
    setOpen(false);
    goTo(si);
  };

  return (
    <>
      <div className="q-topbar">
        <div className="q-wrap">
          <span>Miễn phí vận chuyển tại TP.HCM, Biên Hòa, Long Thành cho đơn từ 200.000đ</span>
          <a href={`tel:${TS.contact.hotline}`}>Hotline {HOTLINE}</a>
        </div>
      </div>

      <header className={`q-header${scrolled ? " scrolled" : ""}${open ? " open" : ""}`} id="top">
        <div className="q-wrap q-header-in">
          <a className="q-brand" href="#top" aria-label="Thái Sơn Foods – Món ngon quê Việt, về trang chủ">
            <img className="q-logo" src={LOGO} alt="Thái Sơn – món ngon quê Việt" width="271" height="81" />
          </a>

          <nav className="q-nav" aria-label="Menu chính">
            {TS.sections.map((s, si) => (
              <a key={s.id} href={`#${s.id}`} onClick={jump(si)} className={active === s.id ? "on" : undefined}>{s.name}</a>
            ))}
            <a {...link(SHOP)}>Cửa hàng</a>
            <button className="q-icon-btn" type="button" aria-label="Tìm kiếm"><SearchIcon /></button>
          </nav>

          <button
            className="q-burger"
            type="button"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i /><i /><i />
          </button>
        </div>

        {/* Menu cho màn hình nhỏ */}
        <div className="q-mnav" hidden={!open}>
          <div className="q-wrap">
            {TS.sections.map((s, si) => (
              <div key={s.id} className="q-mnav-sec">
                <a href={`#${s.id}`} onClick={jump(si)} className={active === s.id ? "on" : undefined}>{s.name}</a>
                <span>
                  {s.groups.map((g) => <a key={g.slug} {...link(g.url)}>{g.name}</a>)}
                </span>
              </div>
            ))}
            <div className="q-btns">
              <a className="q-btn sm" {...link(SHOP)}>Cửa hàng</a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
