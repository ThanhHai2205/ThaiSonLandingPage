import { SHOP, SITE, UP } from "./constants.js";

/* Bài viết: đường dẫn nội bộ #/bai/<slug>, ảnh và trích dẫn từ thaisonfoods.vn */
export function p(title, slug, img, excerpt) {
  const id = slug.split("/").filter(Boolean).join("/");
  return { title, slug: id, url: `#/bai/${id}`, src: SITE + slug, img: UP + img, excerpt };
}

/* Ảnh sản phẩm đặt cạnh danh mục con */
export const side = (img, w, h, alt, url = SHOP) => ({ img: UP + img, w, h, alt, url });

/* Đường dẫn nội bộ cho chuyên mục và danh mục con (thay vì mở thaisonfoods.vn) */
export const slugify = (str) => str.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
