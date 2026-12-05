/*
 * Đổi ảnh JPG/PNG sang WebP nhẹ để đưa lên web.
 *
 *   npm run img -- <ảnh hoặc thư mục> [thư mục đích] [--width=1920] [--crop=324x160]
 *
 * Ví dụ:
 *   npm run img -- design/HomePage/anh01.png src/assets/images/home
 *   npm run img -- design/bai-viet public/uploads/2027/01 --width=1400
 *   npm run img -- design/bia.jpg public/uploads/2027/01 --crop=324x160   (ảnh thu nhỏ của bài)
 *
 * --width: thu nhỏ về chiều ngang tối đa (mặc định 1920, không phóng to).
 * --crop=WxH: cắt đúng khung WxH (lưu gấp đôi cho màn hình nét), giữ vùng nổi bật của ảnh.
 * Tên file mới: bỏ dấu, khoảng trắng thành "-", đuôi .webp.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const opt = Object.fromEntries(args.filter((a) => a.startsWith("--")).map((a) => a.slice(2).split("=")));
const [input, outDir] = args.filter((a) => !a.startsWith("--"));
if (!input) {
  console.log("Cách dùng: npm run img -- <ảnh hoặc thư mục> [thư mục đích] [--width=1920] [--crop=324x160]");
  process.exit(1);
}

const maxW = Number(opt.width || 1920);
const crop = opt.crop?.match(/^(\d+)x(\d+)$/);
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
  .replace(/[^A-Za-z0-9._-]+/g, "-").replace(/-{2,}/g, "-").replace(/^-|-$/g, "");

const files = fs.statSync(input).isDirectory()
  ? fs.readdirSync(input).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f)).map((f) => path.join(input, f))
  : [input];

for (const file of files) {
  const dir = outDir || path.dirname(file);
  fs.mkdirSync(dir, { recursive: true });
  const name = slug(path.basename(file).replace(/\.\w+$/, "")) + (crop ? `-${crop[1]}x${crop[2]}` : "") + ".webp";
  const out = path.join(dir, name);
  let img = sharp(file, { limitInputPixels: false }).rotate();
  if (crop) img = img.resize(crop[1] * 2, crop[2] * 2, { fit: "cover", position: sharp.strategy.attention, withoutEnlargement: true });
  else img = img.resize({ width: maxW, withoutEnlargement: true });
  const info = await img.webp({ quality: 80, alphaQuality: 90, effort: 5, smartSubsample: true }).toFile(out);
  console.log(`${(fs.statSync(file).size / 1024).toFixed(0)}KB -> ${(info.size / 1024).toFixed(0)}KB  ${info.width}x${info.height}  ${out}`);
}
