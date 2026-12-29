-- Execute no SQL Editor do Supabase quando decidir habilitar contas e sincronização.
create extension if not exists "pgcrypto";
create table public.rooms (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  icon text not null default '🏡',
  color text not null default '#dce9df',
  created_at timestamptz not null default now()
);
create table public.items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  room_id uuid not null references public.rooms(id) on delete cascade,
  name text not null,
  photo text,
  quantity integer not null default 1 check (quantity > 0),
  bought_qty integer not null default 0 check (bought_qty >= 0),
  estimated_price numeric(12,2) not null default 0,
  paid_price numeric(12,2) not null default 0,
  store text,
  product_url text,
  notes text,
  purchase_date date,
  status text not null default 'pending' check (status in ('pending','researching','planned','bought')),
  priority text not null default 'medium' check (priority in ('high','medium','low')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  total numeric(12,2) not null default 15000,
  updated_at timestamptz not null default now()
);
create table public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id uuid not null references public.items(id) on delete cascade,
  quantity integer not null default 1,
  paid_price numeric(12,2) not null default 0,
  purchased_at date,
  store text,
  created_at timestamptz not null default now()
);
alter table public.rooms enable row level security;
alter table public.items enable row level security;
alter table public.budgets enable row level security;
alter table public.purchases enable row level security;
create policy "rooms own data" on public.rooms for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "items own data" on public.items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "budgets own data" on public.budgets for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "purchases own data" on public.purchases for all using (auth.uid() = user_id) with check (auth.uid() = user_id);