create table public.radar_access_requests (
 id uuid primary key default gen_random_uuid(),
 institution_id text not null references public.radar_institutions(id),
 requester_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 requester_name text not null check(length(trim(requester_name)) between 1 and 150),
 requester_email text not null default '',
 message text not null default '' check(length(message)<=1000),
 status text not null default 'pending' check(status in ('pending','approved','denied')),
 created_at timestamptz not null default now(),
 decided_at timestamptz,
 decided_by uuid references auth.users(id) on delete set null
);
create unique index radar_access_request_pending on public.radar_access_requests(institution_id,requester_id) where status='pending';
alter table public.radar_access_requests enable row level security;
revoke all on public.radar_access_requests from public,anon,authenticated;
grant select on public.radar_access_requests to authenticated;
grant insert(institution_id,requester_name,message) on public.radar_access_requests to authenticated;
grant all on public.radar_access_requests to service_role;
create function radar_private.is_institution_admin(target_institution text) returns boolean language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and (auth.jwt()->>'client_id') is null and exists(select 1 from public.radar_members where institution_id=target_institution and user_id=auth.uid() and role='admin')
$$;
revoke all on function radar_private.is_institution_admin(text) from public,anon,authenticated;
grant execute on function radar_private.is_institution_admin(text) to authenticated;
create policy access_request_visible on public.radar_access_requests for select to authenticated using((select auth.jwt()->>'client_id') is null and (requester_id=(select auth.uid()) or radar_private.is_institution_admin(institution_id)));
create policy access_request_create on public.radar_access_requests for insert to authenticated with check((select auth.jwt()->>'client_id') is null and requester_id=(select auth.uid()) and status='pending');
create function radar_private.confirm_request_identity() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or new.requester_id<>auth.uid() or auth.jwt()->>'client_id' is not null then raise exception 'Invalid requester';end if;
 select email into new.requester_email from auth.users where id=auth.uid() and email_confirmed_at is not null;
 if coalesce(new.requester_email,'')='' then raise exception 'Confirm your email before requesting access';end if;
 return new;
end $$;
revoke all on function radar_private.confirm_request_identity() from public,anon,authenticated;
create trigger radar_request_identity before insert on public.radar_access_requests for each row execute function radar_private.confirm_request_identity();
create function radar_private.resolve_access_request(request_id uuid,approve boolean,member_role text)
returns boolean language plpgsql security definer set search_path='' as $$
declare req public.radar_access_requests%rowtype;
begin
 select * into req from public.radar_access_requests where id=request_id for update;
 if not found or not radar_private.is_institution_admin(req.institution_id) then raise exception 'Not authorized' using errcode='42501';end if;
 if req.status<>'pending' or member_role not in ('viewer','editor') then raise exception 'Invalid decision';end if;
 if approve then
 insert into public.radar_members(institution_id,user_id,role) values(req.institution_id,req.requester_id,member_role) on conflict do nothing;
 end if;
 update public.radar_access_requests set status=case when approve then 'approved' else 'denied' end,decided_at=now(),decided_by=auth.uid() where id=request_id;
 return true;
end $$;
revoke all on function radar_private.resolve_access_request(uuid,boolean,text) from public,anon,authenticated;
grant execute on function radar_private.resolve_access_request(uuid,boolean,text) to authenticated;
create function public.radar_resolve_access(request_id uuid,approve boolean,member_role text) returns boolean language sql security invoker set search_path='' as $$select radar_private.resolve_access_request(request_id,approve,member_role)$$;
revoke all on function public.radar_resolve_access(uuid,boolean,text) from public,anon,authenticated;
grant execute on function public.radar_resolve_access(uuid,boolean,text) to authenticated;
