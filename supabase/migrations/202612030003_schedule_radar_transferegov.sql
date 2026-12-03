select cron.schedule('radar-transferegov-collector','*/15 * * * *',$job$
select net.http_post(
  url:='https://vkwaqbhqskowhercizwz.supabase.co/functions/v1/radar-transferegov-sync',
  headers:=jsonb_build_object('Content-Type','application/json','x-radar-cron-token',(select decrypted_secret from vault.decrypted_secrets where name='radar_transferegov_cron_token')),
  body:='{}'::jsonb,timeout_milliseconds:=140000
) where not exists(select 1 from public.source_sync_state where source_id='transferegov-discricionarias' and status='complete' and last_succeeded_at > now()-interval '6 hours');
$job$) as job_id;