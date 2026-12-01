create table if not exists public.newsletter_lifecycle (
 email text not null,
 list_id bigint not null,
 event text not null check (event in ('requested','accepted','unsubscribed')),
 occurred_at timestamptz not null,
 primary key(email,list_id,event,occurred_at)
);
alter table public.newsletter_lifecycle enable row level security;
revoke all on public.newsletter_lifecycle from anon, authenticated;
grant select, insert on public.newsletter_lifecycle to service_role;
