-- Run this once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists public.fern_docs (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null,
  t bigint not null,
  p text not null,
  primary key (user_id, id)
);
alter table public.fern_docs enable row level security;
create policy "own rows: read"   on public.fern_docs for select using (auth.uid() = user_id);
create policy "own rows: add"    on public.fern_docs for insert with check (auth.uid() = user_id);
create policy "own rows: change" on public.fern_docs for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own rows: remove" on public.fern_docs for delete using (auth.uid() = user_id);
alter publication supabase_realtime add table public.fern_docs;
