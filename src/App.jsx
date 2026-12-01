import { Suspense, lazy, useEffect, useLayoutEffect, useRef } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import LoiSong from "./components/LoiSong.jsx";
import MonNgon from "./components/MonNgon.jsx";
import TraiNghiem from "./components/TraiNghiem.jsx";
import Footer from "./components/Footer.jsx";
import ToTop from "./components/ToTop.jsx";
import { findPost } from "./data.js";
import { flushPending } from "./nav.js";
import { useRoute } from "./router.js";

const Article = lazy(() => import("./pages/Article.jsx"));
const Category = lazy(() => import("./pages/Category.jsx"));

const HOME_TITLE = "Thái Sơn Foods | Món ngon quê Việt";

export default function App() {
  const route = useRoute();
  const prev = useRef(null);
  const homeY = useRef(0);

  /* Ghi nhớ vị trí cuộn trên trang chủ để quay lại đúng chỗ */
  useEffect(() => {
    if (route.name !== "home") return;
    const on = () => { homeY.current = window.scrollY; };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [route.name]);

  useLayoutEffect(() => {
    const from = prev.current;
    prev.current = route;
    if (route.name !== "home") {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    document.title = HOME_TITLE;
    if (!from) return; // lần tải đầu: trình duyệt tự xử lý neo
    requestAnimationFrame(() => {
      if (flushPending()) return;
      if (route.anchor === "top") return window.scrollTo({ top: 0 });
      if (from.name !== "home") return window.scrollTo({ top: homeY.current, behavior: "instant" });
      if (route.anchor) document.getElementById(route.anchor)?.scrollIntoView();
    });
  }, [route]);

  const sectionId =
    route.name === "article" ? findPost(route.slug)?.section.id :
    route.name === "category" ? route.section : null;

  let page;
  if (route.name === "article") page = <Article slug={route.slug} />;
  else if (route.name === "page") page = <Article slug={route.slug} page />;
  else if (route.name === "category") page = <Category sectionId={route.section} groupSlug={route.group} />;

  return (
    <>
      <Header routeSection={sectionId} />
      <main>
        {page ? (
          <Suspense fallback={<div className="art-loading"><span /></div>}>{page}</Suspense>
        ) : (
          <>
            <Hero />
            <LoiSong />
            <MonNgon />
            <TraiNghiem />
          </>
        )}
      </main>
      <Footer />
      <ToTop />
    </>
  );
}
