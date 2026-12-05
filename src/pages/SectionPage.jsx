import { BlockTitle, Desc, Pic, Posts, S32, Slider, UPLOADS, W, ext, groupPosts, section, useTitle } from "../components/ui.jsx";
import MilkScene from "../components/MilkScene.jsx";
import Magnifier from "../components/Magnifier.jsx";
import slideCoHoa from "../assets/images/loi-song/slide-co-hoa.webp";
import slideHatSen from "../assets/images/loi-song/slide-hat-sen.webp";
import bannerSuaHatSen from "../assets/images/loi-song/banner-sua-hat-sen.webp";
import bannerThaiSonGroup from "../assets/images/loi-song/banner-thai-son-group.webp";
import doiTacMinistop from "../assets/images/mon-ngon/doi-tac-ministop.webp";
import doiTacEmart from "../assets/images/mon-ngon/doi-tac-emart.webp";
import doiTacFamilyMart from "../assets/images/mon-ngon/doi-tac-familymart.webp";
import docSuaBapNep from "../assets/images/loi-song/doc-sua-bap-nep.webp";
import docSuaGaoLut from "../assets/images/loi-song/doc-sua-gao-lut.webp";
import docSuaHatSen from "../assets/images/loi-song/doc-sua-hat-sen.webp";
import bannerSuaGaoLut from "../assets/images/mon-ngon/banner-sua-gao-lut.webp";
import logoGroup from "../assets/images/brand/logo-thai-son-group.webp";

/* Ảnh tràn hết chiều ngang (1425×668 ở khung 1440) */
const Bleed = ({ src, href }) => <Pic src={UPLOADS + src} w={1600} h={750} href={href} className={`bleed${src.startsWith("revslider/") || src.includes("MNQV_BANNE") ? " responsive-bleed" : ""}`} />;
/* Ảnh dài cạnh danh sách bài (cột 324px) */
const Side = ({ src, h = 550, pos, href, contain }) => <Pic src={UPLOADS + src} w={324} h={h} pos={pos} href={href} contain={contain} style={{ height: h }} className="side blk" />;
/* Logo vuông cạnh danh sách bài */
const Logo = ({ src, alt }) => <div className="side blk"><img className="sq-img" src={src} alt={alt} loading="lazy" decoding="async" /></div>;

const G = (sid, i) => section(sid).groups[i];

