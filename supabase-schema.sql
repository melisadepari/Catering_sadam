-- =========================================
-- SADAMÉ CATERING - SUPABASE (PostgreSQL) SCHEMA
-- Jalankan di Supabase Dashboard > SQL Editor
-- Aman dijalankan berulang (idempoten), tidak menghapus data existing.
-- =========================================

-- 1. TABEL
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

-- 2. KOMPATIBILITAS SKEMA LAMA (idempoten)
alter table public.menus
  add column if not exists image text,
  add column if not exists favorite boolean not null default false;

alter table public.packages
  add column if not exists label text,
  add column if not exists features text[] not null default '{}',
  add column if not exists featured boolean not null default false;

alter table public.orders
  add column if not exists customer_address text not null default '',
  add column if not exists order_notes text,
  add column if not exists status text not null default 'Menunggu Konfirmasi';

-- Diperlukan agar `on conflict (name)` bekerja pada tabel menus.
-- Pastikan tidak ada nama menu duplikat sebelum menjalankan baris ini.
create unique index if not exists menus_name_key on public.menus (name);

create index if not exists idx_order_items_order_id on public.order_items(order_id);
create index if not exists idx_orders_order_number on public.orders(order_number);

-- =========================================
-- ROW LEVEL SECURITY (RLS)
-- =========================================
alter table public.menus enable row level security;
alter table public.packages enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Bersihkan semua policy lama (terutama akses baca/update/hapus pesanan oleh anon)
-- agar state RLS akhir persis sesuai aturan di bawah, berapapun nama policy lamanya.
do $$
declare
  tbl text;
  pol record;
begin
  foreach tbl in array array['menus', 'packages', 'orders', 'order_items'] loop
    for pol in
      select policyname from pg_policies where schemaname = 'public' and tablename = tbl
    loop
      execute format('drop policy if exists %I on public.%I', pol.policyname, tbl);
    end loop;
  end loop;
end;
$$;

-- Anon (pelanggan tanpa login): baca katalog + buat pesanan saja
create policy "Public read menus" on public.menus
  for select to anon using (true);

create policy "Public read packages" on public.packages
  for select to anon using (true);

create policy "Public insert orders" on public.orders
  for insert to anon with check (true);

create policy "Public insert order_items" on public.order_items
  for insert to anon with check (true);

-- Authenticated (Admin Supabase Auth): akses penuh
create policy "Admin full access menus" on public.menus
  for all to authenticated using (true) with check (true);

create policy "Admin full access packages" on public.packages
  for all to authenticated using (true) with check (true);

create policy "Admin full access orders" on public.orders
  for all to authenticated using (true) with check (true);

create policy "Admin full access order_items" on public.order_items
  for all to authenticated using (true) with check (true);

