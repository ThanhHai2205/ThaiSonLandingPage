/* Sau mỗi lần deploy, tên các file code đổi (vd. ArticlePage-xxxx.js).
   Tab mở từ trước vẫn gọi tên cũ → 404 → trang trắng.
   Khi nạp file thất bại: tải lại trang một lần để lấy bản mới. */
const KEY = "ts-chunk-reload";

export function reloadOnce(err) {
  const last = Number(sessionStorage.getItem(KEY) || 0);
  if (Date.now() - last > 15000) {
    sessionStorage.setItem(KEY, String(Date.now()));
    window.location.reload();
    return new Promise(() => {}); // chờ trang tải lại
  }
  throw err;
}

export const loadChunk = (fn) => () => fn().catch(reloadOnce);
