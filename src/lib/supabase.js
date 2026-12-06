import { createClient } from "@supabase/supabase-js";

/* Kết nối Supabase (backend). Địa chỉ và khoá lấy từ .env.local khi chạy ở máy,
   hoặc từ biến của GitHub Actions khi đưa lên web (.github/workflows/deploy.yml).
   Chỉ dùng khoá công khai (publishable / anon): khoá này nằm trong mã trên trình duyệt,
   dữ liệu được bảo vệ bằng Row Level Security. Tuyệt đối không đặt khoá secret / service_role ở đây. */
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/* Chưa cấu hình thì là null, trang vẫn chạy bình thường: kiểm tra trước khi dùng.
   pkce: đăng nhập trả mã qua ?code=..., không đụng phần #/... mà router.js đang dùng */
export const supabase = url && key ? createClient(url, key, { auth: { flowType: "pkce" } }) : null;