/* Một danh mục con: tiêu đề + lời dẫn + (ảnh | lưới 2 cột); more: thêm nút "Xem tất cả" tới trang danh mục con */
function Group({ sid, i, side, sideLeft, pager = true, desc = "before", title = true, more }) {
  const g = G(sid, i);
  const posts = <div className="two"><Posts posts={groupPosts(g)} cols={2} per={4} pager={pager} className="blk" more={more ? g.url : undefined} /></div>;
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

/* ================= Trang chuyên mục ================= */
/* 3 ảnh dọc dưới ảnh nha đam */
const LOI_SONG_TALL = [
  { img: docSuaBapNep, label: "Sữa bắp nếp Thái Sơn" },
  { img: docSuaGaoLut, label: "Sữa gạo lứt Mekong Xanh" },
  { img: docSuaHatSen, label: "Sữa hạt sen Mekong Xanh – Hương đồng gió nội" },
];

/* Hàng 3 ảnh nơi bán (trang Món ngon quê Việt và Trải nghiệm) */
const DOI_TAC = [
  { img: doiTacMinistop, label: "Thái Sơn tại Ministop" },
  { img: doiTacEmart, label: "Thái Sơn tại Emart" },
  { img: doiTacFamilyMart, label: "Thái Sơn tại FamilyMart" },
];

const LOI_SONG_SLIDES = [
  { img: slideCoHoa, url: "#/bai/cung-co-hoa-thay-mau-ao-moi", title: "Cùng cỏ hoa thay màu áo mới" },
  { img: slideHatSen, url: "#/bai/huong-sen-dat-viet", title: "Hương sen đất Việt" },
];

function LoiSong() {
  const id = "loi-song";
  return (
    <>
      <W>
        <S32 />
        <Slider slides={LOI_SONG_SLIDES} w={1620} h={800} className="boxed" />
        <S32 />
        <Group sid={id} i={0} pager={false} side={<MilkScene name="gaoLut" className="side blk" />} />
        <S32 />
      </W>
      <W><Bleed src="revslider/mon-ngon-que-viet-slider2/Nha-dam-mu-trom-thai-son-01.webp" /></W>
      <div className="tall3">
        {LOI_SONG_TALL.map((t) => <Pic key={t.img} src={t.img} w={329} h={460} pos={t.pos} label={t.label} />)}
      </div>
      <W>
        <Group sid={id} i={1} side={<MilkScene name="hatSen" className="side blk" />} />
        <S32 />
      </W>
      <W><Pic src={bannerSuaHatSen} w={2000} h={800} className="bleed" label="Sữa hạt sen Mekong Xanh" /></W>
      <W>
        <S32 />
        <Slider slides={[{ img: UPLOADS + "2021/02/net-dan-da.webp", title: "Nét dân dã" }]} w={1000} h={346} className="boxed capped" />
        <S32 />
        <Group sid={id} i={2} sideLeft pager={false} desc="none" side={<Logo src={UPLOADS + "2018/12/thai-son-1.webp"} alt="Thái Sơn" />} />
        <hr className="line" />
        <S32 />
        <a className="img-link" href="https://trasuaciao.vn/" {...ext}><img src={UPLOADS + "2026/06/ciao-2286x1000-1.webp"} loading="lazy" decoding="async" alt="Trà sữa Ciao" width="1068" height="467" style={{ aspectRatio: "1068 / 467" }} /></a>
        <S32 />
      </W>
      <W><Pic src={bannerThaiSonGroup} w={2000} h={800} className="bleed" label="Thái Sơn Group – Uống một bữa ăn ngon lành" /></W>
      <S32 />
    </>
  );
}

function MonNgon() {
  const id = "mon-ngon-que-viet";
  return (
    <>
      <W>
        <div className="mn-hero"><img src={bannerSuaGaoLut} alt="Sữa gạo lứt Mekong Xanh" width="1920" height="768" /></div>
        <S32 />
        <Group sid={id} i={0} side={<MilkScene name="hatSen" className="side blk" />} />
        <S32 />
        <Group sid={id} i={1} sideLeft side={<Logo src={logoGroup} alt="Thái Sơn Group" />} />
        <S32 />
      </W>
      <W><Bleed src="2022/12/MNQV_BANNE-1600x700-SAM-LA-HAN-221202.webp" /></W>
      <W>
        <S32 />
        <div className="grid sq-row zoom-row">
          {DOI_TAC.map((d) => <Pic key={d.img} src={d.img} w={324} h={324} label={d.label} />)}
        </div>
        <S32 />
        <Group sid={id} i={2} sideLeft desc="after" more side={<MilkScene name="gaoLut" className="side blk" />} />
      </W>
      <W><Bleed src="revslider/mon-ngon-que-viet-slider2/Nha-dam-mu-trom-thai-son-01.webp" /></W>
      <W>
        <Slider slides={[{ img: UPLOADS + "revslider/loisongslider2/anh-loi-song.webp", title: "Lối sống" }]} w={1000} h={418} className="boxed capped" />
      </W>
    </>
  );
}

function TraiNghiem() {
  const id = "trai-nghiem";
  const s = section(id);
  const logo = <Logo src={logoGroup} alt="Thái Sơn Group" />;
  return (
    <>
      <W>
        <S32 />
        <div className="video blk">
          <iframe src="https://www.youtube.com/embed/Pv2ftquzcp0?playlist=Pv2ftquzcp0&loop=1&rel=0" title="Thái Sơn Foods" referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        </div>
        <S32 />
        <Group sid={id} i={0} sideLeft side={<Side src="2026/03/td-625x958-1.webp" h={500} />} />
        <p className="lead">{s.lead}</p>
        <S32 />
        <div className="sq3 tn zoom-row">
          {DOI_TAC.map((d) => <Pic key={d.img} src={d.img} w={343} h={343} label={d.label} />)}
        </div>
        <Group sid={id} i={1} desc="none" side={logo} />
        <S32 />
      </W>
      <W><Bleed src="2026/02/Banner-trai-nghiem.webp" /></W>
      <W>
        <S32 />
        <Desc>{G(id, 1).desc}</Desc>
        <S32 />
        <BlockTitle solo href={G(id, 2).url}>{G(id, 2).name}</BlockTitle>
        <Slider slides={[{ img: UPLOADS + "2021/02/TRAI-NGHIEM-LANG-NGHE-4-1.webp", title: "Làng nghề" }]} w={1000} h={346} className="boxed capped" />
        <S32 />
        <Group sid={id} i={2} title={false} desc="none" sideLeft side={<MilkScene name="gaoLut" className="side blk" />} />
        <Group sid={id} i={3} desc="none" side={<Magnifier src={UPLOADS + "2026/03/nd-625x958-1.webp"} iw={625} ih={958} w={324} h={500} label="Nước giải khát Nha đam mủ trôm Thái Sơn" className="side blk" style={{ height: 500 }} />} />
      </W>
    </>
  );
}

const SECTIONS = { "loi-song": LoiSong, "mon-ngon-que-viet": MonNgon, "trai-nghiem": TraiNghiem };

export default function SectionPage({ id }) {
  const s = section(id);
  useTitle(s?.name);
  const P = SECTIONS[id];
  return P ? <div className="sec">{<P />}</div> : null;
}
