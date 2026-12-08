-- Banco do Achei Aventura (projeto Neon "achei-aventura", com Auth).
-- Antes: ative a Data API no projeto. Depois rode este arquivo uma vez no SQL Editor.

begin;

create table public.perfis (
  user_id uuid primary key default (auth.user_id()::uuid) references neon_auth."user"(id) on delete cascade,
  nome text check (char_length(nome) <= 120),
  criado_em timestamptz not null default now()
);

create table public.favoritos (
  user_id uuid not null default (auth.user_id()::uuid) references neon_auth."user"(id) on delete cascade,
  rota_id text not null check (char_length(rota_id) <= 60),
  criado_em timestamptz not null default now(),
  primary key (user_id, rota_id)
);

create table public.percursos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default (auth.user_id()::uuid) references neon_auth."user"(id) on delete cascade,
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
  using (user_id = (select auth.user_id()::uuid)) with check (user_id = (select auth.user_id()::uuid));
create policy favoritos_proprios on public.favoritos for all to authenticated
  using (user_id = (select auth.user_id()::uuid)) with check (user_id = (select auth.user_id()::uuid));
create policy percursos_proprios on public.percursos for all to authenticated
  using (user_id = (select auth.user_id()::uuid)) with check (user_id = (select auth.user_id()::uuid));

revoke all on public.perfis, public.favoritos, public.percursos from anonymous;
grant select, insert, update, delete on public.perfis, public.favoritos, public.percursos to authenticated;

-- Exclusão da conta pelo próprio usuário: apaga o acesso e, em cascata, os dados acima.
create function public.excluir_minha_conta() returns void
  language sql security definer set search_path = ''
  as $$ delete from neon_auth."user" where id = auth.user_id()::uuid; $$;
revoke all on function public.excluir_minha_conta() from public, anonymous;
grant execute on function public.excluir_minha_conta() to authenticated;

commit;
