-- BookAgent production schema (Part 4). Multi-business ready: every row carries business_id.
create table businesses(id uuid primary key default gen_random_uuid(),name text not null,phone text,created_at timestamptz default now());
create table services(id uuid primary key default gen_random_uuid(),business_id uuid references businesses(id),name text,name_bn text,price int,duration_min int,active bool default true);
create table bookings(id uuid primary key default gen_random_uuid(),business_id uuid references businesses(id),service_id uuid references services(id),code text unique,customer_name text,phone text check(phone ~ '^01[0-9]{9}$'),slot text,status text default 'pending' check(status in('pending','confirmed','completed','cancelled')),source text default 'ai-agent',created_at timestamptz default now());
create table escalations(id uuid primary key default gen_random_uuid(),business_id uuid references businesses(id),question text,phone text,resolved bool default false,created_at timestamptz default now());
alter table businesses enable row level security; alter table services enable row level security;
alter table bookings enable row level security; alter table escalations enable row level security;
