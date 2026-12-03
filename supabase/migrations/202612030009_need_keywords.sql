alter table public.radar_records add column keywords text not null default '' check(length(keywords)<=500);
grant update(keywords) on public.radar_records to authenticated;
