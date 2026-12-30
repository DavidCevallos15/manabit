-- Si el dueño activó el código del celular, la base exige haberlo escrito (aal2). Sin código activo todo sigue igual.
-- Si se pierde el celular: consola de Supabase > Authentication > Users > quitar el factor.
create or replace function private.is_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u join private.owners o on o.email = lower(u.email)
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null
      and ((select auth.jwt() ->> 'aal') = 'aal2'
        or not exists (select 1 from auth.mfa_factors f where f.user_id = u.id and f.status = 'verified'))
  );
$$;
