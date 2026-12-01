import { useEffect, useState } from "react";
import TS from "../data.js";
import { goTo } from "../nav.js";
import { Chevron, Close } from "./Icons.jsx";
import { Img, Socials, ext } from "./common.jsx";

/* Thanh danh mục trượt từ bên phải, dạng cây */
export default function Drawer({ open, active, onClose }) {
  const [exp, setExp] = useState(0);

  useEffect(() => {
    if (!open) return;
    const i = TS.sections.findIndex((s) => s.id === active);
    setExp(i < 0 ? 0 : i);
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (si, gi) => (e) => {
    e.preventDefault();
    onClose();
    setTimeout(() => goTo(si, gi), 60);
  };

  return (
    <div className={`drawer${open ? " open" : ""}`} aria-hidden={!open}>
      <div className="drawer-bg" onClick={onClose} />
      <aside className="drawer-panel" role="dialog" aria-modal="true" aria-label="Danh mục">
        <div className="dh">
          <a href="#top" onClick={onClose}><Img src={TS.logo} alt="Thái Sơn — Món ngon quê Việt" eager /></a>
          <button className="dx" aria-label="Đóng" onClick={onClose}><Close /></button>
        </div>

        <nav className="tree">
          {TS.sections.map((s, si) => (
            <div key={s.id} className={`branch${exp === si ? " on" : ""}${active === s.id ? " cur" : ""}`} style={{ "--i": si }}>
              <div className="bh">
                <a href={`#${s.id}`} onClick={pick(si, null)}>
                  <b>0{si + 1}</b>
                  <span>{s.name}</span>
                </a>
                <button className="tog" aria-label={s.name} aria-expanded={exp === si} onClick={() => setExp(exp === si ? -1 : si)}>
                  <Chevron />
                </button>
              </div>
              <div className="leaves">
                <div>
                  {s.groups.map((g, gi) => (
                    <a key={g.name} className="leaf" href={`#${s.id}`} onClick={pick(si, gi)} style={{ "--j": gi }}>
                      <span className="th"><Img src={g.posts[0].img} alt="" eager /></span>
                      <span className="nm">{g.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="df">
          <a className="shop" href={TS.shop} {...ext}>Cửa hàng</a>
          <a className="hot" href={`tel:${TS.contact.hotline}`}>Hotline: <b>{TS.contact.hotline}</b></a>
          <Socials />
        </div>
      </aside>
    </div>
  );
}
