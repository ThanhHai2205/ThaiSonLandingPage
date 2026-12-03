import TS from "../data.js";
import { Img, link } from "../components/common.jsx";

/* Thành phần dùng chung cho giao diện theo mẫu "Trang chủ" & "Trang bài viết" */

export const SHOP = TS.shop;
/* Logo chữ "Thái Sơn – món ngon quê Việt" (bản lưu trong src/assets/images/web) */
export const LOGO = new URL("../assets/images/web/logo-thai-son.png", import.meta.url).href;
export const HOTLINE = "1900 6725";
/* Ảnh chai Sữa Bắp Nếp (banner ngang, cắt về phía chai khi đặt trong khung vuông) */
/* Ảnh riêng trong src/assets/images/web (bản nén từ ảnh gốc cùng thư mục cha) */
const asset = (name) => new URL(`../assets/images/web/${name}`, import.meta.url).href;

/* Ảnh nền đầu trang: đồng lúa xanh (từ bài "Nơi bình yên giữa phố Hội"),
   đã cắt bỏ mép phải có logo in sẵn; bản nén trong src/assets/images/web */
export const HERO_IMG = asset("hero-dong-lua.jpg");
export const HERO_POS = "50% 62%";


/* Thức uống cho thẻ sản phẩm tự chuyển (ảnh dọc, hiện trọn chai) */
export const PRODUCTS = [
  { name: "Sữa Bắp Nếp Thái Sơn", tag: "Vị quê trong từng chai", img: asset("sp-bap-nep.jpg"), price: "18.000₫", tone: "#C9A227" },
  { name: "Sữa Hạt Sen Mekong Xanh", tag: "Ăn sạch, sống lành", img: asset("sp-hat-sen.jpg"), tone: "#B98A3E" },
  { name: "Sữa Gạo Lứt Mekong Xanh", tag: "Hạt gạo từ đồng bằng sông Cửu Long", img: asset("sp-gao-lut.jpg"), tone: "#A0563F" },
  { name: "Nha Đam Mủ Trôm Thái Sơn", tag: "Mát lành từ thiên nhiên", img: asset("sp-nha-dam.jpg"), tone: "#4E9A36" },
  { name: "Táo Đỏ Hạt Chia Thái Sơn", tag: "Nước giải khát thanh mát", img: asset("sp-tao-do.jpg"), tone: "#C8352B" },
];

/* Màu nhãn theo tên danh mục / chuyên mục */
const TONES = {
  "Miền Bắc": "sage",
  "Miền Trung": "sand",
  "Miền Nam": "blush",
  "Lối sống": "sage",
  "Cơm nhà": "sage",
  "Nét dân dã": "sage",
  "Xu hướng": "sage",
};
export const tone = (name) => TONES[name] || "beige";

export function Tag({ name, href, big }) {
  const cls = `q-tag t-${tone(name)}${big ? " big" : ""}`;
  return href ? <a className={cls} {...link(href)}>{name}</a> : <span className={cls}>{name}</span>;
}

/* Ảnh trong khung bo góc, có nền màu trong lúc tải */
export function Photo({ src, alt, className = "", eager, pos, ...rest }) {
  return (
    <span className={`q-photo ${className}`.trim()} style={pos ? { "--pos": pos } : undefined} {...rest}>
      <Img src={src} alt={alt} eager={eager} />
    </span>
  );
}

export function ArrowR() {
  return (
    <svg className="q-ar" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/* Biểu tượng bắp (theo file mẫu) */
/* Bông lúa: biểu tượng nét mảnh giữa huy hiệu xoay */
export function CornMark() {
  return (
    <svg className="q-corn" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M17 37c0-9 2-19 9-30" />
      <path d="M18 27c-4 0-7-2-8-6 4 0 7 2 8 6z" />
      <path d="M21 19c3-2 6-2 8 0-2 2-5 2-8 0zM19.5 24c3-2 6-2 8 0-2 2-5 2-8 0zM23 14c3-2 6-2 8-.5-2 2-5 2.5-8 .5zM25 9.5c2.5-2 5-2.5 7-1.5-1.5 2-4.5 3-7 1.5z" />
      <path d="M15 33c-3-1-6-1-8 1" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  );
}

/* Tìm bài theo slug, kèm danh mục con và chuyên mục */
export function post(slug) {
  for (const s of TS.sections) for (const g of s.groups) {
    const p = g.posts.find((x) => x.slug === slug);
    if (p) return { ...p, group: g, section: s };
  }
  return null;
}

/* Tiêu đề mục: dòng nhỏ màu xanh + tiêu đề lớn + mô tả, bên phải là liên kết/nhãn */
export function SecHead({ eyebrow, title, desc, right }) {
  return (
    <div className="q-sechead">
      <div>
        <p className="q-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {desc && <p className="q-desc">{desc}</p>}
      </div>
      {right}
    </div>
  );
}
