create table public.pjlite_forum_notifications (
 id uuid primary key default gen_random_uuid(),
 recipient_id uuid not null references auth.users(id) on delete cascade,
 actor_id uuid not null references auth.users(id) on delete cascade,
 topic_id uuid not null references public.pjlite_forum_topics(id) on delete cascade,
 reply_id uuid references public.pjlite_forum_replies(id) on delete cascade,
 kind text not null check(kind in ('like','comment')),
 created_at timestamptz not null default now(),
 read_at timestamptz
);
create unique index pjlite_notification_like_unique on public.pjlite_forum_notifications(topic_id,actor_id) where kind='like';
create unique index pjlite_notification_reply_unique on public.pjlite_forum_notifications(reply_id) where kind='comment';
create index pjlite_notifications_recipient on public.pjlite_forum_notifications(recipient_id,created_at desc);
alter table public.pjlite_forum_notifications enable row level security;
revoke all on public.pjlite_forum_notifications from public,anon,authenticated;
grant select on public.pjlite_forum_notifications to authenticated;
grant update(read_at) on public.pjlite_forum_notifications to authenticated;
create policy pjlite_notification_read on public.pjlite_forum_notifications for select to authenticated using(recipient_id=(select auth.uid()));
create policy pjlite_notification_mark on public.pjlite_forum_notifications for update to authenticated using(recipient_id=(select auth.uid())) with check(recipient_id=(select auth.uid()));
create or replace function public.pjlite_notify_forum_activity() returns trigger language plpgsql security definer set search_path='' as $$
declare actor uuid; recipient uuid; reply uuid; event_kind text;
begin
 if TG_TABLE_NAME='pjlite_forum_replies' then actor:=NEW.author_id;reply:=NEW.id;event_kind:='comment';
 elsif TG_TABLE_NAME='pjlite_forum_recommendations' then actor:=NEW.user_id;event_kind:='like';
 else return NEW; end if;
 select author_id into recipient from public.pjlite_forum_topics where id=NEW.topic_id;
 if recipient is not null and actor is not null and actor<>recipient then
 insert into public.pjlite_forum_notifications(recipient_id,actor_id,topic_id,reply_id,kind) values(recipient,actor,NEW.topic_id,reply,event_kind) on conflict do nothing;
 end if; return NEW;
end; $$;
revoke all on function public.pjlite_notify_forum_activity() from public,anon,authenticated;
create trigger pjlite_notify_reply after insert on public.pjlite_forum_replies for each row execute function public.pjlite_notify_forum_activity();
create trigger pjlite_notify_like after insert on public.pjlite_forum_recommendations for each row execute function public.pjlite_notify_forum_activity();;
