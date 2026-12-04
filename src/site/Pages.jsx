import { useEffect } from "react";
import TS, { findPost } from "../data.js";
import { BlockTitle, Pic, Post, Posts, Slider, UP, allPosts, ext, groupPosts, section, sectionPosts } from "./parts.jsx";
import MilkScene from "./MilkScene.jsx";
import xanhLotusMilk from "../assets/images/xanh-lotus-milk.png";
/* Ảnh slider trang chủ: bản nhẹ của anh01, anh02, anh3, anh4 trong src/assets/HomePage */
import slide1 from "../assets/HomePage/web/slide-1.jpg";
import slide2 from "../assets/HomePage/web/slide-2.jpg";
import slide3 from "../assets/HomePage/web/slide-3.jpg";
import slide4 from "../assets/HomePage/web/slide-4.jpg";
import taoDo from "../assets/HomePage/web/taodo.jpg";
import suaHatSen from "../assets/HomePage/web/suahoasen.jpg";


const W = ({ children, className = "" }) => <div className={`w ${className}`.trim()}>{children}</div>;
const S32 = () => <div className="s32" />;
const Desc = ({ children, className = "" }) => <p className={`desc ${className}`.trim()}>{children}</p>;
/* Ảnh tràn hết chiều ngang (1425×668 ở khung 1440) */
const Bleed = ({ src, href }) => <Pic src={UP + src} w={1600} h={750} href={href} className={`bleed${src.startsWith("revslider/") || src.includes("MNQV_BANNE") ? " responsive-bleed" : ""}`} />;
/* Ảnh dài cạnh danh sách bài (cột 324px) */
const Side = ({ src, h = 550, pos, href, contain }) => <Pic src={UP + src} w={324} h={h} pos={pos} href={href} contain={contain} style={{ height: h }} className="side blk" />;

const G = (sid, i) => section(sid).groups[i];

/* Một danh mục con: tiêu đề + lời dẫn + (ảnh | lưới 2 cột) */
function Group({ sid, i, side, sideLeft, pager = true, desc = "before", title = true }) {
  const g = G(sid, i);
  const posts = <div className="two"><Posts posts={groupPosts(g)} cols={2} per={4} pager={pager} className="blk" /></div>;
  return (
    <>
      {title && <BlockTitle solo href={g.url}>{g.name}</BlockTitle>}
      {desc === "before" && g.desc && <><Desc>{g.desc}</Desc><S32 /></>}
      <div className={`split${desc === "after" ? " desc-after" : ""}`}>
        {sideLeft ? <>{side}{posts}</> : <>{posts}{side}</>}
      </div>
      {desc === "after" && g.desc && <><Desc>{g.desc}</Desc><S32 /></>}
    </>
  );
}

/* ================= Trang chủ ================= */
/* Hoa anh đào (1620×800) hẹp hơn khung 1100×440: canh pos để giữ logo và bông hoa */
const HERO = [
  { img: slide1, title: "Hoa hướng dương" },
  { img: slide2, title: "Con đường hoa giữa đồng lúa" },
  { img: slide3, title: "Hoa anh đào", pos: "50% 25%" },
  { img: slide4, title: "Mùa hoa cải vùng cao" },
];

const MAP = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.1010580703733!2d106.66619501526039!3d10.803571561645134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317529251285d477%3A0xad75035472220baa!2zQ8O0bmcgVHkgVG5oaCBUaOG7sWMgUGjhuqltIFRow6FpIFPGoW4!5e0!3m2!1svi!2s!4v1613812578679!5m2!1svi!2s";

/* Ô "Mua ngay": chữ dựng bằng HTML để đậm, rõ (thay ảnh cart-3.png chữ mảnh, mờ) */
function ShopCard() {
  return (
    <a className="shop-card" href={TS.shop} {...ext}>
      <span className="sc-in">
        <b className="sc-title">MUA NGAY TẠI</b>
        <b className="sc-url">SHOP.THAISONFOODS.VN</b>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 3h3l2.7 11.4a1.5 1.5 0 0 0 1.5 1.1h8.6a1.5 1.5 0 0 0 1.5-1.1L21.5 7H6" />
          <circle cx="9.5" cy="20" r="1.6" />
          <circle cx="17.5" cy="20" r="1.6" />
        </svg>
      </span>
    </a>
  );
}

/* Đường dẫn trang "Xem tất cả": theo mục, hoặc "moi-nhat" = mọi bài */
const ALL = "tat-ca";
const allUrl = (sid) => `#/chuyen-muc/${sid}/${ALL}`;

