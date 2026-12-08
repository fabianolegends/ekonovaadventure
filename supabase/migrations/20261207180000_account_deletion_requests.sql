-- Pedidos de exclusão de conta feitos pelo próprio usuário (site e app).
-- A equipe trata cada pedido: apaga o acesso e os dados que a lei não obriga a guardar.
create table if not exists public.account_deletion_requests (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  email text default (auth.jwt() ->> 'email'),
  requested_at timestamptz not null default now()
);

alter table public.account_deletion_requests enable row level security;

revoke all on public.account_deletion_requests from anon, authenticated;
grant select on public.account_deletion_requests to authenticated;
-- Só o pedido em si: e-mail, usuário e data vêm do banco, não do navegador.
grant insert (user_id) on public.account_deletion_requests to authenticated;

create policy "pedido proprio: criar" on public.account_deletion_requests
  for insert to authenticated with check (user_id = auth.uid());
create policy "pedido proprio: ver" on public.account_deletion_requests
  for select to authenticated using (user_id = auth.uid());
