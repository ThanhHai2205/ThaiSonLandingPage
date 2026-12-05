import { useState } from "react";
import { findPost } from "../content/site.js";
import { ALL, BlockTitle, Chev, PHONE, Pic, Post, UPLOADS, W, allPosts, groupPosts, section, sectionPosts, useMedia, useTitle } from "../components/ui.jsx";

/* Điện thoại: hiện từng đợt để trang không quá dài */
const STEP = 6;

/* Trang danh mục con, hoặc "Xem tất cả" bài của một chuyên mục / mọi bài ("moi-nhat") */
export default function GroupPage({ sid, slug }) {
  const s = section(sid);
  const g = s?.groups.find((x) => x.slug === slug);
  const all = slug === ALL && (s || sid === "moi-nhat");
  const heading = all ? (s ? s.name : "Bài viết mới nhất") : null;
  useTitle(heading || g?.name);
  if (!g && !all) return null;
  const posts = g ? groupPosts(g) : s ? sectionPosts(s) : allPosts();
  return <List key={`${sid}/${slug}`} posts={posts} heading={all ? heading : null} badge={g?.name} />;
}

function List({ posts, heading, badge }) {
  const phone = useMedia(PHONE);
  const [limit, setLimit] = useState(STEP);
  const shown = phone ? posts.slice(0, limit) : posts;
  const left = posts.length - shown.length;
  return (
    <W className="cat">
      <div>
        {heading && <BlockTitle>{heading} ({posts.length} bài)</BlockTitle>}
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
      <aside>
        <Pic src={UPLOADS + "2018/12/Sua-bap-nep-thai-son-1-1.webp"} w={324} h={324} />
        <div className="author">
          <svg viewBox="0 0 196 196" width="196" height="196" aria-hidden="true">
            <rect width="196" height="196" fill="#e3e3e3" />
            <circle cx="98" cy="78" r="38" fill="#fff" />
            <path d="M28 196c6-44 36-66 70-66s64 22 70 66z" fill="#fff" />
          </svg>
          <b>Administrator</b>
        </div>
      </aside>
    </W>
  );
}
