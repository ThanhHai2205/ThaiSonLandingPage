import { useEffect, useState } from "react";
import { withBase } from "../lib/base.js";
import TS from "../content/site.js";
import { useRoute } from "../lib/router.js";
import { Icon, Socials, UPLOADS, ext } from "./ui.jsx";
import logo from "../assets/images/brand/logo-thai-son-xanh.webp";
import menuLoiSong from "../assets/images/menu/loi-song.webp";
import menuMonNgon from "../assets/images/menu/mon-ngon-que-viet.webp";
import menuTraiNghiem from "../assets/images/menu/trai-nghiem.webp";
import menuShop from "../assets/images/menu/shop-la-xanh.webp";

/* Mục lục dạng ảnh chữ (src/assets/images/menu).
   r = chiều cao ảnh / chiều cao chữ hoa trong ảnh. 3 ảnh chữ được chừa cùng một khoảng
   trên và dưới chân chữ, nên dùng chung r thì chữ cùng cỡ và chân chữ thẳng hàng. */
const IMG = {
  "loi-song": { src: menuLoiSong, r: 1.785 },
  "mon-ngon-que-viet": { src: menuMonNgon, r: 1.785 },
  "trai-nghiem": { src: menuTraiNghiem, r: 1.785 },
  shop: { src: menuShop, logo: true },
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
  const route = useRoute();
  useEffect(() => { setOpen(false); }, [route]); // đổi trang thì đóng menu
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header>
      <div className="top"><Socials className="w" /></div>
      <div className="logo">
        <a href={withBase("/")} aria-label="Thái Sơn Foods"><img src={logo} alt="Thái Sơn Foods" width="271" height="81" /></a>
      </div>
      <nav className="nav" aria-label="Menu chính">
        {MENU.map((m) => <a key={m.id} className={current === m.id ? "on" : undefined} {...menuLink(m)}><MenuImg m={m} /></a>)}
      </nav>

      <div className="mhead">
        <button type="button" aria-label="Mở menu" onClick={() => setOpen(true)}><Burger /></button>
        <a href={withBase("/")} aria-label="Thái Sơn Foods"><img src={logo} alt="Thái Sơn Foods" /></a>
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

/* Địa chỉ nằm trên một dòng; chỉ khi màn hình quá hẹp mới xuống dòng, và chỉ ngắt trước thành phố */
const Address = ({ text }) => {
  const i = text.lastIndexOf(", ");
  return <span><span>{text.slice(0, i + 1)}</span> <span>{text.slice(i + 2)}</span></span>;
};

export function Footer() {
  const c = TS.contact;
  return (
    <footer className="foot">
      <div><a className="flogo" href={withBase("/")} aria-label="Thái Sơn Foods"><img src={logo} alt="Thái Sơn Foods" /></a></div>
      <div><p>{TS.connect}</p></div>
      <div className="addr">
        <p>
          <span>VĂN PHÒNG KINH DOANH</span>
          <Address text={c.address} />
          <span>{c.email}</span>
          <span>Hotline: {c.hotline}</span>
        </p>
        <a className="pol" href={c.policy}>CHÍNH SÁCH BÁN HÀNG</a>
      </div>
      {/* Mạng xã hội (lưới 2×2) và mã QR: điện thoại xếp hai khối nằm ngang nhau */}
      <div className="fconn">
        <div className="fsoc">
          {["facebook", "instagram", "pinterest", "youtube"].map((k) => <a key={k} href={TS.social[k]} aria-label={k} {...ext}><Icon k={k} /></a>)}
        </div>
        <a className="qr" href={c.policy} aria-label="Chính sách bán hàng" style={{ backgroundImage: `url("${UPLOADS}2021/02/qr-code-chinh-sach.webp")` }} />
      </div>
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
