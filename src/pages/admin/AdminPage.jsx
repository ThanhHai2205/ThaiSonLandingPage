import { useEffect, useState } from "react";
import { withBase } from "../../lib/base.js";
import { supabase } from "../../lib/supabase.js";
import Categories from "./Categories.jsx";
import Posts from "./Posts.jsx";
import PostEditor from "./PostEditor.jsx";
import "../../styles/admin.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setErr("Email hoặc mật khẩu không đúng.");
    setBusy(false);
  };
  return (
    <form className="adm-login" onSubmit={submit}>
      <h1>Quản trị Thái Sơn</h1>
      <label>Email<input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus /></label>
      <label>Mật khẩu<input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
      {err && <p className="adm-err" role="alert">{err}</p>}
      <button className="adm-btn pri" disabled={busy}>{busy ? "Đang đăng nhập…" : "Đăng nhập"}</button>
    </form>
  );
}

export default function AdminPage({ route }) {
  const [session, setSession] = useState(undefined); // undefined = đang kiểm tra

  useEffect(() => {
    document.title = "Quản trị | Thái Sơn Foods";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex,nofollow";
    document.head.append(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!supabase) {
    return <div className="adm"><div className="adm-login"><h1>Quản trị</h1><p>Chưa cấu hình Supabase. Điền VITE_SUPABASE_URL và VITE_SUPABASE_PUBLISHABLE_KEY trong .env.local.</p></div></div>;
  }
  if (session === undefined) return <div className="loading" />;
  if (!session) return <div className="adm"><Login /></div>;

  const tab = route.sub === "danh-muc" ? "danh-muc" : "bai-viet";
  return (
    <div className="adm">
      <header className="adm-top">
        <strong>Quản trị Thái Sơn</strong>
        <nav>
          <a href={withBase("/admin/bai-viet")} className={tab === "bai-viet" ? "on" : undefined}>Bài viết</a>
          <a href={withBase("/admin/danh-muc")} className={tab === "danh-muc" ? "on" : undefined}>Danh mục</a>
          <a href={withBase("/")}>Xem trang web</a>
        </nav>
        <span className="adm-user">{session.user.email}</span>
        <button type="button" className="adm-btn" onClick={() => supabase.auth.signOut()}>Đăng xuất</button>
      </header>
      <main className="adm-main">
        {tab === "danh-muc" ? <Categories /> : route.id ? <PostEditor key={route.id} id={route.id} /> : <Posts />}
      </main>
    </div>
  );
}
