import TS from "../data.js";
import { ext, link } from "../components/common.jsx";
import { HOTLINE, SHOP } from "./ui.jsx";

const ADDR = TS.contact.address;
const SOCIAL = [["Facebook", "facebook"], ["Instagram", "instagram"], ["Pinterest", "pinterest"], ["YouTube", "youtube"]];

/* Chân trang gọn một dòng cho trang bài viết */
export function FooterSlim() {
  return (
    <footer className="q-footer slim">
      <div className="q-wrap">
        <b className="q-foot-brand">Thái Sơn Foods</b>
        <span>{ADDR} · {HOTLINE} · {TS.contact.email}</span>
        <span className="dim">© 2026 Thực Phẩm Thái Sơn</span>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <footer className="q-footer">
      <div className="q-wrap q-foot-grid">
        <div className="q-foot-about">
          <b className="q-foot-brand">Thái Sơn Foods</b>
          <p>Sữa Bắp Nếp và Nha Đam Mủ Trôm Thái Sơn cùng những câu chuyện món ngon quê Việt.</p>
        </div>
        <nav aria-label="Chuyên mục">
          <h2>Chuyên mục</h2>
          {TS.sections.map((s) => <a key={s.id} {...link(s.url)}>{s.name}</a>)}
        </nav>
        <nav aria-label="Mua sắm">
          <h2>Mua sắm</h2>
          <a {...link(SHOP)}>Cửa hàng</a>
          <a href={TS.contact.policy}>Chính sách bán hàng</a>
        </nav>
        <nav aria-label="Theo dõi">
          <h2>Theo dõi</h2>
          {SOCIAL.map(([n, k]) => <a key={k} href={TS.social[k]} {...ext}>{n}</a>)}
        </nav>
      </div>
      <div className="q-wrap q-foot-bottom">
        <span>© 2026 Thực Phẩm Thái Sơn</span>
        <span>{ADDR} · {HOTLINE}</span>
      </div>
    </footer>
  );
}
