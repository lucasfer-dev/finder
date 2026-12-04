create extension if not exists pg_cron;
create extension if not exists pg_net;
create table public.radar_sync_credentials (
  id text primary key check(id='transferegov'),
  token_hash text not null check(length(token_hash)=64)
);
alter table public.radar_sync_credentials enable row level security;
revoke all on public.radar_sync_credentials from public, anon, authenticated;
grant select on public.radar_sync_credentials to service_role;
do $setup$
declare secret_value text := encode(extensions.gen_random_bytes(32),'hex');
begin
  perform vault.create_secret(secret_value,'radar_transferegov_cron_token','Internal Radar collector credential');
  insert into public.radar_sync_credentials(id,token_hash) values ('transferegov',encode(extensions.digest(secret_value,'sha256'),'hex'));
end $setup$;
