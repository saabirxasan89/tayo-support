-- TAYO SUPPORT initial schema
-- Apply once in the TAYO Supabase project's SQL Editor.
create extension if not exists pgcrypto;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  avatar_url text,
  role text not null default 'user' check (role in ('user','business_owner','employer','support_agent','manager','admin')),
  status text not null default 'active' check (status in ('active','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin' and p.status = 'active'
  );
$$;
revoke all on function private.is_admin() from public, anon;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function public.handle_new_user() from public, anon, authenticated;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  category text not null default 'other',
  description text not null,
  city text not null default 'Muqdisho',
  phone text,
  email text,
  website text,
  logo_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid not null references public.profiles(id) on delete cascade,
  business_id uuid references public.businesses(id) on delete set null,
  title text not null,
  description text not null,
  city text not null default 'Muqdisho',
  employment_type text not null default 'full_time' check (employment_type in ('full_time','part_time','contract','internship','remote')),
  salary_min numeric(12,2),
  salary_max numeric(12,2),
  status text not null default 'pending' check (status in ('pending','approved','rejected','closed')),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  applicant_id uuid not null references public.profiles(id) on delete cascade,
  cover_letter text not null default '',
  cv_url text,
  status text not null default 'submitted' check (status in ('submitted','reviewing','shortlisted','rejected','hired')),
  created_at timestamptz not null default now(),
  unique(job_id, applicant_id)
);

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  subject text not null,
  category text not null default 'general',
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  status text not null default 'open' check (status in ('open','in_progress','waiting_user','resolved','closed')),
  assigned_to uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  message text not null check (char_length(message) between 1 and 10000),
  attachment_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.service_listings (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.profiles(id) on delete cascade,
  business_id uuid references public.businesses(id) on delete set null,
  title text not null,
  category text not null,
  description text not null,
  price numeric(12,2),
  currency text not null default 'USD',
  city text not null default 'Muqdisho',
  status text not null default 'pending' check (status in ('pending','approved','rejected','inactive')),
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  organizer_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  venue text,
  city text not null default 'Muqdisho',
  starts_at timestamptz not null,
  ends_at timestamptz,
  price numeric(12,2) not null default 0,
  status text not null default 'pending' check (status in ('pending','approved','rejected','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'registered' check (status in ('registered','cancelled')),
  created_at timestamptz not null default now(),
  unique(event_id,user_id)
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  instructor_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  price numeric(12,2) not null default 0,
  currency text not null default 'USD',
  status text not null default 'pending' check (status in ('pending','approved','rejected','archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.course_enrollments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'enrolled' check (status in ('enrolled','completed','cancelled')),
  created_at timestamptz not null default now(),
  unique(course_id,user_id)
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.profiles(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  notes text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  status text not null default 'requested' check (status in ('requested','confirmed','cancelled','completed')),
  created_at timestamptz not null default now()
);

create table if not exists public.business_tasks (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  created_by uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  due_at timestamptz,
  status text not null default 'todo' check (status in ('todo','in_progress','done','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.ad_campaigns (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  business_id uuid references public.businesses(id) on delete set null,
  title text not null,
  content text not null,
  starts_at timestamptz,
  ends_at timestamptz,
  budget numeric(12,2) not null default 0,
  status text not null default 'pending' check (status in ('pending','approved','rejected','paused','completed')),
  created_at timestamptz not null default now()
);

create index if not exists businesses_owner_idx on public.businesses(owner_id);
create index if not exists businesses_public_idx on public.businesses(status,created_at desc);
create index if not exists jobs_employer_idx on public.jobs(employer_id);
create index if not exists jobs_public_idx on public.jobs(status,created_at desc);
create index if not exists applications_user_idx on public.job_applications(applicant_id,created_at desc);
create index if not exists tickets_user_idx on public.support_tickets(user_id,created_at desc);
create index if not exists ticket_messages_ticket_idx on public.ticket_messages(ticket_id,created_at);
create index if not exists services_public_idx on public.service_listings(status,created_at desc);
create index if not exists events_public_idx on public.events(status,starts_at);
create index if not exists courses_public_idx on public.courses(status,created_at desc);

alter table public.profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.jobs enable row level security;
alter table public.job_applications enable row level security;
alter table public.support_tickets enable row level security;
alter table public.ticket_messages enable row level security;
alter table public.service_listings enable row level security;
alter table public.events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.courses enable row level security;
alter table public.course_enrollments enable row level security;
alter table public.appointments enable row level security;
alter table public.business_tasks enable row level security;
alter table public.ad_campaigns enable row level security;

grant select on public.profiles to authenticated;
grant update (full_name,phone,avatar_url) on public.profiles to authenticated;
grant select on public.businesses,public.jobs,public.service_listings,public.events,public.courses to anon,authenticated;
grant insert,select on public.businesses,public.jobs,public.service_listings,public.events,public.courses,public.ad_campaigns to authenticated;
grant select,insert on public.appointments to authenticated;
grant update (notes,starts_at,ends_at,status) on public.appointments to authenticated;
grant select,insert,update on public.business_tasks to authenticated;
grant select,insert on public.job_applications,public.support_tickets,public.ticket_messages,public.event_registrations,public.course_enrollments to authenticated;

create policy "profiles_read_self_or_admin" on public.profiles for select to authenticated using (id=(select auth.uid()) or (select private.is_admin()));
create policy "profiles_update_self_or_admin" on public.profiles for update to authenticated using (id=(select auth.uid()) or (select private.is_admin())) with check (id=(select auth.uid()) or (select private.is_admin()));

drop policy if exists "businesses_read_approved_or_owner" on public.businesses;
create policy "businesses_public_read_approved" on public.businesses for select to anon using (status='approved');
create policy "businesses_read_approved_or_owner" on public.businesses for select to authenticated using (status='approved' or owner_id=(select auth.uid()) or (select private.is_admin()));
create policy "businesses_owner_insert" on public.businesses for insert to authenticated with check (owner_id=(select auth.uid()));
create policy "businesses_owner_update" on public.businesses for update to authenticated using (owner_id=(select auth.uid()) or (select private.is_admin())) with check (owner_id=(select auth.uid()) or (select private.is_admin()));
create policy "businesses_admin_delete" on public.businesses for delete to authenticated using ((select private.is_admin()));

drop policy if exists "jobs_read_approved_or_employer" on public.jobs;
create policy "jobs_public_read_approved" on public.jobs for select to anon using (status='approved');
create policy "jobs_read_approved_or_employer" on public.jobs for select to authenticated using (status='approved' or employer_id=(select auth.uid()) or (select private.is_admin()));
create policy "jobs_employer_insert" on public.jobs for insert to authenticated with check (employer_id=(select auth.uid()));
create policy "jobs_employer_update" on public.jobs for update to authenticated using (employer_id=(select auth.uid()) or (select private.is_admin())) with check (employer_id=(select auth.uid()) or (select private.is_admin()));
create policy "jobs_admin_delete" on public.jobs for delete to authenticated using ((select private.is_admin()));

create policy "applications_read_parties_or_admin" on public.job_applications for select to authenticated using (applicant_id=(select auth.uid()) or exists(select 1 from public.jobs j where j.id=job_id and j.employer_id=(select auth.uid())) or (select private.is_admin()));
create policy "applications_insert_self" on public.job_applications for insert to authenticated with check (applicant_id=(select auth.uid()) and exists(select 1 from public.jobs j where j.id=job_id and j.status='approved'));
create policy "applications_update_parties_or_admin" on public.job_applications for update to authenticated using (applicant_id=(select auth.uid()) or exists(select 1 from public.jobs j where j.id=job_id and j.employer_id=(select auth.uid())) or (select private.is_admin())) with check (applicant_id=(select auth.uid()) or exists(select 1 from public.jobs j where j.id=job_id and j.employer_id=(select auth.uid())) or (select private.is_admin()));

create policy "tickets_read_owner_or_admin" on public.support_tickets for select to authenticated using (user_id=(select auth.uid()) or (select private.is_admin()) or assigned_to=(select auth.uid()));
create policy "tickets_insert_owner" on public.support_tickets for insert to authenticated with check (user_id=(select auth.uid()));
create policy "tickets_update_owner_or_admin" on public.support_tickets for update to authenticated using (user_id=(select auth.uid()) or (select private.is_admin()) or assigned_to=(select auth.uid())) with check (user_id=(select auth.uid()) or (select private.is_admin()) or assigned_to=(select auth.uid()));

create policy "ticket_messages_read_ticket_parties" on public.ticket_messages for select to authenticated using (exists(select 1 from public.support_tickets t where t.id=ticket_id and (t.user_id=(select auth.uid()) or t.assigned_to=(select auth.uid()) or (select private.is_admin()))));
create policy "ticket_messages_insert_ticket_parties" on public.ticket_messages for insert to authenticated with check (sender_id=(select auth.uid()) and exists(select 1 from public.support_tickets t where t.id=ticket_id and (t.user_id=(select auth.uid()) or t.assigned_to=(select auth.uid()) or (select private.is_admin()))));

drop policy if exists "services_read_approved_or_owner" on public.service_listings;
create policy "service_listings_public_read_approved" on public.service_listings for select to anon using (status='approved');
create policy "services_read_approved_or_owner" on public.service_listings for select to authenticated using (status='approved' or provider_id=(select auth.uid()) or (select private.is_admin()));
create policy "services_owner_insert" on public.service_listings for insert to authenticated with check (provider_id=(select auth.uid()));
create policy "services_owner_update" on public.service_listings for update to authenticated using (provider_id=(select auth.uid()) or (select private.is_admin())) with check (provider_id=(select auth.uid()) or (select private.is_admin()));

drop policy if exists "events_read_approved_or_owner" on public.events;
create policy "events_public_read_approved" on public.events for select to anon using (status='approved');
create policy "events_read_approved_or_owner" on public.events for select to authenticated using (status='approved' or organizer_id=(select auth.uid()) or (select private.is_admin()));
create policy "events_owner_insert" on public.events for insert to authenticated with check (organizer_id=(select auth.uid()));
create policy "events_owner_update" on public.events for update to authenticated using (organizer_id=(select auth.uid()) or (select private.is_admin())) with check (organizer_id=(select auth.uid()) or (select private.is_admin()));
create policy "event_registrations_read_parties" on public.event_registrations for select to authenticated using (user_id=(select auth.uid()) or exists(select 1 from public.events e where e.id=event_id and e.organizer_id=(select auth.uid())) or (select private.is_admin()));
create policy "event_registrations_insert_self" on public.event_registrations for insert to authenticated with check (user_id=(select auth.uid()) and exists(select 1 from public.events e where e.id=event_id and e.status='approved'));

drop policy if exists "courses_read_approved_or_owner" on public.courses;
create policy "courses_public_read_approved" on public.courses for select to anon using (status='approved');
create policy "courses_read_approved_or_owner" on public.courses for select to authenticated using (status='approved' or instructor_id=(select auth.uid()) or (select private.is_admin()));
create policy "courses_owner_insert" on public.courses for insert to authenticated with check (instructor_id=(select auth.uid()));
create policy "courses_owner_update" on public.courses for update to authenticated using (instructor_id=(select auth.uid()) or (select private.is_admin())) with check (instructor_id=(select auth.uid()) or (select private.is_admin()));
create policy "enrollments_read_parties" on public.course_enrollments for select to authenticated using (user_id=(select auth.uid()) or exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=(select auth.uid())) or (select private.is_admin()));
create policy "enrollments_insert_self" on public.course_enrollments for insert to authenticated with check (user_id=(select auth.uid()) and exists(select 1 from public.courses c where c.id=course_id and c.status='approved'));

create policy "appointments_read_parties" on public.appointments for select to authenticated using (provider_id=(select auth.uid()) or customer_id=(select auth.uid()) or (select private.is_admin()));
create policy "appointments_insert_customer" on public.appointments for insert to authenticated with check (customer_id=(select auth.uid()));
create policy "appointments_update_parties" on public.appointments for update to authenticated using (provider_id=(select auth.uid()) or customer_id=(select auth.uid()) or (select private.is_admin())) with check (provider_id=(select auth.uid()) or customer_id=(select auth.uid()) or (select private.is_admin()));

create policy "tasks_read_business_owner_or_admin" on public.business_tasks for select to authenticated using (created_by=(select auth.uid()) or exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=(select auth.uid())) or (select private.is_admin()));
create policy "tasks_insert_business_owner" on public.business_tasks for insert to authenticated with check (created_by=(select auth.uid()) and exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=(select auth.uid())));
create policy "tasks_update_business_owner" on public.business_tasks for update to authenticated using (created_by=(select auth.uid()) or exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=(select auth.uid())) or (select private.is_admin())) with check (created_by=(select auth.uid()) or exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=(select auth.uid())) or (select private.is_admin()));

create policy "ads_read_approved_or_owner" on public.ad_campaigns for select to authenticated using (status='approved' or owner_id=(select auth.uid()) or (select private.is_admin()));
create policy "ads_insert_owner" on public.ad_campaigns for insert to authenticated with check (owner_id=(select auth.uid()) and (business_id is null or exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=(select auth.uid()))));
create policy "ads_update_owner" on public.ad_campaigns for update to authenticated using (owner_id=(select auth.uid()) or (select private.is_admin())) with check ((owner_id=(select auth.uid()) and (business_id is null or exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=(select auth.uid())))) or (select private.is_admin()));

