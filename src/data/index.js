/*
 * Dữ liệu trang (dùng chung cho giao diện và scripts/ chạy bằng Node).
 * Chỉ dùng import tương đối trong thư mục này — Node không hiểu bí danh "@/".
 */
import { SHOP } from "./constants.js";
import { slugify } from "./helpers.js";
import { products } from "./products.js";
import { SIDES } from "./side-products.js";
import { connect, contact, heroes, intro, logo, social } from "./site.js";
import loiSong from "./sections/loi-song.js";
import monNgon from "./sections/mon-ngon-que-viet.js";
import traiNghiem from "./sections/trai-nghiem.js";

const TS = {
  shop: SHOP,
  products,
  logo,
  heroes,
  intro,
  connect,
  contact,
  social,
  sections: [loiSong, monNgon, traiNghiem]
};

/* Sản phẩm đặt cạnh từng danh mục con */
TS.sections.forEach((s) => s.groups.forEach((g, i) => { g.product = SIDES[s.id]?.[i] || null; }));

/* Đường dẫn nội bộ cho chuyên mục và danh mục con */
TS.sections.forEach((s) => {
  s.src = s.url;
  s.url = `#/chuyen-muc/${s.id}`;
  s.groups.forEach((g) => {
    g.src = g.url;
    g.slug = slugify(g.name);
    g.url = `#/chuyen-muc/${s.id}/${g.slug}`;
  });
});

/* Tìm chuyên mục / danh mục con chứa một bài viết */
export function findPost(slug) {
  for (const s of TS.sections) for (const g of s.groups) {
    const i = g.posts.findIndex((p) => p.slug === slug);
    if (i >= 0) return { section: s, group: g, post: g.posts[i], index: i };
  }
  return null;
}

export { slugify };
export default TS;
