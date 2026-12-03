create table if not exists public.radar_sync_tickets (token_hash text primary key, expires_at timestamptz not null);
alter table public.radar_sync_tickets enable row level security;
revoke all on public.radar_sync_tickets from public,anon,authenticated;
grant select,delete on public.radar_sync_tickets to service_role;
create or replace function radar_private.enqueue_transferegov_sync() returns bigint
language plpgsql set search_path='' as $$
declare token text; request_id bigint;
begin
 if exists(select 1 from public.source_sync_state where source_id='transferegov-discricionarias' and status='complete' and last_succeeded_at>now()-interval '6 hours') then return null; end if;
 delete from public.radar_sync_tickets where expires_at<=now();
 token:=encode(extensions.gen_random_bytes(32),'hex');
 insert into public.radar_sync_tickets(token_hash,expires_at) values(encode(extensions.digest(token,'sha256'),'hex'),now()+interval '2 minutes');
 select net.http_post(url:='https://vkwaqbhqskowhercizwz.supabase.co/functions/v1/radar-transferegov-sync',headers:=jsonb_build_object('Content-Type','application/json','x-radar-cron-token',token),body:='{}'::jsonb,timeout_milliseconds:=140000) into request_id;
 return request_id;
end;$$;
revoke all on function radar_private.enqueue_transferegov_sync() from public,anon,authenticated;
select cron.schedule('radar-transferegov-collector','*/15 * * * *','select radar_private.enqueue_transferegov_sync();');
