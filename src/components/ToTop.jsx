import { useEffect, useRef } from "react";

const C = 2 * Math.PI * 22;

/* Nút lên đầu trang, vòng tròn thể hiện tiến độ cuộn */
export default function ToTop() {
  const btn = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      ring.current.style.strokeDashoffset = (C * (1 - p)).toFixed(1);
      btn.current.classList.toggle("show", window.scrollY > 700);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button ref={btn} className="totop" aria-label="Lên đầu trang" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <svg viewBox="0 0 48 48">
        <g transform="rotate(-90 24 24)">
          <circle className="trk" cx="24" cy="24" r="22" />
          <circle className="prg" cx="24" cy="24" r="22" ref={ring} style={{ strokeDasharray: C, strokeDashoffset: C }} />
        </g>
        <path d="M17 27l7-7 7 7" />
      </svg>
    </button>
  );
}
