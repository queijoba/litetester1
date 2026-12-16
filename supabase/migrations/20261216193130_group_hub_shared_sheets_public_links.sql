alter table public.groups add column if not exists description text not null default '', add column if not exists system text not null default '', add column if not exists discord_url text not null default '', add column if not exists whatsapp_url text not null default '';
alter table public.campaign_sheet_links add column if not exists group_can_edit boolean not null default false;
create table public.pjlite_group_sheet_links(group_id uuid not null references public.groups(id) on delete cascade,sheet_id uuid not null references public.sheets(id) on delete cascade,owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,group_can_edit boolean not null default false,primary key(group_id,sheet_id));
alter table public.pjlite_group_sheet_links enable row level security;
revoke all on public.pjlite_group_sheet_links from public,anon,authenticated;
grant select,delete on public.pjlite_group_sheet_links to authenticated;
grant insert(group_id,sheet_id,group_can_edit),update(group_can_edit) on public.pjlite_group_sheet_links to authenticated;
create policy group_sheet_read on public.pjlite_group_sheet_links for select to authenticated using(public.pjlite_is_group_member(group_id,auth.uid()) or exists(select 1 from public.groups g where g.id=group_id and g.owner_id=auth.uid()));
create policy group_sheet_insert on public.pjlite_group_sheet_links for insert to authenticated with check(owner_id=auth.uid() and public.pjlite_owns_pc_sheet(sheet_id) and (public.pjlite_is_group_member(group_id,auth.uid()) or exists(select 1 from public.groups g where g.id=group_id and g.owner_id=auth.uid())));
create policy group_sheet_update on public.pjlite_group_sheet_links for update to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid() and public.pjlite_owns_pc_sheet(sheet_id));
create policy group_sheet_delete on public.pjlite_group_sheet_links for delete to authenticated using(owner_id=auth.uid());
create or replace function public.pjlite_can_read_campaign_sheet(p_sheet_id uuid) returns boolean language sql stable security definer set search_path='' as $$
select auth.uid() is not null and (exists(select 1 from public.campaign_sheet_links l join public.campaigns c on c.id=l.campaign_id join public.groups g on g.id=c.group_id where l.sheet_id=p_sheet_id and (g.owner_id=auth.uid() or public.pjlite_is_group_member(g.id,auth.uid()))) or exists(select 1 from public.pjlite_group_sheet_links l join public.groups g on g.id=l.group_id where l.sheet_id=p_sheet_id and (g.owner_id=auth.uid() or public.pjlite_is_group_member(g.id,auth.uid()))));$$;
create or replace function public.pjlite_can_edit_campaign_sheet(p_sheet_id uuid) returns boolean language sql stable security definer set search_path='' as $$
select auth.uid() is not null and (exists(select 1 from public.campaign_sheet_links l join public.campaigns c on c.id=l.campaign_id join public.groups g on g.id=c.group_id where l.sheet_id=p_sheet_id and ((g.owner_id=auth.uid() and c.owner_id=auth.uid() and g.is_dm) or (l.group_can_edit and public.pjlite_is_group_member(g.id,auth.uid())))) or exists(select 1 from public.pjlite_group_sheet_links l join public.groups g on g.id=l.group_id where l.sheet_id=p_sheet_id and ((g.owner_id=auth.uid() and g.is_dm) or (l.group_can_edit and public.pjlite_is_group_member(g.id,auth.uid())))));$$;
revoke all on function public.pjlite_can_read_campaign_sheet(uuid),public.pjlite_can_edit_campaign_sheet(uuid) from public,anon;
grant execute on function public.pjlite_can_read_campaign_sheet(uuid),public.pjlite_can_edit_campaign_sheet(uuid) to authenticated;
create table public.pjlite_sheet_public_links(token uuid primary key default gen_random_uuid(),owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,payload jsonb not null check(jsonb_typeof(payload)='object' and octet_length(payload::text)<=2000000),created_at timestamptz not null default now(),expires_at timestamptz not null default now()+interval '7 days');
alter table public.pjlite_sheet_public_links enable row level security;
revoke all on public.pjlite_sheet_public_links from public,anon,authenticated;
grant select,delete on public.pjlite_sheet_public_links to authenticated;
grant insert(payload) on public.pjlite_sheet_public_links to authenticated;
create policy share_owner_select on public.pjlite_sheet_public_links for select to authenticated using(owner_id=auth.uid());
create policy share_owner_insert on public.pjlite_sheet_public_links for insert to authenticated with check(owner_id=auth.uid());
create policy share_owner_delete on public.pjlite_sheet_public_links for delete to authenticated using(owner_id=auth.uid());
create or replace function public.pjlite_read_sheet_link(p_token uuid) returns jsonb language sql stable security definer set search_path='' as $$ select payload from public.pjlite_sheet_public_links where token=p_token and expires_at>now() $$;
revoke all on function public.pjlite_read_sheet_link(uuid) from public;
grant execute on function public.pjlite_read_sheet_link(uuid) to anon,authenticated;