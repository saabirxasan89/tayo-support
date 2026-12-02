-- Keep SECURITY DEFINER helpers out of the exposed public API schema.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

alter function public.has_role(uuid,text) set schema private;
alter function public.is_admin() set schema private;
alter function public.is_super_admin() set schema private;
alter function public.handle_new_user() set schema private;

create or replace function private.has_role(_user_id uuid, _role text)
returns boolean language sql stable security definer set search_path = ''
as $body$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role);
$body$;

create or replace function private.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $body$
  select private.has_role((select auth.uid()), 'admin') or private.has_role((select auth.uid()), 'super_admin');
$body$;

create or replace function private.is_super_admin()
returns boolean language sql stable security definer set search_path = ''
as $body$
  select private.has_role((select auth.uid()), 'super_admin');
$body$;

create or replace function private.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $body$
begin
  insert into public.profiles(id, full_name)
  values (new.id, coalesce(nullif(new.raw_user_meta_data ->> 'full_name',''), split_part(coalesce(new.email,''),'@',1)))
  on conflict (id) do nothing;
  return new;
end;
$body$;

revoke all on function private.has_role(uuid,text) from public, anon, authenticated;
revoke all on function private.is_admin() from public, anon, authenticated;
revoke all on function private.is_super_admin() from public, anon, authenticated;
revoke all on function private.handle_new_user() from public, anon, authenticated;
grant execute on function private.has_role(uuid,text) to authenticated;
grant execute on function private.is_admin() to authenticated;
grant execute on function private.is_super_admin() to authenticated;

create or replace function public.guard_owner_moderated_status()
returns trigger language plpgsql set search_path = ''
as $body$
begin
  if (select auth.uid()) is not null and not private.is_admin() then
    if new.status is distinct from old.status then
      raise exception 'Only platform administrators can change publication status';
    end if;
    if tg_table_name = 'organizations' and new.verification_status is distinct from old.verification_status then
      raise exception 'Only platform administrators can change verification status';
    end if;
  end if;
  return new;
end;
$body$;

-- Anonymous visitors may only read public rows. Signed-in users also see their own rows.
drop policy if exists organizations_read_public_owner_admin on public.organizations;
create policy organizations_public_read on public.organizations for select to anon using (status = 'published');
create policy organizations_authenticated_read on public.organizations for select to authenticated using (status = 'published' or owner_id = (select auth.uid()) or private.is_admin());

drop policy if exists jobs_read_public_owner_admin on public.job_posts;
create policy jobs_public_read on public.job_posts for select to anon using (status = 'published');
create policy jobs_authenticated_read on public.job_posts for select to authenticated using (status = 'published' or created_by = (select auth.uid()) or private.is_admin());

drop policy if exists services_read_public_provider_admin on public.service_listings;
create policy services_public_read on public.service_listings for select to anon using (status = 'published');
create policy services_authenticated_read on public.service_listings for select to authenticated using (status = 'published' or provider_id = (select auth.uid()) or private.is_admin());

drop policy if exists events_read_public_owner_admin on public.events;
create policy events_public_read on public.events for select to anon using (status = 'published');
create policy events_authenticated_read on public.events for select to authenticated using (status = 'published' or created_by = (select auth.uid()) or private.is_admin());

drop policy if exists courses_read_public_instructor_admin on public.courses;
create policy courses_public_read on public.courses for select to anon using (status = 'published');
create policy courses_authenticated_read on public.courses for select to authenticated using (status = 'published' or instructor_id = (select auth.uid()) or private.is_admin());

drop policy if exists service_catalog_public_read on public.service_catalog;
create policy service_catalog_anon_read on public.service_catalog for select to anon using (is_enabled);
create policy service_catalog_authenticated_read on public.service_catalog for select to authenticated using (is_enabled or private.is_admin());
drop policy if exists service_catalog_admin_manage on public.service_catalog;
create policy service_catalog_admin_insert on public.service_catalog for insert to authenticated with check (private.is_admin());
create policy service_catalog_admin_update on public.service_catalog for update to authenticated using (private.is_admin()) with check (private.is_admin());
create policy service_catalog_admin_delete on public.service_catalog for delete to authenticated using (private.is_admin());

drop policy if exists roles_manage_super_admin on public.user_roles;
create policy roles_insert_super_admin on public.user_roles for insert to authenticated with check (private.is_super_admin());
create policy roles_update_super_admin on public.user_roles for update to authenticated using (private.is_super_admin()) with check (private.is_super_admin());
create policy roles_delete_super_admin on public.user_roles for delete to authenticated using (private.is_super_admin());

-- Cache auth.uid() once per statement in every remaining RLS policy.
do $body$
declare p record;
begin
  for p in
    select schemaname, tablename, policyname, qual, with_check
    from pg_policies
    where schemaname = 'public'
  loop
    if p.qual is not null then
      execute format('alter policy %I on %I.%I using (%s)', p.policyname, p.schemaname, p.tablename, replace(p.qual, 'auth.uid()', '(select auth.uid())'));
    end if;
    if p.with_check is not null then
      execute format('alter policy %I on %I.%I with check (%s)', p.policyname, p.schemaname, p.tablename, replace(p.with_check, 'auth.uid()', '(select auth.uid())'));
    end if;
  end loop;
end;
$body$;
