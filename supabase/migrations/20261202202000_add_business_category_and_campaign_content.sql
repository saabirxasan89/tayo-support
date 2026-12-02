alter table public.organizations
  add column if not exists category text not null default 'other';

alter table public.marketing_campaigns
  add column if not exists content text not null default '';
