-- Proyecto Supabase «Manabit» (icbdkabsmfgmbcrfwxld). Ya aplicada; se guarda aquí como referencia.
create table public.docs (
  col text not null check (col in ('negocios','cobros','posts','numeros','tareas','plan')),
  id text not null check (length(id) between 1 and 200),
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now(),
  primary key (col, id)
);
comment on table public.docs is 'Datos del admin de Manabit. Solo entra el dueño.';

create schema private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;
-- El correo con acceso se agrega a mano en la consola: insert into private.owners values ('...');
create table private.owners (email text primary key check (email = lower(email)));

create function private.is_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u join private.owners o on o.email = lower(u.email)
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null
  );
$$;
revoke all on function private.is_owner() from public, anon;
grant execute on function private.is_owner() to authenticated;

alter table public.docs enable row level security;
alter table public.docs force row level security;
revoke all on public.docs from anon, authenticated;
grant select, insert, update, delete on public.docs to authenticated;
create policy "solo el dueño" on public.docs for all to authenticated
  using ((select private.is_owner())) with check ((select private.is_owner()));

create function public.touch_docs() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger docs_touch before update on public.docs for each row execute function public.touch_docs();