-- =========================================
-- RPC CHECKOUT ATOMIK (SECURITY DEFINER)
-- Anon tidak diberi SELECT pada orders/order_items. RPC ini menyimpan
-- orders + order_items dalam satu transaksi dan hanya mengembalikan
-- nomor pesanan, sehingga client tidak memanggil .insert(...).select().
-- =========================================
create or replace function public.create_sadame_order(
  p_order_number     text,
  p_customer_name    text,
  p_customer_phone   text,
  p_customer_address text,
  p_order_date       date,
  p_order_notes      text,
  p_total            integer,
  p_items            jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id bigint;
  v_item     jsonb;
begin
  insert into public.orders (
    order_number, customer_name, customer_phone, customer_address,
    order_date, order_notes, total, status
  ) values (
    p_order_number, p_customer_name, p_customer_phone, p_customer_address,
    p_order_date, p_order_notes, p_total, 'Menunggu Konfirmasi'
  )
  returning id into v_order_id;

  for v_item in select * from jsonb_array_elements(coalesce(p_items, '[]'::jsonb)) loop
    insert into public.order_items (
      order_id, item_id, item_name, item_type, price, quantity, subtotal
    ) values (
      v_order_id,
      (v_item ->> 'id')::bigint,
      v_item ->> 'name',
      v_item ->> 'type',
      (v_item ->> 'price')::integer,
      (v_item ->> 'quantity')::integer,
      (v_item ->> 'price')::integer * (v_item ->> 'quantity')::integer
    );
  end loop;

  return jsonb_build_object('order_number', p_order_number);
end;
$$;

revoke all on function public.create_sadame_order(
  text, text, text, text, date, text, integer, jsonb
) from public;
grant execute on function public.create_sadame_order(
  text, text, text, text, date, text, integer, jsonb
) to anon, authenticated;

-- =========================================
-- DATA AWAL (idempoten, tanpa OVERRIDING SYSTEM VALUE)
-- =========================================
insert into public.menus (name, category, price, description, image, favorite)
select distinct on (name) name, category, price, description, image, favorite
from (values
  ('Nasi Ayam Bumbu', 'Nasi Kotak', 25000, 'Nasi dengan ayam bumbu pilihan dan pelengkap.', 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80', true),
  ('Nasi Box Nusantara', 'Nasi Kotak', 30000, 'Paket nasi lengkap dengan cita rasa nusantara.', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', true),
  ('Risol Mayo', 'Cemilan', 15000, 'Risol gurih dengan isian mayo yang creamy.', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80', true),
  ('Mie Ayam', 'Aneka Mie', 18000, 'Mie ayam dengan topping ayam gurih.', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80', true),
  ('Nasi Kotak Spesial', 'Nasi Kotak', 25000, 'Nasi kotak praktis dengan lauk pilihan.', 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80', false),
  ('Rice Bowl Ayam', 'Rice Bowl', 22000, 'Rice bowl ayam lezat dengan saus spesial.', 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80', false),
  ('Tumpeng Mini', 'Tumpeng', 35000, 'Tumpeng mini untuk acara dan momen spesial.', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', false),
  ('Nasi Bungkus', 'Nasi Bungkus', 15000, 'Nasi bungkus sederhana dengan lauk pilihan.', 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80', false),
  ('Es Teh', 'Es Teh', 5000, 'Minuman teh manis segar.', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80', false),
  ('Temu Lawak', 'Temu Lawak', 8000, 'Minuman tradisional dengan cita rasa khas.', 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80', false)
) as v(name, category, price, description, image, favorite)
on conflict (name) do update set
  category    = excluded.category,
  price       = excluded.price,
  description = excluded.description,
  image       = excluded.image,
  favorite    = excluded.favorite;

insert into public.packages (name, label, price, description, features, featured)
select distinct on (name) name, label, price, description, features, featured
from (values
  ('Paket Hemat', 'SIMPLE & PRAKTIS', 25000, 'Paket praktis untuk kebutuhan harian.', array['Nasi putih','Satu lauk utama','Sayuran','Sambal atau kerupuk'], false),
  ('Paket Premium', 'PALING POPULER', 45000, 'Pilihan lengkap untuk acara istimewa.', array['Nasi putih','Dua pilihan lauk','Sayuran dan pelengkap','Buah atau dessert'], true),
  ('Paket Spesial', 'SPECIAL OCCASION', 60000, 'Sajian spesial untuk momen berharga.', array['Nasi putih','Dua lauk premium','Sayuran dan pelengkap','Dessert spesial'], false)
) as v(name, label, price, description, features, featured)
on conflict (name) do update set
  label       = excluded.label,
  price       = excluded.price,
  description = excluded.description,
  features    = excluded.features,
  featured    = excluded.featured;

-- Sinkronkan sequence identity setelah insert manual / migrasi ID lama
select setval(pg_get_serial_sequence('public.menus', 'id'), greatest(coalesce(max(id), 1), 1)) from public.menus;
select setval(pg_get_serial_sequence('public.packages', 'id'), greatest(coalesce(max(id), 1), 1)) from public.packages;
select setval(pg_get_serial_sequence('public.orders', 'id'), greatest(coalesce(max(id), 1), 1)) from public.orders;
select setval(pg_get_serial_sequence('public.order_items', 'id'), greatest(coalesce(max(id), 1), 1)) from public.order_items;
