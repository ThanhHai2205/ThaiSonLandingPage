/* Dữ liệu đã nhúng sẵn trong HTML dựng lúc build (window.__PRELOAD__ ở trình duyệt, entry-server gán khi dựng).
   Nhờ đó lần vẽ đầu ở trình duyệt cho ra đúng HTML đã có (hydrate), khỏi chờ tải bài hay hỏi database.
     data: { cats, posts } từ Supabase (null khi dùng nội dung tĩnh trong dự án)
     articles: { [slug]: nội dung bài } của đúng trang đó */
let store = { data: null, articles: {} };

export const setPreload = (p) => { store = { data: p?.data ?? null, articles: p?.articles || {} }; };
export const preloadedArticle = (slug) => store.articles[slug] || null;
