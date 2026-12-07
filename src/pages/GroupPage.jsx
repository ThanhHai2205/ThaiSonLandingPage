import { useState } from "react";
import { findPost } from "../content/site.js";
import { ALL, BlockTitle, Chev, PHONE, Post, W, allPosts, groupPosts, section, sectionPosts, useMedia, useTitle } from "../components/ui.jsx";
import CatSide, { CatTree } from "../components/CatSide.jsx";

/* Điện thoại: hiện từng đợt để trang không quá dài */
const STEP = 6;

/* Trang danh mục con, hoặc "Xem tất cả" bài của một chuyên mục / mọi bài ("moi-nhat") */
export default function GroupPage({ sid, slug }) {
  const s = section(sid);
  const g = s?.groups.find((x) => x.slug === slug);
  const all = slug === ALL && (s || sid === "moi-nhat");
  const heading = g ? g.name : all ? (s ? s.name : "Bài viết mới nhất") : null;
  useTitle(all ? (s ? `${s.name} – Tất cả bài viết` : "Tất cả bài viết mới nhất") : heading);
  if (!g && !all) return null;
  const posts = g ? groupPosts(g) : s ? sectionPosts(s) : allPosts();
  return <List key={`${sid}/${slug}`} sid={sid} slug={slug} posts={posts} heading={heading} badge={g?.name} />;
}

function List({ sid, slug, posts, heading, badge }) {
  const phone = useMedia(PHONE);
  const [limit, setLimit] = useState(STEP);
  const shown = phone ? posts.slice(0, limit) : posts;
  const left = posts.length - shown.length;
  return (
    <W className="cat">
      {phone && <CatTree sid={sid} slug={slug} collapsible />}
      <div>
        <BlockTitle h1>{heading} ({posts.length} bài)</BlockTitle>
        <div className="grid">
          {shown.map((p) => <Post key={p.slug} p={p} badge={badge || findPost(p.slug).group.name} />)}
        </div>
        {left > 0 && (
          <div className="cat-more">
            <span>Đang xem {shown.length}/{posts.length} bài</span>
            <button type="button" className="more" onClick={() => setLimit((n) => n + STEP)}>Xem thêm bài viết <Chev /></button>
          </div>
        )}
      </div>
      <CatSide sid={sid} slug={slug} tree={!phone} />
    </W>
  );
}
