alter table pjlite_private.campaign_link_previews add column preview_image text not null default '' check(char_length(preview_image)<=500000 and (preview_image='' or preview_image ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')),add column image_fingerprint text not null default '';
create or replace function public.pjlite_create_campaign_preview_with_image(p_campaign_id uuid,p_code text,p_image text)
returns uuid language plpgsql security definer set search_path='' as $$
declare v_token uuid; v_image text:=coalesce(p_image,''); v_fingerprint text;
begin
 if char_length(v_image)>500000 or (v_image<>'' and v_image !~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$') then raise exception 'Miniatura inválida'; end if;
 v_token:=public.pjlite_create_campaign_preview(p_campaign_id,p_code);
 select md5(coalesce(nullif(c.board->>'coverImage',''),c.board->>'coverUrl','')) into v_fingerprint from public.campaigns c where c.id=p_campaign_id and c.owner_id=auth.uid();
 update pjlite_private.campaign_link_previews set preview_image=v_image,image_fingerprint=coalesce(v_fingerprint,'') where token=v_token;
 return v_token;
end $$;
revoke all on function public.pjlite_create_campaign_preview_with_image(uuid,text,text) from public,anon,authenticated;
grant execute on function public.pjlite_create_campaign_preview_with_image(uuid,text,text) to authenticated;
create or replace function public.pjlite_read_campaign_preview(p_token uuid)
returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('name',left(c.name,160),'system',left(c.system,70),'image',case when p.preview_image<>'' and p.image_fingerprint=md5(coalesce(nullif(c.board->>'coverImage',''),c.board->>'coverUrl','')) then p.preview_image else coalesce(nullif(left(c.board->>'coverImage',500000),''),nullif(left(c.board->>'coverUrl',500000),''),'') end)
 from pjlite_private.campaign_link_previews p join public.campaigns c on c.id=p.campaign_id join public.groups g on g.id=c.group_id
 where p.token=p_token and g.invite_code=p.invite_code and g.owner_id=c.owner_id and g.is_dm;
$$;
revoke all on function public.pjlite_read_campaign_preview(uuid) from public,anon,authenticated;
grant execute on function public.pjlite_read_campaign_preview(uuid) to anon,authenticated;;
