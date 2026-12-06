-- ============================================================================
-- SCHEMA SUPABASE — ORLANDO | Digital Creative
-- Execute este script no SQL Editor do seu projeto Supabase.
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Tabela de itens dinâmicos do site
create table if not exists public.site_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  section_label text not null default 'Destaque',
  description text not null,
  price_or_value text,
  image_url text,
  image_alt text,
  cta_label text not null default 'Saber mais',
  cta_url text
);

-- 2. Tabela de configurações e contactos oficiais (registo único id = 1)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  updated_at timestamptz not null default now(),
  whatsapp_number text,
  whatsapp_default_message text not null default 'Olá Orlando, vi o teu portfólio e gostaria de falar contigo!',
  professional_email text,
  instagram_handle text not null default '@alfredo.clean',
  instagram_url text not null default 'https://www.instagram.com/alfredo.clean/',
  location_label text not null default 'Angola · Aberto a colaborações e projetos digitais',
  socials jsonb not null default '[{"id":"linkedin","label":"LinkedIn","url":null},{"id":"github","label":"GitHub","url":null},{"id":"tiktok","label":"TikTok","url":null}]'::jsonb,
  identity jsonb,
  projects jsonb,
  publications jsonb,
  skills jsonb
);

-- Registo inicial padrão (id = 1)
insert into public.site_settings (
  id,
  whatsapp_number,
  whatsapp_default_message,
  professional_email,
  instagram_handle,
  instagram_url,
  location_label
)
values (
  1,
  '+244 933 239 701',
  'Olá Orlando, vi o teu portfólio e gostaria de falar contigo!',
  'orlandoalfredo46@gmail.com',
  '@alfredo.clean',
  'https://www.instagram.com/alfredo.clean/',
  'Angola · Aberto a colaborações e projetos digitais'
)
on conflict (id) do nothing;

-- 3. Row Level Security (RLS): leitura pública, escrita apenas para administradores autenticados
alter table public.site_items enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists "Leitura publica de site_items" on public.site_items;
create policy "Leitura publica de site_items"
  on public.site_items for select
  using (true);

drop policy if exists "Admin gere site_items" on public.site_items;
create policy "Admin gere site_items"
  on public.site_items for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Leitura publica de site_settings" on public.site_settings;
create policy "Leitura publica de site_settings"
  on public.site_settings for select
  using (true);

drop policy if exists "Admin gere site_settings" on public.site_settings;
create policy "Admin gere site_settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

-- 4. Ativar Realtime para atualização imediata nos visitantes
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'site_items'
  ) then
    alter publication supabase_realtime add table public.site_items;
  end if;

  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'site_settings'
  ) then
    alter publication supabase_realtime add table public.site_settings;
  end if;
end $$;
