-- ============================================================
-- WINKCHRONICITY — Supabase Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 1. SITE CONTENT (all editable text/images)
-- ────────────────────────────────────────────
create table if not exists site_content (
  id          bigint generated always as identity primary key,
  key         text not null unique,
  value       text not null default '',
  updated_at  timestamptz default now()
);

-- Auto-update timestamp
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger site_content_updated_at
  before update on site_content
  for each row execute function update_updated_at();

-- Public can read content (needed for the live site)
alter table site_content enable row level security;
create policy "Public read" on site_content for select using (true);
create policy "Admin write" on site_content for all using (auth.role() = 'authenticated');


-- 2. INQUIRIES (contact form submissions)
-- ────────────────────────────────────────
create table if not exists inquiries (
  id          bigint generated always as identity primary key,
  name        text not null,
  email       text not null,
  service     text,
  message     text not null,
  status      text not null default 'new',   -- new | replied | booked
  created_at  timestamptz default now()
);

alter table inquiries enable row level security;
create policy "Public insert" on inquiries for insert with check (true);
create policy "Admin all"    on inquiries for all  using (auth.role() = 'authenticated');


-- 3. BOOKINGS (created by Stripe webhook)
-- ─────────────────────────────────────────
create table if not exists bookings (
  id                 bigint generated always as identity primary key,
  stripe_session_id  text unique,
  customer_name      text not null,
  customer_email     text not null,
  service            text not null,
  amount             numeric(10,2) default 0,
  currency           text default 'cad',
  status             text default 'confirmed',  -- confirmed | completed | cancelled
  notes              text,
  created_at         timestamptz default now()
);

alter table bookings enable row level security;
-- Only the webhook (service role) can insert; admin can read/update
create policy "Admin all" on bookings for all using (auth.role() = 'authenticated');


-- 4. TESTIMONIALS
-- ─────────────────
create table if not exists testimonials (
  id          bigint generated always as identity primary key,
  name        text not null,
  role        text,
  quote       text not null,
  visible     boolean default true,
  sort_order  integer default 0,
  created_at  timestamptz default now()
);

alter table testimonials enable row level security;
create policy "Public read"  on testimonials for select using (visible = true);
create policy "Admin all"    on testimonials for all   using (auth.role() = 'authenticated');

-- Seed default testimonials
insert into testimonials (name, role, quote, visible, sort_order) values
  ('Pam Prewett', 'Executive Director, Victoria Brain Injury Society',
   'Stacey''s workshop was a beautiful moment of clarity and connection. Her calm presence, intuitive facilitation, and gentle guidance left everyone feeling seen, inspired, and ready to embrace what matters most.',
   true, 1),
  ('Vera Becker', 'German Chocolatier, Das Grosse Backen Finalist',
   'Meeting Stacey would change my life forever. In the most powerful and wonderful way. She taught me not to judge other people and also myself. She is my life mentor and a very good friend.',
   true, 2),
  ('Mathew Robertson', 'Cyclist',
   'Stacey took me camping for a week and showed me a side of life I''d forgotten — to be present and have faith in life. I''ve never met a person who gives with their heart so willingly to strangers.',
   true, 3),
  ('Ethan Robillard', '',
   'Stacey is a profound source of Love, Wisdom and Service. I wish so deeply that her message will spread far and wide, as it truly has the power to change the world.',
   true, 4),
  ('Adam Glover', 'Biked almost the world',
   'The world would be a much better place if there were a lot more Staceys.',
   true, 5)
on conflict do nothing;
