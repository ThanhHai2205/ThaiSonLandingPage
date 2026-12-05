import { useEffect } from "react";

/* Hiệu ứng hiện dần khi cuộn tới cho toàn trang (styles/motion.css).
   Tự tìm các khối trong <main>, kể cả khối sinh ra sau (chuyển trang bài, "Xem thêm", bài tải chậm).
   Những khối cùng lọt vào màn hình một lúc hiện lần lượt từ trái sang phải, trên xuống dưới. */

/* Ảnh: trồi lên + thu nhỏ nhẹ về cỡ thật */
const IMG = [
  ".slider", ".pic", ".img-link", ".mn-hero", ".video", ".milk", ".mag", ".z-cell",
  ".art-cover", ".side-badge", ".body .img", ".body .gal", ".connect > *", ".cat-side > *", ".pt-row > *",
].join(",");
/* Chữ và khối bài: trồi lên */
const TEXT = [
  ".bt", ".pt-title", ".desc", ".lead", ".mod", ".bfoot", ".pager", ".cat-more", ".line",
  ".art h1", ".art-cat", ".sep", ".prevnext", ".rel-title",
  ".body > p", ".body > h2", ".body > h3", ".body > h4", ".body > ul", ".body > ol", ".body > blockquote", ".page h1",
].join(",");

const STEP = 90, MAX = 6; // ms giữa hai khối kề nhau, tối đa 6 bước

export function useReveal() {
  useEffect(() => {
    const root = document.querySelector("main");
    if (!root || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver((entries) => {
      const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      const byPos = shown.map((el) => [el, el.getBoundingClientRect()]).sort((a, b) => (a[1].top - b[1].top) || (a[1].left - b[1].left));
      byPos.forEach(([el], i) => {
        io.unobserve(el);
        el.style.setProperty("--rv-d", `${Math.min(i, MAX) * STEP}ms`);
        el.classList.add("in");
        /* Hiện xong thì bỏ độ trễ, để hiệu ứng rê chuột phản hồi ngay */
        el.addEventListener("transitionend", () => { el.classList.add("done"); el.style.removeProperty("--rv-d"); }, { once: true });
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    const mark = (el, kind) => {
      if (el.classList.contains("in")) return;
      if (!el.classList.contains("rv")) {
        /* Khối nằm trong một khối khác đã có hiệu ứng thì đi theo khối cha */
        if (el.parentElement?.closest(".rv")) return;
        el.classList.add("rv", kind);
      }
      io.observe(el);
    };
    const scan = (node) => {
      if (node.nodeType !== 1) return;
      for (const [sel, kind] of [[IMG, "rv-img"], [TEXT, "rv-up"]]) {
        if (node.matches(sel)) mark(node, kind);
        node.querySelectorAll(sel).forEach((el) => mark(el, kind));
      }
    };

    scan(root);
    const mo = new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(scan)));
    mo.observe(root, { childList: true, subtree: true });
    return () => { mo.disconnect(); io.disconnect(); };
  }, []);
}
