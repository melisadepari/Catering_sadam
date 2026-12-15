-- =========================================
-- SADAMÉ CATERING - SUPABASE (PostgreSQL) SCHEMA
-- Jalankan di Supabase Dashboard > SQL Editor
-- =========================================

-- Bersihkan jika perlu (opsional, hati-hati di production)
-- drop table if exists public.order_items;
-- drop table if exists public.orders;
-- drop table if exists public.packages;
-- drop table if exists public.menus;

-- 1. MENU
create table if not exists public.menus (
  id          bigint generated always as identity primary key,
  name        text not null,
  category    text not null,
  price       integer not null check (price >= 0),
  description text,
  image       text,
  favorite    boolean not null default false,
  created_at  timestamptz not null default now()
);

-- 2. PAKET CATERING
create table if not exists public.packages (
  id          bigint generated always as identity primary key,
  name        text not null unique,
  label       text,
  price       integer not null check (price >= 0),
  description text,
  features    text[] not null default '{}',
  featured    boolean not null default false,
  created_at  timestamptz not null default now()
);

-- 3. PESANAN
create table if not exists public.orders (
  id               bigint generated always as identity primary key,
  order_number     text not null unique,
  customer_name    text not null,
  customer_phone   text not null,
  customer_address text not null,
  order_date       date not null,
  order_notes      text,
  total            integer not null check (total >= 0),
  status           text not null default 'Menunggu Konfirmasi',
  created_at       timestamptz not null default now()
);

-- 4. ITEM PESANAN
create table if not exists public.order_items (
  id           bigint generated always as identity primary key,
  order_id     bigint not null references public.orders(id) on delete cascade,
  item_id      bigint not null,
  item_name    text not null,
  item_type    text not null check (item_type in ('menu', 'package')),
  price        integer not null check (price >= 0),
  quantity     integer not null check (quantity > 0),
  subtotal     integer not null check (subtotal >= 0)
);

create index if not exists idx_order_items_order_id on public.order_items(order_id);
create index if not exists idx_orders_order_number on public.orders(order_number);

-- =========================================
-- ROW LEVEL SECURITY (RLS)
-- =========================================
alter table public.menus enable row level security;
alter table public.packages enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Publik boleh baca menu & paket
drop policy if exists "Public read menus" on public.menus;
create policy "Public read menus" on public.menus
  for select to anon using (true);

drop policy if exists "Public read packages" on public.packages;
create policy "Public read packages" on public.packages
  for select to anon using (true);

-- Publik boleh membuat pesanan
drop policy if exists "Public insert orders" on public.orders;
create policy "Public insert orders" on public.orders
  for insert to anon with check (true);

drop policy if exists "Public insert order_items" on public.order_items;
create policy "Public insert order_items" on public.order_items
  for insert to anon with check (true);

-- (Opsional) izinkan baca pesanan berdasarkan nomor pesanan lewat RPC/akses terbatas.
-- Untuk keamanan, select orders tidak dibuka untuk anon secara umum.

-- =========================================
-- DATA AWAL
-- =========================================
insert into public.menus (id, name, category, price, description, image, favorite)
overriding system value
values
  (1, 'Nasi Ayam Bumbu', 'Nasi Kotak', 25000, 'Nasi dengan ayam bumbu pilihan dan pelengkap.', 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80', true),
  (2, 'Nasi Box Nusantara', 'Nasi Kotak', 30000, 'Paket nasi lengkap dengan cita rasa nusantara.', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', true),
  (3, 'Risol Mayo', 'Cemilan', 15000, 'Risol gurih dengan isian mayo yang creamy.', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80', true),
  (4, 'Mie Ayam', 'Aneka Mie', 18000, 'Mie ayam dengan topping ayam gurih.', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80', true),
  (5, 'Nasi Kotak Spesial', 'Nasi Kotak', 25000, 'Nasi kotak praktis dengan lauk pilihan.', 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80', false),
  (6, 'Rice Bowl Ayam', 'Rice Bowl', 22000, 'Rice bowl ayam lezat dengan saus spesial.', 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80', false),
  (7, 'Tumpeng Mini', 'Tumpeng', 35000, 'Tumpeng mini untuk acara dan momen spesial.', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', false),
  (8, 'Nasi Bungkus', 'Nasi Bungkus', 15000, 'Nasi bungkus sederhana dengan lauk pilihan.', 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80', false),
  (9, 'Es Teh', 'Es Teh', 5000, 'Minuman teh manis segar.', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80', false),
  (10, 'Temu Lawak', 'Temu Lawak', 8000, 'Minuman tradisional dengan cita rasa khas.', 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80', false)
on conflict (id) do nothing;

insert into public.packages (id, name, label, price, description, features, featured)
overriding system value
values
  (101, 'Paket Hemat', 'SIMPLE & PRAKTIS', 25000, 'Paket praktis untuk kebutuhan harian.', array['Nasi putih','Satu lauk utama','Sayuran','Sambal atau kerupuk'], false),
  (102, 'Paket Premium', 'PALING POPULER', 45000, 'Pilihan lengkap untuk acara istimewa.', array['Nasi putih','Dua pilihan lauk','Sayuran dan pelengkap','Buah atau dessert'], true),
  (103, 'Paket Spesial', 'SPECIAL OCCASION', 60000, 'Sajian spesial untuk momen berharga.', array['Nasi putih','Dua lauk premium','Sayuran dan pelengkap','Dessert spesial'], false)
on conflict (id) do nothing;

-- Sinkronkan sequence identity setelah insert manual ID
select setval(pg_get_serial_sequence('public.menus', 'id'), coalesce(max(id), 1)) from public.menus;
select setval(pg_get_serial_sequence('public.packages', 'id'), coalesce(max(id), 1)) from public.packages;
