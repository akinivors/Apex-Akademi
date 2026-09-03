-- Lead-source log: records which service (course/tour) prompted a
-- WhatsApp contact, and — only for the contact form, where a visitor
-- actually typed it in — their name and phone number.
--
-- Anonymous clicks (service card buttons, the floating WhatsApp
-- button) never carry name/phone: only the service and source are
-- recorded, so most rows are not personal data at all.
--
-- Run this once in your Supabase project's SQL editor to create the
-- table, then set NEXT_PUBLIC_SUPABASE_URL and
-- NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local to start writing to it.

create table if not exists public.lead_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null check (source in ('service_card', 'floating_button', 'contact_form')),
  service_id text,
  service_title text,
  service_type text,
  name text,
  phone text
);

alter table public.lead_events enable row level security;

-- The public site (anon key) may only insert — never read back —
-- so a visitor's browser can never list other visitors' inquiries.
create policy "Allow public inserts" on public.lead_events
  for insert
  to anon
  with check (true);
