-- Run once in Supabase SQL Editor before deployment. No existing data is changed.
create table if not exists public.studio_home_curation (
 id integer primary key check (id=1),
 settings jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.studio_home_curation enable row level security;
revoke all on public.studio_home_curation from anon, authenticated;
grant select,insert,update on public.studio_home_curation to service_role;
insert into public.studio_home_curation(id) values(1) on conflict do nothing;
create or replace function public.homepage_trending()
returns table(movie_id text, readers bigint)
language sql stable security invoker set search_path = public as $$
 select e.movie_id::text, count(distinct e.visitor_id) as readers
 from public.studio_events e
 where e.kind='movie_view' and e.created_at >= now()-interval '7 days'
 and e.visitor_id is not null and e.movie_id is not null
 group by e.movie_id having count(distinct e.visitor_id)>=3
 order by readers desc, e.movie_id limit 100;
$$;
revoke all on function public.homepage_trending() from public, anon, authenticated;
grant execute on function public.homepage_trending() to service_role;