export function Home() {
  useEffect(() => { document.title = "Thái Sơn Foods | Món ngon quê Việt"; }, []);
  const [ls, mn, tn] = TS.sections;
  return (
    <W className="home">
      <Slider slides={HERO} w={1100} h={440} className="boxed" />

      <div className="split h-latest">
        <Pic src={xanhLotusMilk} w={324} h={550} pos="50% 0" className="side blk" />
        <div className="two">
          <BlockTitle>Bài viết mới nhất</BlockTitle>
          <Posts posts={allPosts().slice(0, 4)} cols={2} per={4} pager={false} className="blk" more={allUrl("moi-nhat")} />
        </div>
      </div>

      <BlockTitle solo href={ls.url}>Lối Sống</BlockTitle>
      <Desc>{TS.intro}</Desc>
      <S32 />
      <Posts posts={sectionPosts(ls)} cols={3} className="blk" more={allUrl(ls.id)} />

      <Pic src={taoDo} w={1920} h={880} className="blk h-td" label="Nước giải khát táo đỏ hạt chia Thái Sơn" />
      <div className="sq3 blk">
        {["2021/01/Nha-Dam-Mu-Trom-Thai-Son-Mon-Ngon-Que-Viet-2020-1.jpg", "2021/01/Nha-Dam-Mu-Trom-Thai-Son-Mon-Ngon-Que-Viet-2020-2.jpg", "2022/12/TC_ADS-500x500-SAM-LA-HAN-221201.png"]
          .map((s) => <Pic key={s} src={UP + s} w={329} h={330} />)}
      </div>
      <S32 />

      <BlockTitle solo href={mn.url}>Món ngon quê Việt</BlockTitle>
      <Posts posts={sectionPosts(mn)} cols={3} className="blk" more={allUrl(mn.id)} />
      <Pic src={UP + "2021/01/banner-mon-ngon-que-viet-3.jpg"} w={1068} h={350} pos="50% 0" className="blk hide-m" />
      <S32 />

      <BlockTitle solo href={tn.url}>Trải nghiệm</BlockTitle>
      <a className="img-link" href="https://yoomilk.vn/" {...ext}><img src={suaHatSen} alt="Sữa hạt sen Thái Sơn" width="1100" height="440" style={{ aspectRatio: "1100 / 440" }} /></a>
      <S32 /><S32 />
      <Posts posts={sectionPosts(tn)} cols={3} className="blk" more={allUrl(tn.id)} />

      <div className="connect">
        <div>
          <BlockTitle solo>Kết nối</BlockTitle>
          <div className="map blk hide-m"><iframe src={MAP} title="Bản đồ Thực Phẩm Thái Sơn" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
        </div>
        <div className="c-side">
          <ShopCard />
        </div>
      </div>
    </W>
  );
}

/* ================= Trang chuyên mục ================= */
function LoiSong() {
  const id = "loi-song";
  return (
    <>
      <W>
        <S32 />
        <Slider slides={TS.products[id].slides.map((s) => ({ ...s, title: s.alt }))} w={1620} h={800} className="boxed" />
        <S32 />
        <Group sid={id} i={0} pager={false} side={<MilkScene name="gaoLut" className="side blk" />} />
        <S32 />
      </W>
      <W><Bleed src="revslider/mon-ngon-que-viet-slider2/Nha-dam-mu-trom-thai-son-01.jpg" /></W>
      <div className="tall3">
        {["2026/03/sb-625x958-1.png", "2026/03/sgl-625x958-1.png", "2026/03/shs-625x958-1.png"].map((s) => <Pic key={s} src={UP + s} w={329} h={460} />)}
      </div>
      <W>
        <Group sid={id} i={1} side={<MilkScene name="hatSen" className="side blk" />} />
        <S32 />
      </W>
      <W><Bleed src="2026/03/shs-1.png" /></W>
      <W>
        <S32 />
        <Slider slides={[{ img: UP + "2021/02/net-dan-da.png", title: "Nét dân dã" }]} w={1000} h={346} className="boxed capped" />
        <S32 />
        <Group sid={id} i={2} sideLeft pager={false} desc="none" side={<div className="side blk"><img className="sq-img" src={UP + "2018/12/thai-son-1.png"} alt="Thái Sơn" /></div>} />
        <hr className="line" />
        <S32 />
        <a className="img-link" href="https://trasuaciao.vn/" {...ext}><img src={UP + "2026/06/ciao-2286x1000-1.png"} alt="Trà sữa Ciao" width="1068" height="467" style={{ aspectRatio: "1068 / 467" }} /></a>
        <S32 />
      </W>
      <W><Bleed src="2026/07/1920x909-TRANG-CHU-TSG-1.png" /></W>
      <S32 />
    </>
  );
}

