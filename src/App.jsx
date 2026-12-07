import { Suspense, lazy, useEffect, useLayoutEffect } from "react";
import { Footer, Header, Up } from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import ShopBadge from "./components/ShopBadge.jsx";
import SectionPage from "./pages/SectionPage.jsx";
import GroupPage from "./pages/GroupPage.jsx";
import { findPost } from "./content/site.js";
import { useRoute } from "./lib/router.js";
import { loadChunk } from "./lib/chunk.js";
import { useContentVersion } from "./lib/live.js";
import { useReveal } from "./lib/reveal.js";

/* Trang bài viết tải riêng khi cần (kèm nội dung bài) */
const LazyArticle = lazy(loadChunk(() => import("./pages/ArticlePage.jsx")));
/* Trang quản trị tải riêng (kèm thư viện Supabase), khách không phải tải */
const Admin = lazy(loadChunk(() => import("./pages/admin/AdminPage.jsx")));

/* Máy build không có window, useLayoutEffect chỉ gây cảnh báo ở đó */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Article: lúc dựng HTML (entry-server) truyền trang bài vào thẳng, vì renderToString không chờ được trang tải sau */
export default function App({ Article = LazyArticle }) {
  const route = useRoute();
  useContentVersion(); // nội dung từ Supabase vừa cập nhật thì vẽ lại
  useReveal();

  useIsoLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route.name, route.slug, route.section, route.group]);

  /* Trang quản trị không đưa vào công cụ tìm kiếm (robots.txt cũng đã chặn) */
  useEffect(() => {
    if (route.name !== "admin") return;
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex";
    document.head.append(m);
    return () => m.remove();
  }, [route.name]);

  if (route.name === "admin") {
    return <Suspense fallback={<div className="loading" />}><Admin route={route} /></Suspense>;
  }

  const current =
    route.name === "article" ? findPost(route.slug)?.section.id :
    route.name === "category" ? route.section : null;

  /* 4 trang chính: Trang chủ, Lối sống, Món ngon quê Việt, Trải nghiệm */
  const mainPage = route.name === "home" || (route.name === "category" && !route.group);

  let page;
  if (route.name === "article") page = <Article slug={route.slug} />;
  else if (route.name === "page") page = <Article slug={route.slug} page />;
  else if (route.name === "category") page = route.group ? <GroupPage sid={route.section} slug={route.group} /> : <SectionPage id={route.section} />;
  else page = <Home />;

  return (
    <>
      <Header current={current} />
      <main>
        {/* Mỗi lần đổi trang, nội dung mới hiện mờ dần */}
        <div className="pg" key={`${route.name}/${route.section || ""}/${route.group || ""}/${route.slug || ""}`}>
          <Suspense fallback={<div className="loading" />}>{page}</Suspense>
        </div>
      </main>
      <Footer />
      {mainPage && <ShopBadge />}
      <Up />
    </>
  );
}
