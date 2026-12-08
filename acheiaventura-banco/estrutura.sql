-- Banco do Achei Aventura (projeto Supabase PRÓPRIO).
-- Não rode no projeto ekonova-gestao. Rode uma vez, no SQL Editor do projeto novo.

create table public.perfis (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  nome text check (char_length(nome) <= 120),
  criado_em timestamptz not null default now()
);

create table public.favoritos (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  rota_id text not null check (char_length(rota_id) <= 60),
  criado_em timestamptz not null default now(),
  primary key (user_id, rota_id)
);

create table public.percursos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  rota_id text not null check (char_length(rota_id) <= 60),
  iniciado_em timestamptz not null,
  duracao_s integer not null check (duracao_s >= 0),
  distancia_m integer not null check (distancia_m >= 0),
  concluido boolean not null default false,
  pontos jsonb not null default '[]'::jsonb,
  unique (user_id, iniciado_em)
);

alter table public.perfis enable row level security;
alter table public.favoritos enable row level security;
alter table public.percursos enable row level security;

-- Cada pessoa só enxerga e altera os próprios dados.
create policy perfis_proprios on public.perfis for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy favoritos_proprios on public.favoritos for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy percursos_proprios on public.percursos for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

revoke all on public.perfis, public.favoritos, public.percursos from anon;
grant select, insert, update, delete on public.perfis, public.favoritos, public.percursos to authenticated;

-- Exclusão da conta pelo próprio usuário: apaga o acesso e, em cascata, os dados acima.
create function public.excluir_minha_conta() returns void
  language sql security definer set search_path = ''
  as $$ delete from auth.users where id = auth.uid(); $$;
revoke all on function public.excluir_minha_conta() from public, anon;
grant execute on function public.excluir_minha_conta() to authenticated;