function MonNgon() {
  const id = "mon-ngon-que-viet";
  return (
    <>
      <div className="mn-hero"><img src={UP + "2026/12/sgl-1100x440-1.jpg"} alt="Sữa gạo lứt Mekong Xanh" /></div>
      <W>
        <S32 />
        <Group sid={id} i={0} side={<Side src="2026/02/hinh-website-doc-shs-2026.jpg" />} />
        <S32 />
        <Group sid={id} i={1} sideLeft side={<div className="side blk"><img className="sq-img" src={UP + "2023/10/Logo-Thai-Son-Group-NEW.png"} alt="Thái Sơn Group" /></div>} />
        <S32 />
      </W>
      <Bleed src="2022/12/MNQV_BANNE-1600x700-SAM-LA-HAN-221202.png" />
      <W>
        <S32 />
        <div className="grid sq-row">
          {["2020/10/Sua-Bap-Nep-Thai-Son-Ministop.jpg", "2021/02/Sieu-thi-2021-thang-1-04.png", "2021/02/Sieu-thi-2021-thang-1-06.jpg"].map((s) => <Pic key={s} src={UP + s} w={324} h={324} />)}
        </div>
        <S32 />
        <Group sid={id} i={2} sideLeft desc="after" side={<Side src="2026/02/hinh-website-doc-sgl-2026.jpg" />} />
      </W>
      <Bleed src="revslider/mon-ngon-que-viet-slider2/Nha-dam-mu-trom-thai-son-01.jpg" />
      <W>
        <Slider slides={[{ img: UP + "revslider/loisongslider2/anh-loi-song.jpg", title: "Lối sống" }]} w={1000} h={418} className="boxed capped" />
      </W>
    </>
  );
}

function TraiNghiem() {
  const id = "trai-nghiem";
  const s = section(id);
  const logo = <div className="side blk"><img className="sq-img" src={UP + "2023/10/Logo-Thai-Son-Group-NEW.png"} alt="Thái Sơn Group" /></div>;
  return (
    <>
      <W>
        <S32 />
        <div className="video blk">
          <iframe src="https://www.youtube.com/embed/Pv2ftquzcp0?playlist=Pv2ftquzcp0&loop=1&rel=0" title="Thái Sơn Foods" referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        </div>
        <S32 />
        <Group sid={id} i={0} sideLeft side={<Side src="2026/03/td-625x958-1.png" h={500} />} />
        <p className="lead">{s.lead}</p>
        <S32 />
        <div className="sq3 tn">
          {["2021/02/Sieu-thi-2021-thang-1-04.png", "2021/02/Sieu-thi-2021-thang-1-05.png", "2021/02/Sieu-thi-2021-thang-1-06.jpg"].map((x) => <Pic key={x} src={UP + x} w={343} h={343} />)}
        </div>
        <Group sid={id} i={1} desc="none" side={logo} />
        <S32 />
      </W>
      <Bleed src="2026/02/Banner-trai-nghiem.jpg" />
      <W>
        <S32 />
        <Desc>{G(id, 1).desc}</Desc>
        <S32 />
        <BlockTitle solo href={G(id, 2).url}>{G(id, 2).name}</BlockTitle>
        <Slider slides={[{ img: UP + "2021/02/TRAI-NGHIEM-LANG-NGHE-4-1.png", title: "Làng nghề" }]} w={1000} h={346} className="boxed capped" />
        <S32 />
        <Group sid={id} i={2} title={false} desc="none" sideLeft side={<Side src="2026/02/hinh-website-doc-sgl-2026-1.jpg" />} />
        <Group sid={id} i={3} desc="none" side={<Side src="2026/03/nd-625x958-1.png" h={500} />} />
      </W>
    </>
  );
}

const SECTIONS = { "loi-song": LoiSong, "mon-ngon-que-viet": MonNgon, "trai-nghiem": TraiNghiem };

export function SectionPage({ id }) {
  const s = section(id);
  useEffect(() => { if (s) document.title = `${s.name} | Thái Sơn Foods`; }, [s]);
  const P = SECTIONS[id];
  return P ? <div className="sec">{<P />}</div> : null;
}

/* ============ Trang danh mục con / tất cả bài viết ============ */
export function GroupPage({ sid, slug }) {
  const s = section(sid);
  const g = s?.groups.find((x) => x.slug === slug);
  const all = slug === ALL && (s || sid === "moi-nhat");
  const heading = all ? (s ? s.name : "Bài viết mới nhất") : null;
  const name = heading || g?.name;
  useEffect(() => { if (name) document.title = `${name} | Thái Sơn Foods`; }, [name]);
  if (!g && !all) return null;
  const posts = g ? groupPosts(g) : s ? sectionPosts(s) : allPosts();
  return (
    <W className="cat">
      <div>
        {all && <BlockTitle>{heading} ({posts.length} bài)</BlockTitle>}
        <div className="grid">
          {posts.map((p) => <Post key={p.slug} p={p} badge={g ? g.name : findPost(p.slug).group.name} />)}
        </div>
      </div>
      <aside>
        <Pic src={UP + "2018/12/Sua-bap-nep-thai-son-1-1.jpg"} w={324} h={324} />
        <div className="author">
          <img src="https://secure.gravatar.com/avatar/?s=196&d=mm" alt="" width="196" height="196" />
          <b>Administrator</b>
        </div>
      </aside>
    </W>
  );
}
