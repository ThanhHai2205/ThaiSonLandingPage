import TS from "../data.js";
import { Img, link } from "../components/common.jsx";

/* Thành phần dùng chung cho giao diện theo mẫu "Trang chủ" & "Trang bài viết" */

export const SHOP = TS.shop;
export const HOTLINE = "1900 6725";
/* Ảnh chai Sữa Bắp Nếp (banner ngang, cắt về phía chai khi đặt trong khung vuông) */
/* Ảnh riêng trong src/assets/images/web (bản nén từ ảnh gốc cùng thư mục cha) */
const asset = (name) => new URL(`../assets/images/web/${name}`, import.meta.url).href;

/* Đầu trang: đồng lúa xanh (ảnh 2000×988 từ bài "Nơi bình yên giữa phố Hội").
   Lệch khung sang trái để không lộ logo ở góc phải ảnh gốc. */
export const HERO_IMG = "https://thaisonfoods.vn/wp-content/uploads/2020/03/Nha-Dam-Thai-Son-%E2%80%93-Noi-Binh-Yen-Giua-Pho-Hoi-01.jpg";
export const HERO_POS = "12% 50%";

/* Ảnh nhỏ 4:3 cho 3 bài phụ mục Lối sống (ảnh gốc của bài là banner nhiều chữ, bị cắt khi thu nhỏ) */
export const LS_THUMBS = {
  "ngon-mai-mon-qua-que": asset("ls-bap-nep.jpg"),
  "ngot-lam-tinh-que": asset("ls-nha-dam.jpg"),
  "cung-co-hoa-thay-mau-ao-moi": asset("ls-hoa-dao.jpg"),
};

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
export function Photo({ src, alt, className = "", eager, pos }) {
  return (
    <span className={`q-photo ${className}`.trim()} style={pos ? { "--pos": pos } : undefined}>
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
export function CornMark() {
  return (
    <svg className="q-corn" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 5c-4 3-6 9-6 16s2 11 6 12c4-1 6-5 6-12S24 8 20 5z" />
      <path d="M17 13h6M16 18h8M16 23h8M17 28h6" />
      <path d="M14 21c-4 2-6 8-5 14 4-1 8-4 10-8" />
      <path d="M26 21c4 2 6 8 5 14-4-1-8-4-10-8" />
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
