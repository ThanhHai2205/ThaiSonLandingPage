-- =====================================================================
-- Thái Sơn Foods: danh mục + bài viết, luật truy cập, kho ảnh.
-- Chạy bằng `supabase start` (Supabase local, tự áp dụng thư mục migrations)
-- hoặc dán vào Supabase → SQL Editor.
--
-- Chọn kiểu lưu để gọn và nhanh:
--  * Nội dung bài là một cột jsonb (mảng khối p / img / list ...), KHÔNG chép bố cục
--    previous / next / side / recommended: các phần đó suy ra từ danh sách bài khi hiển thị.
--  * Ảnh chỉ lưu đường dẫn tương đối ("uploads/..." của bài cũ, "posts/..." trong kho ảnh).
--  * Truy vấn danh sách không chọn cột content (cột lớn, tách riêng ở TOAST).
--  * Đếm bài theo danh mục tính khi hiển thị, không lưu bộ đếm để khỏi lệch số.
-- =====================================================================

-- ---------- 1. Bảng ----------
-- Danh mục 2 cấp: parent_id trống = chuyên mục, có giá trị = danh mục con
create table public.categories (
  id          uuid primary key default gen_random_uuid(),
  parent_id   uuid references public.categories (id) on delete restrict,
  slug        text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name        text not null check (length(btrim(name)) > 0),
  description text not null default '',
  sort_order  integer not null default 0,
  locked      boolean not null default false,   -- true = danh mục gốc: không xoá, không đổi slug
  created_at  timestamptz not null default now(),
  unique nulls not distinct (parent_id, slug)
);

create table public.posts (
  id           uuid primary key default gen_random_uuid(),
  category_id  uuid not null references public.categories (id) on delete restrict,
  slug         text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title        text not null check (length(btrim(title)) > 0),
  cover_path   text,                               -- ảnh bìa
  thumb_path   text,                               -- ảnh thu nhỏ 324×160
  content      jsonb not null default '[]'::jsonb check (jsonb_typeof(content) = 'array'),
  status       text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  check (status = 'draft' or published_at is not null)
);

-- Một chỉ mục cho khoá ngoại + liệt kê theo danh mục, một chỉ mục riêng cho "bài mới nhất"
create index posts_category_idx on public.posts (category_id, published_at desc);
create index posts_published_idx on public.posts (published_at desc) where status = 'published';

-- ---------- 2. Ràng buộc bằng trigger ----------
create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger posts_touch before update on public.posts
  for each row execute function public.touch_updated_at();

create function public.categories_guard() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.parent_id is not null and exists (
    select 1 from public.categories where id = new.parent_id and parent_id is not null
  ) then
    raise exception 'Danh mục chỉ có 2 cấp (chuyên mục → danh mục con)';
  end if;
  if tg_op = 'UPDATE' and old.locked and (
    new.slug is distinct from old.slug
    or new.parent_id is distinct from old.parent_id
    or new.locked is distinct from old.locked
  ) then
    raise exception 'Danh mục gốc không được đổi đường dẫn, cấp cha hay trạng thái khoá';
  end if;
  return new;
end $$;

create trigger categories_guard_trg before insert or update on public.categories
  for each row execute function public.categories_guard();

create function public.posts_guard() returns trigger
language plpgsql set search_path = '' as $$
begin
  if exists (select 1 from public.categories where id = new.category_id and parent_id is null) then
    raise exception 'Bài viết phải thuộc một danh mục con, không phải chuyên mục';
  end if;
  return new;
end $$;

create trigger posts_guard_trg before insert or update on public.posts
  for each row execute function public.posts_guard();

-- ---------- 3. Luật truy cập (Row Level Security) ----------
alter table public.categories enable row level security;
alter table public.posts      enable row level security;

grant select on public.categories, public.posts to anon, authenticated;
grant insert, update, delete on public.categories, public.posts to authenticated;

-- Danh mục: ai cũng đọc; admin (người đã đăng nhập) thêm, sửa; chỉ xoá được danh mục không khoá
create policy "Mọi người đọc danh mục" on public.categories
  for select to anon, authenticated using (true);
create policy "Admin thêm danh mục" on public.categories
  for insert to authenticated with check (true);
create policy "Admin sửa danh mục" on public.categories
  for update to authenticated using (true) with check (true);
create policy "Admin xoá danh mục thường" on public.categories
  for delete to authenticated using (not locked);

-- Bài viết: khách chỉ đọc bài đã đăng (không đọc nháp); admin đọc và sửa tất cả
create policy "Khách đọc bài đã đăng" on public.posts
  for select to anon, authenticated using (status = 'published' and published_at <= now());
create policy "Admin đọc mọi bài" on public.posts
  for select to authenticated using (true);
create policy "Admin thêm bài" on public.posts
  for insert to authenticated with check (true);
create policy "Admin sửa bài" on public.posts
  for update to authenticated using (true) with check (true);
create policy "Admin xoá bài" on public.posts
  for delete to authenticated using (true);

-- ---------- 4. Kho ảnh ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;

create policy "Admin tải ảnh lên" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');
create policy "Admin sửa ảnh" on storage.objects
  for update to authenticated using (bucket_id = 'media');
create policy "Admin xoá ảnh" on storage.objects
  for delete to authenticated using (bucket_id = 'media');
