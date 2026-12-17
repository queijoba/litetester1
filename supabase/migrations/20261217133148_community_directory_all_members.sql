create or replace function public.pjlite_community_directory(p_search text default '',p_offset integer default 0) returns table(user_id uuid,nickname text,avatar text,instagram text,discord text,reddit text,telegram text,visible boolean) language sql stable security definer set search_path='' as $$
 select p.id,n.name,coalesce(p.avatar_url,''),case when s.visible then s.instagram else '' end,case when s.visible then s.discord else '' end,case when s.visible then s.reddit else '' end,case when s.visible then s.telegram else '' end,coalesce(s.visible,false)
 from public.profiles p left join public.pjlite_social_profiles s on s.user_id=p.id
 cross join lateral (select case when coalesce(p.display_name,'') ~* '[^[:space:]@]+@[^[:space:]@]+' then 'Jogador' else coalesce(nullif(btrim(p.display_name),''),'Jogador') end as name) n
 where auth.uid() is not null and (coalesce(p_search,'')='' or strpos(lower(n.name),lower(left(p_search,80)))>0)
 order by lower(n.name),p.id limit 100 offset greatest(0,least(coalesce(p_offset,0),100000));
$$;
revoke all on function public.pjlite_community_directory(text,integer) from public,anon;
grant execute on function public.pjlite_community_directory(text,integer) to authenticated;;
