import { useEffect, useState } from "react";
import TS from "../content/site.js";
import { ext } from "./ui.jsx";
import logo from "../assets/images/menu/shop-la-xanh.webp";
import "../styles/shop-badge.css";

/* Huy hiệu "Shop Lá Xanh" nổi ở góc phải dưới của 4 trang chính (xem App.jsx):
   vòng chữ xanh xoay chậm quanh logo, rê chuột vào hiện nhãn "Mua ngay" */
export default function ShopBadge() {
  /* Cuộn tới chân trang: đánh dấu để màn hình hẹp ẩn huy hiệu, khỏi che mã QR */
  const [atFoot, setAtFoot] = useState(false);
  useEffect(() => {
    const foot = document.querySelector(".foot");
    if (!foot || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setAtFoot(e.isIntersecting), { rootMargin: "0px 0px -120px 0px" });
    io.observe(foot);
    return () => io.disconnect();
  }, []);
  return (
    <a className={`sbadge${atFoot ? " at-foot" : ""}`} href={TS.shop} aria-label="Shop Lá Xanh – Mua ngay" {...ext}>
      <span className="sb-body">
        <svg className="sb-ring" viewBox="0 0 140 140" aria-hidden="true">
          <defs><path id="sb-circle" d="M70 70m-55 0a55 55 0 1 1 110 0a55 55 0 1 1 -110 0" /></defs>
          <text><textPath href="#sb-circle">UỐNG MỘT BỮA ĂN NGON LÀNH ✦ MUA NGAY ✦&#160;</textPath></text>
        </svg>
        <span className="sb-core"><img src={logo} alt="" width="361" height="160" /></span>
      </span>
      <span className="sb-tip" aria-hidden="true">Mua ngay →</span>
    </a>
  );
}
