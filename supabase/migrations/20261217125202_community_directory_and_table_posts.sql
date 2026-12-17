alter table public.profiles add column if not exists community_visible boolean not null default false;
grant update(community_visible) on public.profiles to authenticated;
alter table public.pjlite_forum_topics add column if not exists table_status text not null default '' check(table_status in ('','Em andamento','Recrutando','Mesa completa','Encerrada')), add column if not exists schedule text not null default '' check(char_length(schedule)<=120), add column if not exists slots text not null default '' check(char_length(slots)<=60), add column if not exists image_data text not null default '' check(char_length(image_data)<=120000 and (image_data='' or image_data ~ '^data:image/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$'));
grant select(table_status,schedule,slots,image_data),insert(table_status,schedule,slots,image_data),update(table_status,schedule,slots,image_data) on public.pjlite_forum_topics to authenticated;
create table public.pjlite_forum_recommendations(topic_id uuid not null references public.pjlite_forum_topics(id) on delete cascade,user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,primary key(topic_id,user_id));
alter table public.pjlite_forum_recommendations enable row level security;
revoke all on public.pjlite_forum_recommendations from public,anon,authenticated;
grant select,delete on public.pjlite_forum_recommendations to authenticated;
grant insert(topic_id) on public.pjlite_forum_recommendations to authenticated;
create policy forum_rec_read on public.pjlite_forum_recommendations for select to authenticated using(true);
create policy forum_rec_insert on public.pjlite_forum_recommendations for insert to authenticated with check(user_id=auth.uid());
create policy forum_rec_delete on public.pjlite_forum_recommendations for delete to authenticated using(user_id=auth.uid());
create or replace function public.pjlite_community_directory(p_search text default '',p_offset integer default 0) returns table(user_id uuid,nickname text,avatar text,instagram text,discord text,reddit text,telegram text,visible boolean) language sql stable security definer set search_path='' as $$
 select p.id,coalesce(nullif(p.display_name,''),'Jogador'),coalesce(p.avatar_url,''),case when s.visible then s.instagram else '' end,case when s.visible then s.discord else '' end,case when s.visible then s.reddit else '' end,case when s.visible then s.telegram else '' end,coalesce(s.visible,false)
 from public.profiles p left join public.pjlite_social_profiles s on s.user_id=p.id
 where auth.uid() is not null and p.community_visible and (coalesce(p_search,'')='' or strpos(lower(coalesce(p.display_name,'Jogador')),lower(left(p_search,80)))>0)
 order by lower(coalesce(p.display_name,'Jogador')),p.id limit 100 offset greatest(0,least(coalesce(p_offset,0),100000));
$$;
revoke all on function public.pjlite_community_directory(text,integer) from public,anon;
grant execute on function public.pjlite_community_directory(text,integer) to authenticated;;
