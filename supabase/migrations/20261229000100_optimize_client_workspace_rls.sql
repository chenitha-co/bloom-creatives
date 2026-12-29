begin;
create index if not exists client_projects_client_id_idx on public.client_projects(client_id);
create index if not exists project_files_project_id_idx on public.project_files(project_id);
create index if not exists project_invoices_project_id_idx on public.project_invoices(project_id);
create index if not exists project_updates_project_id_idx on public.project_updates(project_id);

drop policy if exists "admin manages client profiles" on public.client_profiles;
create policy "admin inserts client profiles" on public.client_profiles for insert to authenticated with check ((select public.is_bloom_admin()));
create policy "admin updates client profiles" on public.client_profiles for update to authenticated using ((select public.is_bloom_admin())) with check ((select public.is_bloom_admin()));
create policy "admin deletes client profiles" on public.client_profiles for delete to authenticated using ((select public.is_bloom_admin()));

drop policy if exists "admin manages projects" on public.client_projects;
create policy "admin inserts projects" on public.client_projects for insert to authenticated with check ((select public.is_bloom_admin()));
create policy "admin updates projects" on public.client_projects for update to authenticated using ((select public.is_bloom_admin())) with check ((select public.is_bloom_admin()));
create policy "admin deletes projects" on public.client_projects for delete to authenticated using ((select public.is_bloom_admin()));

drop policy if exists "admin manages project files" on public.project_files;
create policy "admin inserts project files" on public.project_files for insert to authenticated with check ((select public.is_bloom_admin()));
create policy "admin updates project files" on public.project_files for update to authenticated using ((select public.is_bloom_admin())) with check ((select public.is_bloom_admin()));
create policy "admin deletes project files" on public.project_files for delete to authenticated using ((select public.is_bloom_admin()));

drop policy if exists "admin manages invoices" on public.project_invoices;
create policy "admin inserts invoices" on public.project_invoices for insert to authenticated with check ((select public.is_bloom_admin()));
create policy "admin updates invoices" on public.project_invoices for update to authenticated using ((select public.is_bloom_admin())) with check ((select public.is_bloom_admin()));
create policy "admin deletes invoices" on public.project_invoices for delete to authenticated using ((select public.is_bloom_admin()));

drop policy if exists "Allowed partners can add memories" on public.memories_uploads;
create policy "Allowed partners can add memories" on public.memories_uploads for insert to authenticated with check (
 lower(coalesce((select auth.jwt()) ->> 'email', '')) = any (array['raveenagunawardhana2007@gmail.com', 'chenithakodithuwakku000@gmail.com'])
 and uploaded_by = lower(coalesce((select auth.jwt()) ->> 'email', ''))
);
drop policy if exists "Allowed partners can delete memories" on public.memories_uploads;
create policy "Allowed partners can delete memories" on public.memories_uploads for delete to authenticated using (
 lower(coalesce((select auth.jwt()) ->> 'email', '')) = any (array['raveenagunawardhana2007@gmail.com', 'chenithakodithuwakku000@gmail.com'])
);
drop policy if exists "Allowed partners can edit memories" on public.memories_uploads;
create policy "Allowed partners can edit memories" on public.memories_uploads for update to authenticated
 using (lower(coalesce((select auth.jwt()) ->> 'email', '')) = any (array['raveenagunawardhana2007@gmail.com', 'chenithakodithuwakku000@gmail.com']))
 with check (lower(coalesce((select auth.jwt()) ->> 'email', '')) = any (array['raveenagunawardhana2007@gmail.com', 'chenithakodithuwakku000@gmail.com']));
commit;
