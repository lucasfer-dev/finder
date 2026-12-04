-- Structured applications and private document metadata.
alter table public.radar_records
 add column opportunity_id text check(opportunity_id is null or length(opportunity_id)<=250),
 add column source_url text check(source_url is null or (length(source_url)<=2000 and source_url~'^https?://')),
 add column owner_name text not null default '' check(length(owner_name)<=150),
 add column application_stage text not null default 'identified' check(application_stage in ('identified','analysis','eligibility','selected','preparation','documentation','review','submitted','awaiting_result','approved','rejected','execution','completed','discarded')),
 add column checklist_completed smallint[] not null default '{}' check(cardinality(checklist_completed)<=5 and checklist_completed<@array[0,1,2,3,4]::smallint[]),
 add column storage_path text,
 add constraint radar_document_path check(storage_path is null or (kind='document' and split_part(storage_path,'/',1)=institution_id and length(storage_path)<=700));
create unique index radar_application_unique on public.radar_records(institution_id,opportunity_id) where kind='application' and opportunity_id is not null;
grant update(opportunity_id,source_url,owner_name,application_stage,checklist_completed,storage_path) on public.radar_records to authenticated;
create policy record_agent_stage_insert on public.radar_records as restrictive for insert to authenticated with check((select auth.jwt()->>'client_id') is null or application_stage in ('identified','analysis','eligibility','selected','preparation','documentation','review'));
create policy record_agent_stage_update on public.radar_records as restrictive for update to authenticated using((select auth.jwt()->>'client_id') is null or application_stage in ('identified','analysis','eligibility','selected','preparation','documentation','review')) with check((select auth.jwt()->>'client_id') is null or application_stage in ('identified','analysis','eligibility','selected','preparation','documentation','review'));
alter table public.radar_record_audit add column previous_stage text,add column new_stage text;
create or replace function radar_private.audit_record_change() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.radar_record_audit(institution_id,record_id,actor_id,client_id,operation,previous_status,new_status,previous_stage,new_stage) values(new.institution_id,new.id,auth.uid(),auth.jwt()->>'client_id',tg_op,case when tg_op='UPDATE' then old.status else null end,new.status,case when tg_op='UPDATE' then old.application_stage else null end,new.application_stage);
 return new;
end $$;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('radar-documents','radar-documents',false,10485760,array['application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','image/png','image/jpeg','text/plain']);
create policy radar_document_read on storage.objects for select to authenticated using(bucket_id='radar-documents' and (select auth.jwt()->>'client_id') is null and exists(select 1 from public.radar_members m where m.institution_id=(storage.foldername(name))[1] and m.user_id=(select auth.uid())));
create policy radar_document_upload on storage.objects for insert to authenticated with check(bucket_id='radar-documents' and (select auth.jwt()->>'client_id') is null and radar_private.can_grant_agent((storage.foldername(name))[1],true));
create policy radar_document_cleanup on storage.objects for delete to authenticated using(bucket_id='radar-documents' and (select auth.jwt()->>'client_id') is null and radar_private.can_grant_agent((storage.foldername(name))[1],true));
