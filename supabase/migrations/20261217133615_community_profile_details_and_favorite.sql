alter table public.profiles add column if not exists favorite_system text check (favorite_system is null or favorite_system in ('','dnd5e','ordemParanormal','dragonbane','skyfall','fabula','3det','somdas6','rotaZero','cyberpunkRed'));
grant update(favorite_system) on public.profiles to authenticated;
create or replace function public.pjlite_community_profile(p_user_id uuid) returns table(user_id uuid,nickname text,avatar text,instagram text,discord text,reddit text,telegram text,visible boolean,favorite_system text) language sql stable security definer set search_path='' as $$
 select p.id,case when coalesce(p.display_name,'') ~* '[^[:space:]@]+@[^[:space:]@]+' then 'Jogador' else coalesce(nullif(btrim(p.display_name),''),'Jogador') end,coalesce(p.avatar_url,''),case when s.visible or p.id=auth.uid() then coalesce(s.instagram,'') else '' end,case when s.visible or p.id=auth.uid() then coalesce(s.discord,'') else '' end,case when s.visible or p.id=auth.uid() then coalesce(s.reddit,'') else '' end,case when s.visible or p.id=auth.uid() then coalesce(s.telegram,'') else '' end,coalesce(s.visible,false),coalesce(p.favorite_system,'')
 from public.profiles p left join public.pjlite_social_profiles s on s.user_id=p.id
 where auth.uid() is not null and p.id=p_user_id;
$$;
revoke all on function public.pjlite_community_profile(uuid) from public,anon;
grant execute on function public.pjlite_community_profile(uuid) to authenticated;;
