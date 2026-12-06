import { supabase } from "../../lib/supabase.js";

/* Xử lý ảnh ngay trên máy admin trước khi tải lên: đổi sang WebP, thu nhỏ → tiết kiệm dung lượng
   kho ảnh và băng thông khi khách xem. */
const toBlob = (canvas, q) => new Promise((resolve) => canvas.toBlob(resolve, "image/webp", q));

/* Ảnh trong bài / ảnh bìa: rộng tối đa 1600px */
export async function resizeImage(file, maxW = 1600, quality = 0.82) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, maxW / bmp.width);
  const w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  c.getContext("2d").drawImage(bmp, 0, 0, w, h);
  bmp.close?.();
  return { blob: await toBlob(c, quality), w, h };
}

/* Ảnh thu nhỏ 324×160: cắt giữa cho vừa khung */
export async function thumbImage(file, w = 324, h = 160, quality = 0.8) {
  const bmp = await createImageBitmap(file);
  const k = Math.max(w / bmp.width, h / bmp.height);
  const sw = w / k, sh = h / k;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  c.getContext("2d").drawImage(bmp, (bmp.width - sw) / 2, (bmp.height - sh) / 2, sw, sh, 0, 0, w, h);
  bmp.close?.();
  return { blob: await toBlob(c, quality), w, h };
}

/* Tải lên kho ảnh "media", trả về đường dẫn trong kho (vd. posts/2026/12/ten-anh-lx3k.webp).
   Tên file không trùng nên cho trình duyệt lưu đệm một năm */
export async function uploadImage(blob, name = "anh") {
  const d = new Date();
  const base = name.replace(/[^a-z0-9-]/gi, "").toLowerCase().slice(0, 40) || "anh";
  const path = `posts/${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${base}-${Date.now().toString(36)}.webp`;
  const { error } = await supabase.storage.from("media").upload(path, blob, { contentType: "image/webp", cacheControl: "31536000" });
  if (error) throw error;
  return path;
}

/* Xoá ảnh trong kho (bỏ qua ảnh "uploads/..." của trang và địa chỉ ngoài); lỗi thì thôi */
export async function removeImages(paths) {
  const own = [...new Set(paths)].filter((p) => p && !/^(https?:|uploads\/|\/)/.test(p));
  if (own.length) await supabase.storage.from("media").remove(own).catch(() => {});
}
