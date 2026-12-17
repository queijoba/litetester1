create or replace function public.pjlite_community_profile_card(p_user_id uuid) returns jsonb language sql stable security definer set search_path='' as $$
 select to_jsonb(p)||jsonb_build_object('achievements',(select coalesce(jsonb_agg(jsonb_build_object('name',a.name,'label',a.label,'category',a.category) order by a.unlocked_at desc),'[]'::jsonb) from public.account_achievements a where a.user_id=p_user_id and (a.is_public or p_user_id=auth.uid()))) from public.pjlite_community_profile(p_user_id) p where auth.uid() is not null;
$$;
revoke all on function public.pjlite_community_profile_card(uuid) from public,anon;
grant execute on function public.pjlite_community_profile_card(uuid) to authenticated;;
