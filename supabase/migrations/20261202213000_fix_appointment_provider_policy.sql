drop policy if exists appointments_insert_customer_published_provider on public.appointments;
create policy appointments_insert_customer_published_provider
on public.appointments
for insert to authenticated
with check (
  customer_id = (select auth.uid())
  and provider_id <> (select auth.uid())
  and exists (
    select 1
    from public.service_listings s
    where s.provider_id = appointments.provider_id
      and s.status = 'published'
  )
);
