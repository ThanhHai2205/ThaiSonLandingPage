import TS from "../data.js";
import { Reveal, Socials, ext, order } from "./common.jsx";

export default function Footer() {
  const c = TS.contact;
  return (
    <footer className="connect">
      <div className="wrap">
        <Reveal className="grid stg">
          <div style={order(0)}>
            <h2>Kết nối</h2>
            <p>{TS.connect}</p>
            <a className="btn" href={TS.shop} {...ext}>Cửa hàng</a>
          </div>
          <div style={order(1)}>
            <h5>Văn phòng kinh doanh</h5>
            <ul>
              <li>{c.address}</li>
              <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
              <li>Hotline: <a href={`tel:${c.hotline}`}><b>{c.hotline}</b></a></li>
              <li><a href={c.policy} {...ext}>Chính sách bán hàng</a></li>
            </ul>
          </div>
          <div style={order(2)}>
            <ul>
              {TS.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.name}</a></li>)}
              <li><a href={TS.shop} {...ext}>Cửa hàng</a></li>
            </ul>
            <Socials />
          </div>
        </Reveal>
        <div className="copy">© Thái Sơn Foods</div>
      </div>
    </footer>
  );
}