-- Private document storage for CVs and support attachments.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('tayo-private','tayo-private',false,5242880,array['application/pdf','image/jpeg','image/png'])
on conflict (id) do nothing;
create policy "tayo_private_upload_own_folder" on storage.objects
for insert to authenticated
with check (bucket_id='tayo-private' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "tayo_private_read_own_or_admin" on storage.objects
for select to authenticated
using (bucket_id='tayo-private' and ((storage.foldername(name))[1]=(select auth.uid())::text or (select private.is_admin())));
create policy "tayo_private_delete_own_or_admin" on storage.objects
for delete to authenticated
using (bucket_id='tayo-private' and ((storage.foldername(name))[1]=(select auth.uid())::text or (select private.is_admin())));

-- Safe admin-only moderation; users cannot approve their own content.
create or replace function public.admin_moderate_record(p_table text, p_id uuid, p_status text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not private.is_admin() then
    raise exception 'not authorized';
  end if;
  if p_table = 'businesses' and p_status in ('approved','rejected','suspended') then
    update public.businesses set status=p_status, updated_at=now() where id=p_id;
  elsif p_table = 'jobs' and p_status in ('approved','rejected','closed') then
    update public.jobs set status=p_status, updated_at=now() where id=p_id;
  elsif p_table = 'support_tickets' and p_status in ('open','in_progress','waiting_user','resolved','closed') then
    update public.support_tickets set status=p_status, updated_at=now() where id=p_id;
  else
    raise exception 'invalid moderation target or status';
  end if;
  return found;
end;
$$;
revoke all on function public.admin_moderate_record(text,uuid,text) from public, anon;
grant execute on function public.admin_moderate_record(text,uuid,text) to authenticated;

-- Safe admin-only profile role management; clients cannot self-promote.
create or replace function public.admin_set_profile_role(p_user_id uuid, p_role text, p_status text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not private.is_admin() then
    raise exception 'not authorized';
  end if;
  if p_role not in ('user','business_owner','employer','support_agent','manager','admin')
     or p_status not in ('active','suspended') then
    raise exception 'invalid role or status';
  end if;
  update public.profiles set role=p_role, status=p_status, updated_at=now() where id=p_user_id;
  return found;
end;
$$;
revoke all on function public.admin_set_profile_role(uuid,text,text) from public, anon;
grant execute on function public.admin_set_profile_role(uuid,text,text) to authenticated;


-- ONE-TIME OWNER BOOTSTRAP (run manually in Supabase SQL Editor after signing up):
-- Replace the email with the exact email used by the first TAYO owner account.
-- update public.profiles
-- set role = 'admin', updated_at = now()
-- where id = (select id from auth.users where email = 'YOUR_OWNER_EMAIL');
