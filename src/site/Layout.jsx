import { useEffect, useState } from "react";
import TS from "../data.js";
import { Icon, Socials, UP, ext } from "./parts.jsx";
/* Logo Thái Sơn: bản cắt viền, thu nhỏ của file gốc trong src/assets/mucluc */
import logo from "../assets/mucluc/logo-thai-son-web.png";

/* Mục lục dạng ảnh chữ (src/assets/mucluc).
   r = chiều cao ảnh / chiều cao chữ hoa trong ảnh, để 3 mục chữ hiển thị cùng cỡ chữ. */
const IMG = {
  "loi-song": { src: new URL("../assets/mucluc/1. lối sống.png", import.meta.url).href, r: 635 / 440 },
  "mon-ngon-que-viet": { src: new URL("../assets/mucluc/2. món ngon quê việt.png", import.meta.url).href, r: 658 / 475 },
  "trai-nghiem": { src: new URL("../assets/mucluc/3. trải nghiệm.png", import.meta.url).href, r: 498 / 355 },
  shop: { src: new URL("../assets/mucluc/4. Logo shop lá xanh.png", import.meta.url).href, logo: true },
};
const MENU = [...TS.sections.map((s) => ({ id: s.id, name: s.name, url: s.url })), { id: "shop", name: "Shop Lá Xanh", url: TS.shop }];
const MenuImg = ({ m }) => {
  const im = IMG[m.id];
  return <img className={im.logo ? "mi logo-mi" : "mi"} src={im.src} alt={m.name} style={im.r ? { "--r": im.r } : undefined} />;
};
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
        <a href="#/" aria-label="Thái Sơn Foods"><img src={logo} alt="Thái Sơn Foods" width="271" height="84" /></a>
      </div>
      <nav className="nav" aria-label="Menu chính">
        {MENU.map((m) => <a key={m.id} className={current === m.id ? "on" : undefined} {...menuLink(m)}><MenuImg m={m} /></a>)}
      </nav>

      <div className="mhead">
        <button type="button" aria-label="Mở menu" onClick={() => setOpen(true)}><Burger /></button>
        <a href="#/" aria-label="Thái Sơn Foods"><img src={logo} alt="Thái Sơn Foods" /></a>
      </div>
      <div className={`mmenu${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="mmenu-in">
          <div className="mmenu-bar">
            <Socials className="mmenu-soc" />
            <button type="button" className="mmenu-x" aria-label="Đóng menu" onClick={() => setOpen(false)}><Close /></button>
          </div>
          <nav aria-label="Menu">
            {MENU.map((m) => <a key={m.id} {...menuLink(m)} onClick={() => setOpen(false)}><MenuImg m={m} /></a>)}
          </nav>
        </div>
      </div>
    </header>
  );
}

/* Địa chỉ xuống dòng đúng chỗ: "số nhà, phường" / "thành phố" */
const addressLines = (address) => {
  const i = address.lastIndexOf(", ");
  return [address.slice(0, i), address.slice(i + 2)];
};

export function Footer() {
  const c = TS.contact;
  return (
    <footer className="foot">
      <div><a className="flogo" href="#/" aria-label="Thái Sơn Foods"><img src={logo} alt="Thái Sơn Foods" /></a></div>
      <div><p>{TS.connect}</p></div>
      <div className="addr">
        <p>
          {["VĂN PHÒNG KINH DOANH", ...addressLines(c.address), c.email, `Hotline: ${c.hotline}`].map((line) => <span key={line}>{line}</span>)}
        </p>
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
