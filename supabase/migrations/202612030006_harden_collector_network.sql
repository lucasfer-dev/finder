-- Keep pg_net request headers and responses internal to the collector.
revoke all on schema net from public,anon,authenticated;
revoke all on all tables in schema net from public,anon,authenticated;
revoke all on all sequences in schema net from public,anon,authenticated;
revoke execute on all functions in schema net from public,anon,authenticated;
do $rotate$
declare secret_value text:=encode(extensions.gen_random_bytes(32),'hex'); secret_id uuid;
begin
 select id into strict secret_id from vault.decrypted_secrets where name='radar_transferegov_cron_token';
 perform vault.update_secret(secret_id,secret_value);
 update public.radar_sync_credentials set token_hash=encode(extensions.digest(secret_value,'sha256'),'hex') where id='transferegov';
end $rotate$;
