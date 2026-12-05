import { useState } from "react";
import TS from "../content/site.js";
import { ALL, Chev, UPLOADS, allPosts, allUrl, ext, sectionPosts } from "./ui.jsx";
import logoMonNgon from "../assets/images/brand/logo-mon-ngon-que-viet.webp";
import slogan from "../assets/images/brand/uong-mot-bua-an-ngon-lanh.webp";
import suaBapNep from "../assets/images/loi-song/doc-sua-bap-nep.webp";
import suaGaoLut from "../assets/images/loi-song/doc-sua-gao-lut.webp";
import suaHatSen from "../assets/images/home/xanh-lotus-milk.webp";
import taoDo from "../assets/images/trai-nghiem/doc-tao-do.webp";
import nhaDam from "../assets/images/trai-nghiem/doc-nha-dam.webp";
import "../styles/cat-side.css";

/* Ô sản phẩm trong cột bên */
const PRODUCTS = [
  { name: "Sữa bắp nếp", img: suaBapNep },
  { name: "Sữa gạo lứt", img: suaGaoLut },
  { name: "Sữa hạt sen", img: suaHatSen },
  { name: "Táo đỏ hạt chia", img: taoDo },
  { name: "Nha đam mủ trôm", img: nhaDam },
  { name: "Trà sữa Ciao", img: UPLOADS + "2026/06/ciao-2286x1000-1.webp", url: "https://trasuaciao.vn/" },
];

/* Danh mục dạng cây: Tất cả bài viết → chuyên mục → danh mục con (kèm số bài).
   sid / slug: trang đang xem. collapsible: cả cây gập lại được (điện thoại). */
export function CatTree({ sid, slug, collapsible }) {
  const [show, setShow] = useState(!collapsible);
  const [open, setOpen] = useState(() => Object.fromEntries(TS.sections.map((s) => [s.id, sid === "moi-nhat" || sid === s.id])));
  const here = (on) => (on ? { className: "on", "aria-current": "page" } : null);
  return (
    <nav className="cbox tree" aria-label="Danh mục bài viết">
      {collapsible
        ? <button type="button" className="cbox-h" aria-expanded={show} onClick={() => setShow(!show)}>Danh mục bài viết <Chev /></button>
        : <div className="cbox-h">Danh mục bài viết</div>}
      {show && (
        <div className="cbox-b">
          <a href={allUrl("moi-nhat")} {...here(sid === "moi-nhat")}><span>Tất cả bài viết</span><b>{allPosts().length}</b></a>
          <ul>
            {TS.sections.map((s) => (
              <li key={s.id}>
                <div className="t-row">
                  <button type="button" className="t-tg" aria-expanded={open[s.id]} aria-label={`Mở danh mục ${s.name}`} onClick={() => setOpen({ ...open, [s.id]: !open[s.id] })}><Chev /></button>
                  <a href={allUrl(s.id)} {...here(sid === s.id && slug === ALL)}><span>{s.name}</span><b>{sectionPosts(s).length}</b></a>
                </div>
                {open[s.id] && (
                  <ul>
                    {s.groups.map((g) => (
                      <li key={g.slug}><a href={g.url} {...here(sid === s.id && slug === g.slug)}><span>{g.name}</span><b>{g.posts.length}</b></a></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

function Products() {
  return (
    <div className="cbox prods">
      <div className="cbox-h">Sản phẩm</div>
      <div className="cbox-b">
        <ul>
          {PRODUCTS.map((p) => (
            <li key={p.name}>
              <a href={p.url || TS.shop} {...ext}>
                <span className="pr-img"><img src={p.img} alt="" loading="lazy" decoding="async" /></span>
                <span className="pr-name">{p.name}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="pr-shop" href={TS.shop} {...ext}>Mua tại Shop Lá Xanh <Chev /></a>
      </div>
    </div>
  );
}

/* Cột bên của trang danh sách bài: hai hình thương hiệu ở trên, bên dưới là cây danh mục và
   box sản phẩm đứng yên khi cuộn. tree = false khi cây đã đặt ở đầu trang (điện thoại) */
export default function CatSide({ sid, slug, tree = true }) {
  return (
    <aside className="cat-side">
      <div className="cs-brand">
        <a className="cs-logo" href="#/chuyen-muc/mon-ngon-que-viet"><img src={logoMonNgon} alt="Món ngon quê Việt" width="640" height="640" /></a>
        <a className="cs-slogan" href={TS.shop} {...ext}><img src={slogan} alt="Uống một bữa ăn ngon lành" width="640" height="609" /></a>
      </div>
      <div className="cs-stick">
        {tree && <CatTree sid={sid} slug={slug} />}
        <Products />
      </div>
    </aside>
  );
}
