create table public.campaign_dm_shield_tabs (
 campaign_id uuid primary key references public.campaigns(id) on delete cascade,
 owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 tabs jsonb not null default '[]'::jsonb check(jsonb_typeof(tabs)='array' and jsonb_array_length(tabs)<=24 and octet_length(tabs::text)<=2400000),
 updated_at timestamptz not null default now()
);
alter table public.campaign_dm_shield_tabs enable row level security;
revoke all on public.campaign_dm_shield_tabs from public,anon,authenticated;
grant select on public.campaign_dm_shield_tabs to authenticated;
grant insert(campaign_id,tabs) on public.campaign_dm_shield_tabs to authenticated;
grant update(tabs,updated_at) on public.campaign_dm_shield_tabs to authenticated;
create policy campaign_dm_shield_owner on public.campaign_dm_shield_tabs for all to authenticated
using(owner_id=(select auth.uid()) and exists(select 1 from public.campaigns c where c.id=campaign_id and c.owner_id=(select auth.uid())))
with check(owner_id=(select auth.uid()) and exists(select 1 from public.campaigns c where c.id=campaign_id and c.owner_id=(select auth.uid())));;
