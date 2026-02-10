-- Create conversations table
create table public.conversations (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.projects on delete cascade not null,
  page_id uuid references public.pages on delete set null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.conversations enable row level security;

-- Policies (through project ownership)
create policy "Users can view conversations of own projects"
  on public.conversations for select
  using (
    exists (
      select 1 from public.projects
      where projects.id = conversations.project_id
      and projects.user_id = auth.uid()
    )
  );

create policy "Users can create conversations in own projects"
  on public.conversations for insert
  with check (
    exists (
      select 1 from public.projects
      where projects.id = conversations.project_id
      and projects.user_id = auth.uid()
    )
  );

-- Index
create index conversations_project_id_idx on public.conversations (project_id);
create index conversations_page_id_idx on public.conversations (page_id);
