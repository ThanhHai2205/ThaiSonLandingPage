import { Fragment } from "react";
import TS from "../data.js";
import { Reveal, ext, link, order } from "../components/common.jsx";
import { Leaf, Ring } from "./fx.jsx";
import { ArrowR, CornMark, HERO_IMG, HERO_POS, HOTLINE, Photo, SHOP, SecHead, Tag, post } from "./ui.jsx";

const [LS, MN, TN] = TS.sections;
const ADDR = TS.contact.address;

const HERO_WORDS = ["Trở", "về", "với", "giá", "trị"];

/* Đầu trang: chữ hiện từng từ, ảnh mở khung, lá bay theo con trỏ, huy hiệu xoay */
function Hero() {
  return (
    <section className="q-hero q-wrap" data-mouse>
      <div className="q-hero-tx">
        <p className="q-eyebrow q-in" style={{ "--d": 0 }}>Món ngon quê Việt</p>
        <h1 aria-label="Trở về với giá trị thuần khiết">
          {HERO_WORDS.map((w, i) => (
            <Fragment key={w}>
              <span className="q-w" aria-hidden="true"><span style={{ "--d": i + 1 }}>{w}</span></span>{" "}
            </Fragment>
          ))}
          <span className="q-w q-hl" aria-hidden="true">
            <span style={{ "--d": 6 }}>thuần khiết</span>
            <svg viewBox="0 0 300 20" preserveAspectRatio="none"><path d="M3 14C60 5 140 4 297 10" /></svg>
          </span>
        </h1>
        <p className="q-lead q-in" style={{ "--d": 8 }}>
          Những câu chuyện về đồng quê, ẩm thực ba miền và con người Việt Nam, cùng các thức uống
          Thái Sơn làm từ nguyên liệu thiên nhiên.
        </p>
        <div className="q-btns q-in" style={{ "--d": 9 }}>
          <a className="q-btn" href="#loi-song">Đọc câu chuyện quê <ArrowR /></a>
          <a className="q-btn ghost" {...link(SHOP)}>Ghé cửa hàng</a>
        </div>
      </div>
      <div className="q-hero-media">
        <div className="q-hero-frame">
          <Photo src={HERO_IMG} alt="Cánh đồng lúa xanh mướt dưới nắng sớm" className="q-hero-img" pos={HERO_POS} eager data-parallax />
          <span className="q-sun" aria-hidden="true" />
        </div>
        <Ring text="MÓN NGON QUÊ VIỆT • THÁI SƠN FOODS • " className="q-hero-ring"><CornMark /></Ring>
        <Leaf className="l1" />
        <Leaf className="l2" tone="#C9A227" />
        <Leaf className="l3" tone="#9DB067" />
      </div>
    </section>
  );
}


