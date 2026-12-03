-- OAuth grants are separate from account roles. An agent never inherits every institution automatically.
create table public.radar_agent_grants (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 client_id uuid not null,
 institution_id text not null references public.radar_institutions(id) on delete cascade,
 can_write boolean not null default false,
 expires_at timestamptz not null default now()+interval '30 days',
 created_at timestamptz not null default now(),
 primary key(user_id,client_id,institution_id)
);
alter table public.radar_agent_grants enable row level security;
revoke all on public.radar_agent_grants from public,anon,authenticated;
grant select,insert,delete on public.radar_agent_grants to authenticated;
grant update(can_write,expires_at) on public.radar_agent_grants to authenticated;
grant all on public.radar_agent_grants to service_role;
create policy grant_read on public.radar_agent_grants for select to authenticated using(user_id=(select auth.uid()) and ((select auth.jwt()->>'client_id') is null or client_id::text=(select auth.jwt()->>'client_id')));
create policy grant_insert on public.radar_agent_grants for insert to authenticated with check(user_id=(select auth.uid()) and (select auth.jwt()->>'client_id') is null and expires_at>now() and expires_at<=now()+interval '30 days' and exists(select 1 from public.radar_members m where m.institution_id=radar_agent_grants.institution_id and m.user_id=(select auth.uid()) and (not radar_agent_grants.can_write or m.role in ('editor','admin'))));
create policy grant_update on public.radar_agent_grants for update to authenticated using(user_id=(select auth.uid()) and (select auth.jwt()->>'client_id') is null) with check(user_id=(select auth.uid()) and (select auth.jwt()->>'client_id') is null and expires_at>now() and expires_at<=now()+interval '30 days' and exists(select 1 from public.radar_members m where m.institution_id=radar_agent_grants.institution_id and m.user_id=(select auth.uid()) and (not radar_agent_grants.can_write or m.role in ('editor','admin'))));
create policy grant_revoke on public.radar_agent_grants for delete to authenticated using(user_id=(select auth.uid()) and (select auth.jwt()->>'client_id') is null);
create policy member_agent_scope on public.radar_members as restrictive for select to authenticated using((select auth.jwt()->>'client_id') is null or exists(select 1 from public.radar_agent_grants g where g.user_id=radar_members.user_id and g.institution_id=radar_members.institution_id and g.client_id::text=(select auth.jwt()->>'client_id') and g.expires_at>now()));
create policy record_agent_read on public.radar_records as restrictive for select to authenticated using((select auth.jwt()->>'client_id') is null or (kind<>'document' and exists(select 1 from public.radar_agent_grants g where g.user_id=(select auth.uid()) and g.institution_id=radar_records.institution_id and g.client_id::text=(select auth.jwt()->>'client_id') and g.expires_at>now())));
create policy record_agent_insert on public.radar_records as restrictive for insert to authenticated with check((select auth.jwt()->>'client_id') is null or (kind<>'document' and status in ('pending','active','review') and exists(select 1 from public.radar_agent_grants g where g.user_id=(select auth.uid()) and g.institution_id=radar_records.institution_id and g.client_id::text=(select auth.jwt()->>'client_id') and g.can_write and g.expires_at>now())));
create policy record_agent_update on public.radar_records as restrictive for update to authenticated using((select auth.jwt()->>'client_id') is null or (kind<>'document' and status in ('pending','active','review') and exists(select 1 from public.radar_agent_grants g where g.user_id=(select auth.uid()) and g.institution_id=radar_records.institution_id and g.client_id::text=(select auth.jwt()->>'client_id') and g.can_write and g.expires_at>now()))) with check((select auth.jwt()->>'client_id') is null or (kind<>'document' and status in ('pending','active','review') and exists(select 1 from public.radar_agent_grants g where g.user_id=(select auth.uid()) and g.institution_id=radar_records.institution_id and g.client_id::text=(select auth.jwt()->>'client_id') and g.can_write and g.expires_at>now())));
create table public.radar_record_audit (
 id uuid primary key default gen_random_uuid(),
 institution_id text not null references public.radar_institutions(id),
 record_id uuid not null,
 actor_id uuid,
 client_id text,
 operation text not null check(operation in ('INSERT','UPDATE')),
 previous_status text,
 new_status text not null,
 created_at timestamptz not null default now()
);
create index radar_record_audit_institution on public.radar_record_audit(institution_id,created_at desc);
alter table public.radar_record_audit enable row level security;
revoke all on public.radar_record_audit from public,anon,authenticated;
grant select on public.radar_record_audit to authenticated;
grant all on public.radar_record_audit to service_role;
create policy audit_member_read on public.radar_record_audit for select to authenticated using((select auth.jwt()->>'client_id') is null and exists(select 1 from public.radar_members m where m.institution_id=radar_record_audit.institution_id and m.user_id=(select auth.uid())));
create schema if not exists radar_private;
revoke all on schema radar_private from public,anon,authenticated;
create function radar_private.audit_record_change() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.radar_record_audit(institution_id,record_id,actor_id,client_id,operation,previous_status,new_status) values(new.institution_id,new.id,auth.uid(),auth.jwt()->>'client_id',tg_op,case when tg_op='UPDATE' then old.status else null end,new.status);
 return new;
end $$;
revoke all on function radar_private.audit_record_change() from public,anon,authenticated;
create trigger radar_record_audit_trigger after insert or update on public.radar_records for each row execute function radar_private.audit_record_change();
