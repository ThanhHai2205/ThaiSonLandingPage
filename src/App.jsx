import { Suspense, lazy, useLayoutEffect } from "react";
/* Giao diện giống thaisonfoods.vn */
import { Footer, Header, Up } from "./site/Layout.jsx";
import { GroupPage, Home, SectionPage } from "./site/Pages.jsx";
import { findPost } from "./data.js";
import { useRoute } from "./router.js";
import { loadChunk } from "./chunk.js";

const Article = lazy(loadChunk(() => import("./site/ArticlePage.jsx")));

export default function App() {
  const route = useRoute();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route.name, route.slug, route.section, route.group]);

  const current =
    route.name === "article" ? findPost(route.slug)?.section.id :
    route.name === "category" ? route.section : null;

  let page;
  if (route.name === "article") page = <Article slug={route.slug} />;
  else if (route.name === "page") page = <Article slug={route.slug} page />;
  else if (route.name === "category") page = route.group ? <GroupPage sid={route.section} slug={route.group} /> : <SectionPage id={route.section} />;
  else page = <Home />;

  return (
    <>
      <Header current={current} />
      <main>
        <Suspense fallback={<div className="loading" />}>{page}</Suspense>
      </main>
      <Footer />
      <Up />
    </>
  );
}