function LoiSong() {
  const main = post("huong-que-vuong-van-niu-chan-ai");
  /* Ba bài phụ có ảnh chụp thật của bài viết (không dùng các bài có ảnh banner sản phẩm) */
  const side = ["soi-bun-ngon-tham-tinh-que-viet", "ngot-ngao-cay-trai-mien-tay", "nho-huong-mam-nhi-da-long-bang-khuang"].map(post);
  return (
    <Reveal as="section" className="q-sec q-wrap" id={LS.id}>
      <SecHead
        eyebrow="Bài viết mới nhất"
        title={LS.name}
        desc="Đất nước mến yêu là nơi hiện hữu muôn ngàn giá trị tinh túy của nền ẩm thực cổ truyền."
        right={<a className="q-more" {...link(LS.url)}>Xem tất cả bài viết <ArrowR /></a>}
      />
      <div className="q-ls">
        <a className="q-ls-main" {...link(main.url)}>
          <Photo src={main.img} alt={main.title} data-parallax />
          <Tag name={LS.name} />
          <h3>{main.title}</h3>
          <span className="q-read">Đọc bài viết <ArrowR /></span>
        </a>
        <div className="q-ls-list stg">
          {side.map((p, i) => (
            <a key={p.slug} className="q-ls-item" {...link(p.url)} style={order(i)}>
              <Photo src={p.img} alt={p.title} pos="35% 55%" />
              <span>
                <Tag name={LS.name} />
                <h3>{p.title}</h3>
              </span>
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function MonNgon() {
  return (
    <section className="q-band" id={MN.id}>
      <Reveal className="q-wrap">
        <SecHead
          eyebrow="Ẩm thực ba miền"
          title={MN.name}
          desc="Mỗi miền một khẩu vị, một cách nêm nếm và một câu chuyện riêng."
          right={<div className="q-tags">{MN.groups.map((g) => <Tag key={g.slug} name={g.name} href={g.url} big />)}</div>}
        />
        <div className="q-cards stg">
          {MN.groups.map((g, i) => {
            const p = g.posts[0];
            return (
              <a key={p.slug} className="q-card" {...link(p.url)} style={order(i)} data-tilt>
                <Photo src={p.img} alt={p.title} />
                <span className="q-card-tx">
                  <Tag name={g.name} />
                  <h3>{p.title}</h3>
                  <span className="q-read">Đọc tiếp</span>
                </span>
              </a>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

function TraiNghiem() {
  const big = post("ruc-ro-sac-mau-lang-co-lang-lua-van-phuc");
  const two = ["pho-nui-cung-nhung-mua-hoa", "trong-nang-mien-cao-mua-vang-da-den"].map(post);
  const Item = ({ p, cls }) => (
    <a className={`q-tn-item ${cls}`} {...link(p.url)}>
      <Photo src={p.img} alt={p.title} data-parallax={cls === "big" || undefined} />
      <Tag name={p.group.name} />
      <h3>{p.title}</h3>
    </a>
  );
  return (
    <Reveal as="section" className="q-sec q-wrap" id={TN.id}>
      <SecHead
        eyebrow={TN.name}
        title="Làng nghề và những chuyến đi"
        right={<a className="q-partner" href="https://yoomilk.vn" {...ext}>Đối tác: yoomilk.vn</a>}
      />
      <div className="q-tn">
        <Item p={big} cls="big" />
        <div className="q-tn-col">
          {two.map((p) => <Item key={p.slug} p={p} cls="sm" />)}
        </div>
      </div>
    </Reveal>
  );
}

function About() {
  return (
    <Reveal as="section" className="q-wrap q-about-wrap">
      <div className="q-about">
        <span className="q-about-mark">
          <Ring text="THÁI SƠN FOODS • MÓN NGON QUÊ VIỆT • " size={210} className="q-about-ring" />
          <span className="q-about-logo"><img src={TS.logo} alt="Thái Sơn Foods" referrerPolicy="no-referrer" /></span>
        </span>
        <div>
          <p className="q-about-k">Về Thái Sơn Foods</p>
          <p className="q-about-q">Thái Sơn mong muốn chia sẻ những trải nghiệm và cùng bạn rong ruổi khắp các miền quê Việt Nam.</p>
          <p className="q-about-s">
            Hãy đến, bạn sẽ hiểu được những định hướng và sản phẩm của chúng tôi.{" "}
            <a href="https://thaisonfoods.vn/" {...ext}>Tìm hiểu về Thái Sơn</a>
          </p>
        </div>
      </div>
    </Reveal>
  );
}

function Contact() {
  const map = `https://www.google.com/maps?q=${encodeURIComponent(ADDR)}&output=embed`;
  return (
    <Reveal as="section" className="q-wrap q-contact" id="ket-noi">
      <div className="q-contact-tx">
        <p className="q-eyebrow">Kết nối</p>
        <h2>Ghé thăm Thái Sơn</h2>
        <dl>
          <div><dt>Văn phòng kinh doanh</dt><dd>{ADDR}</dd></div>
          <div><dt>Hotline</dt><dd>{HOTLINE}</dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${TS.contact.email}`}>{TS.contact.email}</a></dd></div>
        </dl>
        <div className="q-btns">
          <a className="q-btn" href={`tel:${TS.contact.hotline}`}>Gọi hotline</a>
          <a className="q-btn ghost" {...link(SHOP)}>Mua hàng trực tuyến</a>
        </div>
      </div>
      <div className="q-map">
        <iframe title="Bản đồ: 2C Phổ Quang" src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <LoiSong />
      <MonNgon />
      <TraiNghiem />
      <About />
      <Contact />
    </>
  );
}
