/* Sản phẩm giới thiệu ở mỗi mục, giống trang chủ thaisonfoods.vn */
import { UP } from "./constants.js";

export const products = {
  /* Đầu trang chuyên mục Lối sống: slider 2 ảnh */
  "loi-song": {
    slides: [
      { img: UP + "2026/02/anh-2-2.png", url: "#/bai/cung-co-hoa-thay-mau-ao-moi", alt: "Cùng cỏ hoa thay màu áo mới" },
      { img: UP + "2019/12/03.jpg", url: "#/bai/huong-sen-dat-viet", alt: "Hương sen đất Việt" }
    ],
    w: 1620, h: 800, tone: ["#E98DA8", "#8CC152"]
  },
  /* Đầu mục Món ngon quê Việt: Sữa Bắp Nếp (ảnh riêng trong src/assets/images) */
  "mon-ngon-que-viet": { img: new URL("../assets/images/sua-bap-nep-1100x440.jpg", import.meta.url).href, alt: "Sữa Bắp Nếp Thái Sơn", url: "https://shop.thaisonfoods.vn/", w: 1100, h: 440, tone: ["#F2C230", "#8CC63F"] },
  /* Đầu trang chuyên mục Trải nghiệm: video YouTube */
  "trai-nghiem": { video: "Pv2ftquzcp0", alt: "Video Thái Sơn", w: 16, h: 9, tone: ["#F2B544", "#7CC242"] },
  /* Cuối mục Trải nghiệm: Sữa Hạt Sen (ảnh riêng trong src/assets/images) */
  "yoo": { img: new URL("../assets/images/sua-hat-sen-1100x440.jpg", import.meta.url).href, alt: "Sữa Hạt Sen Thái Sơn", url: "https://shop.thaisonfoods.vn/", w: 1100, h: 440, tone: ["#7CC242", "#E98DA8"] }
};
