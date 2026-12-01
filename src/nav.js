import TS from "./data.js";

let pending = null;

/* Chuyển tới một mục trên trang chủ (và chọn danh mục con nếu có).
   Nếu đang ở trang bài viết / chuyên mục thì quay về trang chủ trước. */
export function goTo(si, gi = null) {
  if (window.location.hash.startsWith("#/")) {
    pending = { si, gi };
    window.location.hash = TS.sections[si].id;
    return;
  }
  if (gi != null) window.dispatchEvent(new CustomEvent("ts:pick", { detail: { si, gi } }));
  const el = si === 2 && gi != null
    ? document.getElementById(`tn-${gi}`)
    : document.getElementById(TS.sections[si].id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* Gọi sau khi trang chủ đã hiển thị lại */
export function flushPending() {
  if (!pending) return false;
  const { si, gi } = pending;
  pending = null;
  goTo(si, gi);
  return true;
}

/* Lắng nghe khi một danh mục con của mục `si` được chọn */
export function onPick(si, fn) {
  const h = (e) => { if (e.detail.si === si) fn(e.detail.gi); };
  window.addEventListener("ts:pick", h);
  return () => window.removeEventListener("ts:pick", h);
}
