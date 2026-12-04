-- Break the policy dependency cycle while checking only the requesting user's membership.
create function radar_private.can_grant_agent(target_institution text, needs_write boolean)
returns boolean language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and (auth.jwt()->>'client_id') is null
 and exists(select 1 from public.radar_members m where m.institution_id=target_institution and m.user_id=auth.uid() and (not needs_write or m.role in ('editor','admin')))
$$;
revoke all on function radar_private.can_grant_agent(text,boolean) from public,anon,authenticated;
grant usage on schema radar_private to authenticated;
grant execute on function radar_private.can_grant_agent(text,boolean) to authenticated;
alter policy grant_insert on public.radar_agent_grants with check(user_id=(select auth.uid()) and (select auth.jwt()->>'client_id') is null and expires_at>now() and expires_at<=now()+interval '30 days' and radar_private.can_grant_agent(institution_id,can_write));
alter policy grant_update on public.radar_agent_grants with check(user_id=(select auth.uid()) and (select auth.jwt()->>'client_id') is null and expires_at>now() and expires_at<=now()+interval '30 days' and radar_private.can_grant_agent(institution_id,can_write));
