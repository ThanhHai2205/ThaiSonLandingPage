/* Sản phẩm đặt cạnh từng danh mục con, theo các trang chuyên mục trên thaisonfoods.vn */
import { side } from "./helpers.js";

export const SIDES = {
  "loi-song": [
    side("2026/02/hinh-website-doc-sgl-2026.jpg", 625, 958, "Sản phẩm Thái Sơn"),
    side("2026/02/hinh-website-doc-shs-2026.jpg", 625, 958, "Sữa hạt sen Thái Sơn"),
    /* Xu hướng: Sữa Bắp Nếp chụp tự nhiên cạnh hoa vàng (cắt khung 9:10, đủ ba chai) */
    { ...side("2026/12/con-lai-1.jpg", 2000, 800, "Sữa Bắp Nếp Thái Sơn"), crop: { w: 9, h: 10, pos: "61% 50%" } }
  ],
  "mon-ngon-que-viet": [
    side("2026/02/hinh-website-doc-shs-2026.jpg", 625, 958, "Sữa hạt sen Thái Sơn"),
    { ...side("2022/12/MNQV_BANNE-1600x700-SAM-LA-HAN-221202.png", 1600, 700, "Sâm la hán Thái Sơn"), crop: { w: 3, h: 4, pos: "50% 50%" } },
    side("2026/02/hinh-website-doc-sgl-2026.jpg", 625, 958, "Sản phẩm Thái Sơn")
  ],
  "trai-nghiem": [
    /* Ven đường: Sữa gạo lứt trên bàn gỗ giữa đồng lúa (ảnh tự nhiên, cắt khung dọc) */
    { ...side("2026/12/sgl-1100x440-1.jpg", 1100, 440, "Sữa gạo lứt Mekong Xanh"), crop: { w: 4, h: 5, pos: "54% 50%" }, tone: "#A9B83A" },
    { ...side("2023/10/Logo-Thai-Son-Group-NEW.png", 1181, 1181, "Thái Sơn Group", null), logo: true, tone: "#1E9BD7" },
    { ...side("2026/02/hinh-website-doc-sgl-2026-1.jpg", 625, 958, "Sản phẩm Thái Sơn"), tone: "#E08AA4" },
    /* Du lịch: Nha đam mủ trôm trên nền lá xanh (ảnh tự nhiên, cắt khung dọc) */
    { ...side("2026/12/md-1100-x-440-1.jpg", 2000, 800, "Nha đam mủ trôm Thái Sơn"), crop: { w: 4, h: 5, pos: "59% 50%" }, tone: "#5BAF3C" }
  ]
};
