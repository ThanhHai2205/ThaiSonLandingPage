import { useEffect, useRef } from "react";

/* ==========================================================
   Hiệu ứng chuyển động dùng chung
   - [data-parallax]: ảnh trôi chậm hơn trang khi cuộn
   - [data-tilt]:     thẻ nghiêng nhẹ theo con trỏ, có vệt sáng
   - [data-mouse]:    vùng nhận vị trí con trỏ (--mx, --my từ -1 đến 1)
   - [data-fx]:       hiện dần khi cuộn tới (thêm lớp "fx-in")
   Tất cả tắt khi người dùng bật "giảm chuyển động".
   ========================================================== */
const still = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const fine = () => window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

export function useFx() {
  useEffect(() => {
    if (still()) {
      document.querySelectorAll("[data-fx]").forEach((el) => el.classList.add("fx-in"));
      return;
    }

    /* Thị sai khi cuộn */
    let raf = 0;
    const scroll = () => {
      raf = 0;
      const vh = window.innerHeight;
      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 … 1
        el.style.setProperty("--py", `${(-p * 7).toFixed(2)}%`);
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(scroll); };

    /* Nghiêng theo con trỏ + vị trí con trỏ trong vùng */
    let last = null;
    let lastM = null;
    const move = (e) => {
      const t = e.target.closest?.("[data-tilt]");
      if (last && last !== t) reset(last);
      last = t;
      if (t) {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        t.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
        t.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
        t.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        t.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
        t.classList.add("tilting");
      }
      const m = e.target.closest?.("[data-mouse]");
      if (lastM && lastM !== m) { lastM.style.removeProperty("--mx"); lastM.style.removeProperty("--my"); }
      lastM = m;
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        m.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      }
    };
    const reset = (t) => {
      t.classList.remove("tilting");
      t.style.removeProperty("--rx");
      t.style.removeProperty("--ry");
    };
    const leave = () => { if (last) reset(last); last = null; };

    /* Hiện dần khi cuộn tới; theo dõi cả phần tử thêm sau (trang bài viết tải chậm) */
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("fx-in"); io.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    const scan = () => {
      document.querySelectorAll("[data-fx]:not(.fx-in):not([data-fx-on])").forEach((el) => {
        el.setAttribute("data-fx-on", "");
        io.observe(el);
      });
      onScroll();
    };
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById("root") || document.body, { childList: true, subtree: true });
    scan();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (fine()) {
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", leave);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
}

/* Thanh tiến độ cuộn mảnh trên cùng trang */
export function ScrollBar() {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    update();
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return <div className="q-scrollbar" aria-hidden="true"><i ref={bar} /></div>;
}

/* Chữ chạy vòng tròn (huy hiệu xoay) */
let ringId = 0;
export function Ring({ text, size = 130, className = "", children }) {
  const id = useRef(`q-ring-${++ringId}`).current;
  return (
    <span className={`q-ring-badge ${className}`.trim()} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <defs><path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
        <text><textPath href={`#${id}`} textLength="236">{text}</textPath></text>
      </svg>
      {children && <span className="q-ring-in">{children}</span>}
    </span>
  );
}

/* Chiếc lá trang trí bay lơ lửng */
export function Leaf({ className, tone = "#7F9445" }) {
  return (
    <span className={`q-leaf ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 40">
        <path d="M6 34C6 18 16 6 34 6c0 18-12 28-28 28z" fill={tone} />
        <path d="M8 32C15 24 22 17 31 9" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}
