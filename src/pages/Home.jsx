import TS from "../content/site.js";
import Magnifier from "../components/Magnifier.jsx";
import { BlockTitle, Desc, Pic, Posts, S32, Slider, UPLOADS, W, allPosts, allUrl, ext, sectionPosts, useTitle } from "../components/ui.jsx";
import slide1 from "../assets/images/home/slide-1.webp";
import slide2 from "../assets/images/home/slide-2.webp";
import slide3 from "../assets/images/home/slide-3.webp";
import slide4 from "../assets/images/home/slide-4.webp";
import xanhLotusMilk from "../assets/images/home/xanh-lotus-milk.webp";
import taoDo from "../assets/images/home/tao-do.webp";
import suaHatSen from "../assets/images/home/sua-hat-sen.webp";
import adsNhaDam from "../assets/images/home/ads-nha-dam.webp";
import adsSuaBap from "../assets/images/home/ads-sua-bap.webp";

/* Hoa anh đào (1620×800) hẹp hơn khung 1100×440: canh pos để giữ logo và bông hoa */
const HERO = [
  { img: slide1, title: "Hoa hướng dương" },
  { img: slide2, title: "Con đường hoa giữa đồng lúa" },
  { img: slide3, title: "Hoa anh đào", pos: "50% 25%" },
  { img: slide4, title: "Mùa hoa cải vùng cao" },
];

const ADS = [
  adsNhaDam,
  adsSuaBap,
  UPLOADS + "2022/12/TC_ADS-500x500-SAM-LA-HAN-221201.webp",
];

const MAP = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.1010580703733!2d106.66619501526039!3d10.803571561645134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317529251285d477%3A0xad75035472220baa!2zQ8O0bmcgVHkgVG5oaCBUaOG7sWMgUGjhuqltIFRow6FpIFPGoW4!5e0!3m2!1svi!2s!4v1613812578679!5m2!1svi!2s";

/* Ô "Mua ngay": chữ dựng bằng HTML để đậm, rõ */
function ShopCard() {
  return (
    <a className="shop-card" href={TS.shop} {...ext}>
      <span className="sc-in">
        <b className="sc-title">MUA NGAY TẠI</b>
        <b className="sc-url">SHOP LÁ XANH</b>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 3h3l2.7 11.4a1.5 1.5 0 0 0 1.5 1.1h8.6a1.5 1.5 0 0 0 1.5-1.1L21.5 7H6" />
          <circle cx="9.5" cy="20" r="1.6" />
          <circle cx="17.5" cy="20" r="1.6" />
        </svg>
      </span>
    </a>
  );
}

export default function Home() {
  useTitle(null);
  const [ls, mn, tn] = TS.sections;
  return (
    <W className="home">
      <h1 className="sr-only">Thái Sơn Foods – Món ngon quê Việt</h1>
      <Slider slides={HERO} w={1100} h={440} className="boxed" />

      <div className="split h-latest">
        <Magnifier src={xanhLotusMilk} iw={648} ih={1080} w={324} h={550} label="Sữa hạt sen Mekong Xanh" className="side blk" />
        <div className="two">
          <BlockTitle>Bài viết mới nhất</BlockTitle>
          <Posts posts={allPosts().slice(0, 4)} cols={2} per={4} pager={false} className="blk" more={allUrl("moi-nhat")} />
        </div>
      </div>

      <BlockTitle solo href={ls.url}>Lối Sống</BlockTitle>
      <Desc>{TS.intro}</Desc>
      <S32 />
      <Posts posts={sectionPosts(ls)} cols={3} className="blk" more={allUrl(ls.id)} />

      <Pic src={taoDo} w={1100} h={440} className="blk h-td" label="Nước giải khát táo đỏ hạt chia Thái Sơn" />
      <div className="sq3 blk zoom3">
        {ADS.map((s) => <div key={s} className="z-cell"><div className="z-img" style={{ backgroundImage: `url("${s}")` }} /></div>)}
      </div>
      <S32 />

      <BlockTitle solo href={mn.url}>Món ngon quê Việt</BlockTitle>
      <Posts posts={sectionPosts(mn)} cols={3} className="blk" more={allUrl(mn.id)} />
      <Pic src={UPLOADS + "2021/01/banner-mon-ngon-que-viet-3.webp"} w={1100} h={440} pos="50% 100%" contain className="blk hide-m" />
      <S32 />

      <BlockTitle solo href={tn.url}>Trải nghiệm</BlockTitle>
      <a className="img-link" href="https://yoomilk.vn/" {...ext}><img src={suaHatSen} alt="Sữa hạt sen Thái Sơn" width="1100" height="440" loading="lazy" decoding="async" style={{ aspectRatio: "1100 / 440" }} /></a>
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
