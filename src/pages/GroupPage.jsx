import { findPost } from "../content/site.js";
import { ALL, BlockTitle, Pic, Post, UPLOADS, W, allPosts, groupPosts, section, sectionPosts, useTitle } from "../components/ui.jsx";

/* Trang danh mục con, hoặc "Xem tất cả" bài của một chuyên mục / mọi bài ("moi-nhat") */
export default function GroupPage({ sid, slug }) {
  const s = section(sid);
  const g = s?.groups.find((x) => x.slug === slug);
  const all = slug === ALL && (s || sid === "moi-nhat");
  const heading = all ? (s ? s.name : "Bài viết mới nhất") : null;
  useTitle(heading || g?.name);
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
