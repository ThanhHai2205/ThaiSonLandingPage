import TS from "./data.js";

/* Chuyển tới một mục (và chọn danh mục con nếu có) */
export function goTo(si, gi = null) {
  if (gi != null) window.dispatchEvent(new CustomEvent("ts:pick", { detail: { si, gi } }));
  const el = si === 2 && gi != null
    ? document.getElementById(`tn-${gi}`)
    : document.getElementById(TS.sections[si].id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* Lắng nghe khi một danh mục con của mục `si` được chọn */
export function onPick(si, fn) {
  const h = (e) => { if (e.detail.si === si) fn(e.detail.gi); };
  window.addEventListener("ts:pick", h);
  return () => window.removeEventListener("ts:pick", h);
}
