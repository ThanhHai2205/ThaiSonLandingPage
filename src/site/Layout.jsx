import { useEffect, useState } from "react";
import TS from "../data.js";
import { Icon, Socials, UP, ext } from "./parts.jsx";

const MENU = [...TS.sections.map((s) => ({ id: s.id, name: s.name, url: s.url })), { id: "shop", name: "Cửa hàng", url: TS.shop }];
const menuLink = (m) => (m.id === "shop" ? { href: m.url, ...ext } : { href: m.url });

const Burger = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>;
const Close = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>;

export function Header({ current }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header>
      <div className="top"><Socials className="w" /></div>
      <div className="logo">
        <a href="#/" aria-label="Thái Sơn Foods"><img src={TS.logo} alt="Thái Sơn Foods" width="271" height="81" /></a>
      </div>
      <nav className="nav" aria-label="Menu chính">
        {MENU.map((m) => <a key={m.id} className={current === m.id ? "on" : undefined} {...menuLink(m)}>{m.name}</a>)}
      </nav>

      <div className="mhead">
        <button type="button" aria-label="Mở menu" onClick={() => setOpen(true)}><Burger /></button>
        <a href="#/" aria-label="Thái Sơn Foods"><img src={TS.logo} alt="Thái Sơn Foods" /></a>
      </div>
      <div className={`mmenu${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="mmenu-in">
          <div className="mmenu-bar">
            <Socials className="mmenu-soc" />
            <button type="button" className="mmenu-x" aria-label="Đóng menu" onClick={() => setOpen(false)}><Close /></button>
          </div>
          <nav aria-label="Menu">
            {MENU.map((m) => <a key={m.id} {...menuLink(m)} onClick={() => setOpen(false)}>{m.name}</a>)}
          </nav>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const c = TS.contact;
  return (
    <footer className="foot">
      <div><a className="flogo" href="#/" aria-label="Thái Sơn Foods"><img src={TS.logo} alt="Thái Sơn Foods" /></a></div>
      <div><p>{TS.connect}</p></div>
      <div className="addr">
        <p>VĂN PHÒNG KINH DOANH<br />{c.address}<br />{c.email}<br />Hotline: {c.hotline}</p>
        <a className="pol" href={c.policy}>CHÍNH SÁCH BÁN HÀNG</a>
      </div>
      <div>
        <div className="fsoc">
          {["facebook", "instagram", "pinterest", "youtube"].map((k) => <a key={k} href={TS.social[k]} aria-label={k} {...ext}><Icon k={k} /></a>)}
        </div>
      </div>
      <a className="qr" href={c.policy} aria-label="Chính sách bán hàng" style={{ backgroundImage: `url("${UP}2021/02/qr-code-chinh-sach.png")` }} />
    </footer>
  );
}

export function Up() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 400);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button type="button" className={`up${show ? " show" : ""}`} aria-label="Lên đầu trang" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 9.5l5-5 5 5" /></svg>
    </button>
  );
}
