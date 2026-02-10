-- Create page type enum
create type public.page_type as enum (
  'home', 'about', 'contact', 'blog', 'blog-post',
  'portfolio', 'services', 'pricing', 'faq',
  'testimonials', 'team', 'gallery', 'landing', 'custom'
);

-- Create pages table
create table public.pages (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.projects on delete cascade not null,
  name text not null,
  slug text not null,
  page_type public.page_type not null default 'custom',
  html_content text,
  css_content text,
  is_homepage boolean default false not null,
  sort_order integer default 0 not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,
  unique (project_id, slug)
);

-- Enable RLS
alter table public.pages enable row level security;

-- Policies (through project ownership)
create policy "Users can view pages of own projects"
  on public.pages for select
  using (
    exists (
      select 1 from public.projects
      where projects.id = pages.project_id
      and projects.user_id = auth.uid()
    )
  );

create policy "Users can create pages in own projects"
  on public.pages for insert
  with check (
    exists (
      select 1 from public.projects
      where projects.id = pages.project_id
      and projects.user_id = auth.uid()
    )
  );

create policy "Users can update pages in own projects"
  on public.pages for update
  using (
    exists (
      select 1 from public.projects
      where projects.id = pages.project_id
      and projects.user_id = auth.uid()
    )
  );

create policy "Users can delete pages in own projects"
  on public.pages for delete
  using (
    exists (
      select 1 from public.projects
      where projects.id = pages.project_id
      and projects.user_id = auth.uid()
    )
  );

-- Index
create index pages_project_id_idx on public.pages (project_id);
