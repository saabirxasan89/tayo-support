-- TAYO Support: clean initial schema for the dedicated TAYO Support Supabase project.
-- Uses Supabase Auth identities and RLS. No service-role key is required by the app.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  city text,
  country_code text not null default 'SO',
  avatar_url text,
  preferred_language text not null default 'so' check (preferred_language in ('so','en')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('customer','job_seeker','employer','provider','staff','manager','admin','super_admin')),
  created_at timestamptz not null default now(),
  unique(user_id, role)
);

create table if not exists public.service_catalog (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  description text not null default '',
  sort_order integer not null default 0,
  is_enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete restrict,
  name text not null,
  category text not null default 'other',
  description text not null default '',
  country_code text not null default 'SO',
  city text not null default 'Muqdisho',
  status text not null default 'pending' check (status in ('pending','published','rejected','archived','paused','closed')),
  verification_status text not null default 'pending' check (verification_status in ('pending','verified','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.job_posts (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id) on delete restrict,
  title text not null,
  description text not null,
  location text not null default 'Muqdisho',
  employment_type text not null default 'full_time' check (employment_type in ('full_time','part_time','contract','internship','remote')),
  status text not null default 'pending' check (status in ('pending','published','rejected','archived','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.job_posts(id) on delete cascade,
  applicant_id uuid not null references auth.users(id) on delete cascade,
  cover_letter text not null default '',
  status text not null default 'submitted' check (status in ('submitted','reviewing','shortlisted','rejected','accepted','withdrawn')),
  created_at timestamptz not null default now(),
  unique(job_id, applicant_id)
);

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  channel text not null default 'in_app' check (channel in ('in_app','phone','whatsapp','email','social','live_chat')),
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  status text not null default 'open' check (status in ('open','in_progress','waiting_customer','resolved','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete restrict,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.service_listings (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references auth.users(id) on delete restrict,
  title text not null,
  category text not null default 'other',
  description text not null,
  location text not null default 'Muqdisho',
  price numeric(12,2) check (price is null or price >= 0),
  currency text not null default 'USD',
  status text not null default 'pending' check (status in ('pending','published','rejected','archived','paused','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id) on delete restrict,
  title text not null,
  description text not null,
  venue text,
  city text not null default 'Muqdisho',
  starts_at timestamptz not null,
  ticket_price numeric(12,2) not null default 0 check (ticket_price >= 0),
  currency text not null default 'USD',
  status text not null default 'pending' check (status in ('pending','published','rejected','archived','cancelled','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.event_bookings (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  customer_id uuid not null references auth.users(id) on delete cascade,
  quantity integer not null default 1 check (quantity between 1 and 10),
  total_amount numeric(12,2) not null default 0 check (total_amount >= 0),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid','paid','refunded','failed')),
  booking_status text not null default 'pending' check (booking_status in ('pending','confirmed','cancelled')),
  created_at timestamptz not null default now(),
  unique(event_id, customer_id)
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  instructor_id uuid not null references auth.users(id) on delete restrict,
  title text not null,
  description text not null,
  price numeric(12,2) not null default 0 check (price >= 0),
  currency text not null default 'USD',
  status text not null default 'pending' check (status in ('pending','published','rejected','archived','paused','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.course_enrollments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'enrolled' check (status in ('enrolled','completed','cancelled')),
  created_at timestamptz not null default now(),
  unique(course_id, student_id)
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id) on delete cascade,
  provider_id uuid not null references auth.users(id) on delete restrict,
  title text not null,
  details text not null default '',
  starts_at timestamptz not null,
  status text not null default 'requested' check (status in ('requested','confirmed','completed','cancelled','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (customer_id <> provider_id)
);

create table if not exists public.business_tasks (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete restrict,
  assigned_to uuid references auth.users(id) on delete set null,
  title text not null,
  description text not null default '',
  due_at timestamptz,
  status text not null default 'todo' check (status in ('todo','in_progress','blocked','done','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.marketing_campaigns (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete restrict,
  title text not null,
  content text not null default '',
  channel text not null default 'web' check (channel in ('web','email','social','sms')),
  budget numeric(12,2) not null default 0 check (budget >= 0),
  status text not null default 'pending' check (status in ('pending','published','rejected','archived','paused','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  message text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_table text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists organizations_owner_created_idx on public.organizations(owner_id, created_at desc);
create index if not exists organizations_public_idx on public.organizations(status, verification_status, city);
create index if not exists job_posts_public_idx on public.job_posts(status, created_at desc);
create index if not exists job_posts_owner_idx on public.job_posts(created_by, created_at desc);
create index if not exists job_applications_applicant_idx on public.job_applications(applicant_id, created_at desc);
create index if not exists support_tickets_customer_idx on public.support_tickets(customer_id, created_at desc);
create index if not exists ticket_messages_ticket_idx on public.ticket_messages(ticket_id, created_at);
create index if not exists service_listings_public_idx on public.service_listings(status, created_at desc);
create index if not exists service_listings_provider_idx on public.service_listings(provider_id, created_at desc);
create index if not exists events_public_idx on public.events(status, starts_at);
create index if not exists event_bookings_customer_idx on public.event_bookings(customer_id, created_at desc);
create index if not exists courses_public_idx on public.courses(status, created_at desc);
create index if not exists course_enrollments_student_idx on public.course_enrollments(student_id, created_at desc);
create index if not exists appointments_customer_idx on public.appointments(customer_id, starts_at);
create index if not exists appointments_provider_idx on public.appointments(provider_id, starts_at);
create index if not exists business_tasks_org_idx on public.business_tasks(organization_id, status, due_at);
create index if not exists marketing_campaigns_org_idx on public.marketing_campaigns(organization_id, created_at desc);
create index if not exists notifications_user_idx on public.notifications(user_id, created_at desc);

create or replace function public.has_role(_user_id uuid, _role text)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role);
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select public.has_role(auth.uid(), 'admin') or public.has_role(auth.uid(), 'super_admin');
$$;

create or replace function public.is_super_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select public.has_role(auth.uid(), 'super_admin');
$$;

revoke all on function public.has_role(uuid,text) from public;
revoke all on function public.is_admin() from public;
revoke all on function public.is_super_admin() from public;
grant execute on function public.has_role(uuid,text) to authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_super_admin() to authenticated;
grant execute on function public.is_admin() to anon;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles(id, full_name)
  values (new.id, coalesce(nullif(new.raw_user_meta_data ->> 'full_name',''), split_part(coalesce(new.email,''),'@',1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $body$
begin
  new.updated_at = now();
  return new;
end;
$body$;

create or replace function public.guard_owner_moderated_status()
returns trigger language plpgsql set search_path = ''
as $body$
begin
  if auth.uid() is not null and not public.is_admin() then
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

do $body$
declare t text;
begin
  foreach t in array array['organizations','job_posts','service_listings','events','courses','marketing_campaigns'] loop
    execute format('drop trigger if exists guard_moderated_status on public.%I', t);
    execute format('create trigger guard_moderated_status before update on public.%I for each row execute procedure public.guard_owner_moderated_status()', t);
  end loop;
end $body$;

do $body$
declare t text;
begin
  foreach t in array array['profiles','organizations','job_posts','support_tickets','service_listings','events','courses','appointments','business_tasks','marketing_campaigns'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I for each row execute procedure public.set_updated_at()', t);
  end loop;
end $body$;

insert into public.service_catalog(code,name,description,sort_order) values
 ('job_seeking','Shaqo raadis','Raadi fursado shaqo oo la ansixiyey.',1),
 ('recruitment','Shaqaale qorid','Ganacsiyada u fududee helitaanka shaqaale.',2),
 ('customer_support','Taageerada macaamiisha','Gudbi codsiyo, su’aalo iyo cabashooyin.',3),
 ('services_marketplace','Suuqa adeegyada','Hel ama soo bandhig adeegyo kala duwan.',4),
 ('events','Dhacdooyin','Soo hel munaasabado oo qabso boos.',5),
 ('courses','Tababar iyo koorsooyin','Baro xirfado iyo koorsooyin.',6),
 ('business_directory','Diiwaanka ganacsiyada','Raadi ganacsiyo la xaqiijiyey.',7),
 ('advertising','Xayeysiin','Soo gudbi olole xayeysiis ganacsi.',8),
 ('appointments','Ballamo','Codso ballamo adeeg-bixiyeyaasha.',9),
 ('business_management','Maamulka ganacsiga','Maamul hawlaha iyo shaqada ganacsiga.',10)
on conflict(code) do update set name=excluded.name,description=excluded.description,sort_order=excluded.sort_order;

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.service_catalog enable row level security;
alter table public.organizations enable row level security;
alter table public.job_posts enable row level security;
alter table public.job_applications enable row level security;
alter table public.support_tickets enable row level security;
alter table public.ticket_messages enable row level security;
alter table public.service_listings enable row level security;
alter table public.events enable row level security;
alter table public.event_bookings enable row level security;
alter table public.courses enable row level security;
alter table public.course_enrollments enable row level security;
alter table public.appointments enable row level security;
alter table public.business_tasks enable row level security;
alter table public.marketing_campaigns enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

create policy profiles_read_own_or_admin on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy profiles_update_own_or_admin on public.profiles for update to authenticated using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());

create policy roles_read_own_or_admin on public.user_roles for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy roles_manage_super_admin on public.user_roles for all to authenticated using (public.is_super_admin()) with check (public.is_super_admin());

create policy service_catalog_public_read on public.service_catalog for select to anon, authenticated using (is_enabled or public.is_admin());
create policy service_catalog_admin_manage on public.service_catalog for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy organizations_read_public_owner_admin on public.organizations for select to anon, authenticated using (status = 'published' or owner_id = auth.uid() or public.is_admin());
create policy organizations_insert_owner on public.organizations for insert to authenticated with check (owner_id = auth.uid());
create policy organizations_update_owner_admin on public.organizations for update to authenticated using (owner_id = auth.uid() or public.is_admin()) with check (owner_id = auth.uid() or public.is_admin());
create policy organizations_delete_admin on public.organizations for delete to authenticated using (public.is_admin());

create policy jobs_read_public_owner_admin on public.job_posts for select to anon, authenticated using (status = 'published' or created_by = auth.uid() or public.is_admin());
create policy jobs_insert_owner on public.job_posts for insert to authenticated with check (created_by = auth.uid());
create policy jobs_update_owner_admin on public.job_posts for update to authenticated using (created_by = auth.uid() or public.is_admin()) with check (created_by = auth.uid() or public.is_admin());
create policy jobs_delete_owner_admin on public.job_posts for delete to authenticated using (created_by = auth.uid() or public.is_admin());

create policy applications_read_applicant_employer_admin on public.job_applications for select to authenticated using (applicant_id = auth.uid() or public.is_admin() or exists (select 1 from public.job_posts j where j.id = job_id and j.created_by = auth.uid()));
create policy applications_insert_published_job on public.job_applications for insert to authenticated with check (applicant_id = auth.uid() and exists (select 1 from public.job_posts j where j.id = job_id and j.status = 'published' and j.created_by <> auth.uid()));
-- Job application status changes are reserved for platform administration; applicants cannot approve themselves.

create policy tickets_read_customer_admin on public.support_tickets for select to authenticated using (customer_id = auth.uid() or public.is_admin());
create policy tickets_insert_customer on public.support_tickets for insert to authenticated with check (customer_id = auth.uid());
create policy tickets_update_admin on public.support_tickets for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy ticket_messages_read_customer_admin on public.ticket_messages for select to authenticated using (public.is_admin() or exists (select 1 from public.support_tickets t where t.id = ticket_id and t.customer_id = auth.uid()));
create policy ticket_messages_insert_owner_admin on public.ticket_messages for insert to authenticated with check (sender_id = auth.uid() and (public.is_admin() or exists (select 1 from public.support_tickets t where t.id = ticket_id and t.customer_id = auth.uid())));
create policy ticket_messages_update_admin on public.ticket_messages for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy services_read_public_provider_admin on public.service_listings for select to anon, authenticated using (status = 'published' or provider_id = auth.uid() or public.is_admin());
create policy services_insert_provider on public.service_listings for insert to authenticated with check (provider_id = auth.uid());
create policy services_update_provider_admin on public.service_listings for update to authenticated using (provider_id = auth.uid() or public.is_admin()) with check (provider_id = auth.uid() or public.is_admin());
create policy services_delete_provider_admin on public.service_listings for delete to authenticated using (provider_id = auth.uid() or public.is_admin());

create policy events_read_public_owner_admin on public.events for select to anon, authenticated using (status = 'published' or created_by = auth.uid() or public.is_admin());
create policy events_insert_owner on public.events for insert to authenticated with check (created_by = auth.uid());
create policy events_update_owner_admin on public.events for update to authenticated using (created_by = auth.uid() or public.is_admin()) with check (created_by = auth.uid() or public.is_admin());
create policy events_delete_owner_admin on public.events for delete to authenticated using (created_by = auth.uid() or public.is_admin());

create policy bookings_read_customer_organizer_admin on public.event_bookings for select to authenticated using (customer_id = auth.uid() or public.is_admin() or exists (select 1 from public.events e where e.id = event_id and e.created_by = auth.uid()));
create policy bookings_insert_customer_published on public.event_bookings for insert to authenticated with check (customer_id = auth.uid() and exists (select 1 from public.events e where e.id = event_id and e.status = 'published'));
create policy bookings_update_admin on public.event_bookings for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy courses_read_public_instructor_admin on public.courses for select to anon, authenticated using (status = 'published' or instructor_id = auth.uid() or public.is_admin());
create policy courses_insert_instructor on public.courses for insert to authenticated with check (instructor_id = auth.uid());
create policy courses_update_instructor_admin on public.courses for update to authenticated using (instructor_id = auth.uid() or public.is_admin()) with check (instructor_id = auth.uid() or public.is_admin());
create policy courses_delete_instructor_admin on public.courses for delete to authenticated using (instructor_id = auth.uid() or public.is_admin());

create policy enrollments_read_student_instructor_admin on public.course_enrollments for select to authenticated using (student_id = auth.uid() or public.is_admin() or exists (select 1 from public.courses c where c.id = course_id and c.instructor_id = auth.uid()));
create policy enrollments_insert_free_course on public.course_enrollments for insert to authenticated with check (student_id = auth.uid() and exists (select 1 from public.courses c where c.id = course_id and c.status = 'published' and c.price = 0));
create policy enrollments_update_admin on public.course_enrollments for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy appointments_read_customer_provider_admin on public.appointments for select to authenticated using (customer_id = auth.uid() or provider_id = auth.uid() or public.is_admin());
create policy appointments_insert_customer_published_provider on public.appointments for insert to authenticated with check (customer_id = auth.uid() and provider_id <> auth.uid() and exists (select 1 from public.service_listings s where s.provider_id = provider_id and s.status = 'published'));
create policy appointments_update_provider_admin on public.appointments for update to authenticated using (provider_id = auth.uid() or public.is_admin()) with check (provider_id = auth.uid() or public.is_admin());

create policy tasks_read_org_owner_creator_admin on public.business_tasks for select to authenticated using (created_by = auth.uid() or public.is_admin() or exists (select 1 from public.organizations o where o.id = organization_id and o.owner_id = auth.uid()));
create policy tasks_insert_org_owner on public.business_tasks for insert to authenticated with check (created_by = auth.uid() and exists (select 1 from public.organizations o where o.id = organization_id and o.owner_id = auth.uid()));
create policy tasks_update_org_owner_creator_admin on public.business_tasks for update to authenticated using (created_by = auth.uid() or public.is_admin() or exists (select 1 from public.organizations o where o.id = organization_id and o.owner_id = auth.uid())) with check (created_by = auth.uid() or public.is_admin() or exists (select 1 from public.organizations o where o.id = organization_id and o.owner_id = auth.uid()));

create policy campaigns_read_org_owner_creator_admin on public.marketing_campaigns for select to authenticated using (created_by = auth.uid() or public.is_admin() or exists (select 1 from public.organizations o where o.id = organization_id and o.owner_id = auth.uid()));
create policy campaigns_insert_org_owner on public.marketing_campaigns for insert to authenticated with check (created_by = auth.uid() and exists (select 1 from public.organizations o where o.id = organization_id and o.owner_id = auth.uid()));
create policy campaigns_update_org_owner_admin on public.marketing_campaigns for update to authenticated using (created_by = auth.uid() or public.is_admin() or exists (select 1 from public.organizations o where o.id = organization_id and o.owner_id = auth.uid())) with check (created_by = auth.uid() or public.is_admin() or exists (select 1 from public.organizations o where o.id = organization_id and o.owner_id = auth.uid()));

create policy notifications_read_own on public.notifications for select to authenticated using (user_id = auth.uid());
create policy notifications_update_own on public.notifications for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy audit_logs_admin_read on public.audit_logs for select to authenticated using (public.is_admin());

grant usage on schema public to anon, authenticated;
grant select on public.service_catalog, public.organizations, public.job_posts, public.service_listings, public.events, public.courses to anon, authenticated;
grant select, insert, update on public.profiles, public.user_roles, public.organizations, public.job_posts, public.job_applications, public.support_tickets, public.ticket_messages, public.service_listings, public.events, public.event_bookings, public.courses, public.course_enrollments, public.appointments, public.business_tasks, public.marketing_campaigns, public.notifications to authenticated;
grant select on public.audit_logs to authenticated;
