create schema if not exists pjlite_private;
revoke all on schema pjlite_private from public,anon,authenticated;
create table pjlite_private.campaign_link_previews (
 campaign_id uuid primary key references public.campaigns(id) on delete cascade,
 token uuid not null unique default gen_random_uuid(),
 invite_code text not null,
 created_at timestamptz not null default now()
);
alter table pjlite_private.campaign_link_previews enable row level security;
revoke all on pjlite_private.campaign_link_previews from public,anon,authenticated;
create or replace function public.pjlite_create_campaign_preview(p_campaign_id uuid,p_code text)
returns uuid language plpgsql security definer set search_path='' as $$
declare v_code text; v_token uuid;
begin
 select g.invite_code into v_code from public.campaigns c join public.groups g on g.id=c.group_id
 where c.id=p_campaign_id and c.owner_id=auth.uid() and g.owner_id=auth.uid() and g.is_dm and g.invite_code=p_code;
 if not found or v_code is null or auth.uid() is null then raise exception 'Convite indisponível ou sem permissão' using errcode='42501'; end if;
 insert into pjlite_private.campaign_link_previews as p(campaign_id,invite_code) values(p_campaign_id,v_code)
 on conflict(campaign_id) do update set token=case when p.invite_code=excluded.invite_code then p.token else gen_random_uuid() end,invite_code=excluded.invite_code
 returning token into v_token;
 return v_token;
end $$;
revoke all on function public.pjlite_create_campaign_preview(uuid,text) from public,anon,authenticated;
grant execute on function public.pjlite_create_campaign_preview(uuid,text) to authenticated;
create or replace function public.pjlite_read_campaign_preview(p_token uuid)
returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('name',left(c.name,160),'system',left(c.system,70),'image',coalesce(nullif(left(c.board->>'coverImage',500000),''),nullif(left(c.board->>'coverUrl',500000),''),''))
 from pjlite_private.campaign_link_previews p join public.campaigns c on c.id=p.campaign_id join public.groups g on g.id=c.group_id
 where p.token=p_token and g.invite_code=p.invite_code and g.owner_id=c.owner_id and g.is_dm;
$$;
revoke all on function public.pjlite_read_campaign_preview(uuid) from public,anon,authenticated;
grant execute on function public.pjlite_read_campaign_preview(uuid) to anon,authenticated;;
