/* Chuyển qua lại giữa chữ có định dạng trong bài (mảng đoạn {t, b, i, href}) và chữ gõ trong ô soạn:
   **đậm**  *nghiêng*  [chữ](đường dẫn)  xuống dòng = xuống dòng. Ký tự \ * [ ] gõ thêm dấu \ phía trước. */
const esc = (s) => s.replace(/[\\*[\]]/g, "\\$&");

export function toMarkup(segs = []) {
  let out = "", b = false, i = false;
  const style = (nb, ni) => { if (nb !== b) out += "**"; if (ni !== i) out += "*"; b = nb; i = ni; };
  for (let k = 0; k < segs.length;) {
    const s = segs[k];
    if (s.t === "\n") { style(false, false); out += "\n"; k++; continue; }
    if (s.href) {
      let j = k;
      while (j < segs.length && segs[j].t !== "\n" && segs[j].href === s.href) j++;
      style(false, false);
      out += "[";
      for (let m = k; m < j; m++) { style(!!segs[m].b, !!segs[m].i); out += esc(segs[m].t); }
      style(false, false);
      out += `](${s.href})`;
      k = j;
      continue;
    }
    style(!!s.b, !!s.i);
    out += esc(s.t);
    k++;
  }
  style(false, false);
  return out;
}

const LINK = /^\[((?:\\.|[^\]\\])*)\]\(([^)\s]*)\)/;

export function fromMarkup(src = "") {
  const out = [];
  const add = (seg) => {
    const p = out[out.length - 1];
    if (p && p.t !== "\n" && seg.t !== "\n" && !!p.b === !!seg.b && !!p.i === !!seg.i && p.href === seg.href) p.t += seg.t;
    else out.push(seg);
  };
  const run = (str, href) => {
    let b = false, i = false, buf = "";
    const flush = () => {
      if (!buf) return;
      const seg = { t: buf };
      if (b) seg.b = true;
      if (i) seg.i = true;
      if (href) seg.href = href;
      add(seg);
      buf = "";
    };
    for (let p = 0; p < str.length;) {
      const c = str[p];
      if (c === "\\" && p + 1 < str.length) { buf += str[p + 1]; p += 2; continue; }
      if (c === "\n") { flush(); out.push({ t: "\n" }); p++; continue; }
      if (c === "*") {
        flush();
        if (str[p + 1] === "*") { b = !b; p += 2; } else { i = !i; p++; }
        continue;
      }
      if (c === "[" && !href) {
        const m = LINK.exec(str.slice(p));
        if (m) { flush(); run(m[1], m[2]); p += m[0].length; continue; }
      }
      buf += c;
      p++;
    }
    flush();
  };
  run(src.replace(/\r\n?/g, "\n").replace(/\n+$/, ""), null);
  return out;
}
