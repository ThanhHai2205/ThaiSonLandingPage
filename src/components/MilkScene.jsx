import { useEffect, useRef, useState } from "react";
import TS from "../content/site.js";
import { ext } from "./ui.jsx";
import gaoLut from "../assets/images/loi-song/anh-dong-gao-lut.webp";
import hatSen from "../assets/images/loi-song/anh-dong-hat-sen.webp";
import "../styles/milk-scene.css";

/* Ảnh động "Hương đồng gió nội": một ảnh tĩnh 625×958 được cắt thành từng phần bằng SVG,
   mỗi phần chuyển động riêng. Toạ độ bên dưới là điểm ảnh của từng file ảnh,
   nên nếu thay ảnh khác bố cục thì phải đo lại.
   main = vòng tròn lớn; b1…b4 = vòng nhỏ, từ bé đến to (cũng là thứ tự bật ra). */
const W = 625, H = 958;
const bubble = (id, cx, cy, r, extra) => ({ id, at: [cx, cy], r, shape: <circle cx={cx} cy={cy} r={r} />, ...extra });
const box = (id, at, x, y, w, h) => ({ id, at, shape: <rect x={x} y={y} width={w} height={h} /> });
const SCENES = {
  gaoLut: {
    art: gaoLut,
    label: "Sữa gạo lứt Mekong Xanh – Hương đồng gió nội",
    layers: [
      bubble("main", 334.5, 480, 242, { shine: true }),
      bubble("b1", 66.5, 353.5, 41),
      bubble("b2", 123.5, 240, 57),
      bubble("b3", 261, 153, 73),
      bubble("b4", 467, 143, 103),
      box("text", [220, 790], 92, 734, 256, 112),
      { id: "sack", at: [465, 852], shape: <polygon points="462,682 565,682 565,858 376,858 376,724 405,724 440,704 462,688" /> },
      box("tree", [327, 946], 160, 858, 336, 96),
    ],
  },
  hatSen: {
    art: hatSen,
    label: "Sữa hạt sen Mekong Xanh – Hương đồng gió nội",
    layers: [
      bubble("main", 289, 474.5, 237, { shine: true }),
      bubble("b1", 560, 351, 42),
      bubble("b2", 507, 241, 60),
      bubble("b3", 362.5, 150.5, 73),
      bubble("b4", 157.5, 141.5, 105),
      box("text", [448, 825], 328, 774, 240, 102),
      box("pond", [190, 850], 56, 734, 266, 170),
    ],
  },
};

export default function MilkScene({ name, className = "" }) {
  const { art, label, layers } = SCENES[name];
  const uid = `milk-${name}`; // mỗi ảnh một bộ id riêng vì cùng nằm trên một trang
  const ref = useRef(null);
  const [play, setPlay] = useState(false);
  /* Chỉ bắt đầu khi người xem cuộn tới, để thấy được đoạn các vòng tròn bật ra */
  useEffect(() => {
    if (!window.IntersectionObserver) { setPlay(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlay(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <a ref={ref} className={`milk milk-${name}${play ? " play" : ""} ${className}`.trim()} href={TS.shop} {...ext} aria-label={`${label} – mua tại Shop Lá Xanh`} title="Mua tại Shop Lá Xanh">
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          {layers.map((l) => <clipPath key={l.id} id={`${uid}-${l.id}`}>{l.shape}</clipPath>)}
          <linearGradient id={`${uid}-light`}>
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".65" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="#fff" />
        {layers.map((l) => {
          const origin = { transformOrigin: `${l.at[0]}px ${l.at[1]}px` };
          return (
            <g key={l.id} className={`mk mk-${l.id}`} style={origin}>
              <g className="mk-loop" style={origin}>
                <g clipPath={`url(#${uid}-${l.id})`}>
                  <image href={art} width={W} height={H} />
                  {l.shine && (
                    <g transform={`rotate(20 ${l.at.join(" ")})`}>
                      <rect className="mk-shine" x={l.at[0] - 375} y={l.at[1] - 330} width="130" height="660" fill={`url(#${uid}-light)`} />
                    </g>
                  )}
                </g>
              </g>
            </g>
          );
        })}
      </svg>
    </a>
  );
}
