import { useEffect, useRef, useState } from "react";
import TS from "../data.js";
import { SocialIcon } from "./Icons.jsx";

export const ext = { target: "_blank", rel: "noopener noreferrer" };

/* Ảnh hiện dần khi tải xong (nền nhấp nháy nhẹ trong lúc chờ) */
export function Img({ src, alt = "", eager = false }) {
  const ref = useRef(null);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setOk(true);
  }, [src]);
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      referrerPolicy="no-referrer"
      className={`fx${ok ? " ok" : ""}`}
      onLoad={() => setOk(true)}
      onError={() => setOk(true)}
    />
  );
}

export function Socials() {
  return (
    <span className="soc">
      {Object.entries(TS.social).map(([k, href]) => (
        <a key={k} href={href} aria-label={k} {...ext}>{SocialIcon[k]}</a>
      ))}
    </span>
  );
}

/* Hiện dần khi cuộn tới */
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`rv${shown ? " in" : ""} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

/* Thứ tự xuất hiện lần lượt cho các phần tử con */
export const order = (i) => ({ "--i": i });

/* Ảnh sản phẩm nhỏ đặt cạnh danh mục con */
/* p.crop = { w, h, pos }: cắt ảnh theo khung mới (vd. banner ngang thành khung dọc) */
const frame = (p) => p.crop || p;
export const isTall = (p) => !!p && frame(p).h >= frame(p).w;
export function Side({ p, className = "", style }) {
  if (!p) return null;
  const f = frame(p);
  const cls = `side-prod${isTall(p) ? " tall" : " wide"}${p.logo ? " logo" : ""}${p.crop ? " cropped" : ""} ${className}`.trim();
  const st = { aspectRatio: `${f.w} / ${f.h}`, ...(p.crop?.pos && { "--pos": p.crop.pos }), ...style };
  const img = <Img src={p.img} alt={p.alt} />;
  return p.url
    ? <a className={cls} {...link(p.url)} style={st}>{img}</a>
    : <div className={cls} style={st}>{img}</div>;
}

/* Liên kết: trang nội bộ (#/...) mở tại chỗ, liên kết ngoài mở tab mới */
export const link = (url) => (url && !url.startsWith("#") ? { href: url, ...ext } : { href: url });
