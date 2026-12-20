-- Passion to Profession - Initial Schema & RLS Migration
-- Safe to run once on a fresh Supabase project in the SQL Editor.

-- 1. Core user profiles & roles
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  category text not null default 'student'
    check (category in (
      'student',
      'women',
      'farmer',
      'graduate',
      'unemployed',
      'freelancer',
      'skilled',
      'entrepreneur'
    )),
  language text not null default 'en'
    check (language in ('en', 'te', 'hi')),
  bio text,
  suspended boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null check (role in ('employer', 'admin')),
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

-- 2. Skills & interests
create table public.skills (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

create table public.interests (like public.skills including all);
alter table public.interests
  add constraint interests_user_id_fkey
  foreign key (user_id) references public.profiles (id) on delete cascade;

-- 3. Jobs & applications
create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  title text not null check (length(title) between 3 and 120),
  description text not null check (length(description) <= 4000),
  location text,
  salary text,
  skills text,
  status text not null default 'open' check (status in ('open', 'closed')),
  created_at timestamptz not null default now()
);

create table public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs (id) on delete cascade,
  applicant_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  cover_note text check (length(cover_note) <= 2000),
  status text not null default 'applied'
    check (status in ('applied', 'shortlisted', 'rejected', 'hired')),
  created_at timestamptz not null default now(),
  unique (job_id, applicant_id)
);

-- 4. Freelance services, businesses, products, and farmer listings
create table public.service_listings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  title text not null,
  description text,
  price numeric check (price >= 0),
  created_at timestamptz not null default now()
);

create table public.business_profiles (like public.service_listings including all);
alter table public.business_profiles
  add constraint business_profiles_owner_id_fkey
  foreign key (owner_id) references public.profiles (id) on delete cascade;

create table public.farmer_listings (like public.service_listings including all);
alter table public.farmer_listings
  add constraint farmer_listings_owner_id_fkey
  foreign key (owner_id) references public.profiles (id) on delete cascade;

create table public.products (
  like public.service_listings including all,
  business_id uuid not null references public.business_profiles (id) on delete cascade
);
alter table public.products
  add constraint products_owner_id_fkey
  foreign key (owner_id) references public.profiles (id) on delete cascade;

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.service_listings (id) on delete cascade,
  client_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  provider_id uuid not null references public.profiles (id) on delete cascade,
  brief text not null,
  budget numeric check (budget >= 0),
  status text not null default 'requested'
    check (status in ('requested', 'accepted', 'completed', 'declined')),
  created_at timestamptz not null default now()
);

-- 5. Learning, messaging, reviews, moderation & notifications
create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  language text not null default 'en' check (language in ('en', 'te', 'hi')),
  created_at timestamptz not null default now()
);

create table public.learning_progress (
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete cascade,
  percent int not null default 0 check (percent between 0 and 100),
  created_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  a uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  b uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  check (a <> b)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  body text not null check (length(body) <= 2000),
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  reviewer_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  reviewee_id uuid not null references public.profiles (id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique (project_id, reviewer_id)
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  target_type text not null,
  target_id uuid not null,
  reason text not null,
  status text not null default 'open'
    check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Indexes
create index jobs_owner_id_idx on public.jobs (owner_id);
create index jobs_status_created_at_idx on public.jobs (status, created_at desc);
create index job_applications_applicant_id_idx on public.job_applications (applicant_id);
create index service_listings_owner_id_idx on public.service_listings (owner_id);
create index business_profiles_owner_id_idx on public.business_profiles (owner_id);
create index farmer_listings_owner_id_idx on public.farmer_listings (owner_id);
create index products_business_id_idx on public.products (business_id);
create index projects_client_id_idx on public.projects (client_id);
create index projects_provider_id_idx on public.projects (provider_id);
create index conversations_a_idx on public.conversations (a);
create index conversations_b_idx on public.conversations (b);
create index messages_conversation_created_idx on public.messages (conversation_id, created_at);
create index notifications_user_id_idx on public.notifications (user_id);
create index skills_user_id_idx on public.skills (user_id);
create index interests_user_id_idx on public.interests (user_id);

-- 7. Security helper functions & signup trigger
create or replace function public.has_role(r text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = r
  );
$$;

create or replace function public.is_active()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and not suspended
  );
$$;

create or replace function public.admin_set_suspended(uid uuid, val boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.has_role('admin') then
    raise exception 'forbidden';
  end if;
  update public.profiles set suspended = val where id = uid;
end;
$$;

-- Securely grant or revoke 'employer' / 'admin' roles (admin-only RPC or SQL Editor).
create or replace function public.admin_set_role(
  target_user_id uuid,
  target_role text,
  enable boolean default true
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.has_role('admin') then
    raise exception 'forbidden';
  end if;
  if target_role not in ('employer', 'admin') then
    raise exception 'invalid role';
  end if;

  if enable then
    insert into public.user_roles (user_id, role)
    values (target_user_id, target_role)
    on conflict (user_id, role) do nothing;
  else
    delete from public.user_roles
    where user_id = target_user_id and role = target_role;
  end if;
end;
$$;

revoke all on function public.has_role(text) from public;
grant execute on function public.has_role(text) to authenticated;

revoke all on function public.is_active() from public;
grant execute on function public.is_active() to authenticated;

revoke all on function public.admin_set_suspended(uuid, boolean) from public;
grant execute on function public.admin_set_suspended(uuid, boolean) to authenticated;

revoke all on function public.admin_set_role(uuid, text, boolean) from public;
grant execute on function public.admin_set_role(uuid, text, boolean) to authenticated;

-- Automatically create a profile on signup, saving the selected registration category.
-- Never trusts signup metadata for roles; roles are only granted via admin_set_role or SQL Editor.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  c text := lower(trim(coalesce(new.raw_user_meta_data->>'category', '')));
  l text := lower(trim(coalesce(new.raw_user_meta_data->>'language', '')));
begin
  if c not in (
    'student',
    'women',
    'farmer',
    'graduate',
    'unemployed',
    'freelancer',
    'skilled',
    'entrepreneur'
  ) then
    c := 'student';
  end if;

  if l not in ('en', 'te', 'hi') then
    l := 'en';
  end if;

  insert into public.profiles (id, full_name, category, language)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data->>'full_name', ''), 80),
    c,
    l
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_signup on auth.users;
create trigger on_signup
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 8. Row Level Security (RLS)
do $$
declare
  t text;
begin
  foreach t in array array[
    'profiles',
    'user_roles',
    'skills',
    'interests',
    'jobs',
    'job_applications',
    'service_listings',
    'projects',
    'business_profiles',
    'products',
    'farmer_listings',
    'courses',
    'learning_progress',
    'conversations',
    'messages',
    'reviews',
    'reports',
    'notifications'
  ] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;

  foreach t in array array['skills', 'interests', 'learning_progress'] loop
    execute format(
      'create policy own on public.%I using (user_id = auth.uid()) with check (user_id = auth.uid() and public.is_active())',
      t
    );
  end loop;

  foreach t in array array['service_listings', 'business_profiles', 'farmer_listings'] loop
    execute format('create policy read on public.%I for select using (true)', t);
    execute format(
      'create policy own on public.%I using (owner_id = auth.uid()) with check (owner_id = auth.uid() and public.is_active())',
      t
    );
  end loop;
end $$;

create policy read on public.products for select using (true);
create policy own on public.products
  using (owner_id = auth.uid())
  with check (
    owner_id = auth.uid()
    and public.is_active()
    and exists (
      select 1 from public.business_profiles b
      where b.id = business_id and b.owner_id = auth.uid()
    )
  );

create policy read on public.profiles for select using (
  id = auth.uid()
  or public.has_role('admin')
  or exists (
    select 1
    from public.job_applications x
    join public.jobs j on j.id = x.job_id
    where x.applicant_id = profiles.id and j.owner_id = auth.uid()
  )
);
create policy upd on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid() and public.is_active());

-- Normal users can read their own roles; only admins can inspect all roles.
-- No INSERT/UPDATE/DELETE policies exist on user_roles so users cannot self-promote.
create policy read on public.user_roles for select
  using (user_id = auth.uid() or public.has_role('admin'));

create policy read on public.jobs for select
  using (status = 'open' or owner_id = auth.uid() or public.has_role('admin'));
create policy ins on public.jobs for insert
  with check (owner_id = auth.uid() and public.has_role('employer') and public.is_active());
create policy upd on public.jobs for update
  using (owner_id = auth.uid() or public.has_role('admin'))
  with check ((owner_id = auth.uid() and public.is_active()) or public.has_role('admin'));

create policy read on public.job_applications for select using (
  applicant_id = auth.uid()
  or exists (
    select 1 from public.jobs j
    where j.id = job_id and j.owner_id = auth.uid()
  )
);
create policy ins on public.job_applications for insert with check (
  applicant_id = auth.uid()
  and public.is_active()
  and exists (
    select 1 from public.jobs j
    where j.id = job_id and j.status = 'open'
  )
);
create policy upd on public.job_applications for update
  using (
    exists (
      select 1 from public.jobs j
      where j.id = job_id and j.owner_id = auth.uid()
    )
  )
  with check (
    public.is_active()
    and exists (
      select 1 from public.jobs j
      where j.id = job_id and j.owner_id = auth.uid()
    )
  );

create policy read on public.projects for select
  using (auth.uid() in (client_id, provider_id));
create policy ins on public.projects for insert with check (
  client_id = auth.uid()
  and public.is_active()
  and provider_id <> client_id
  and exists (
    select 1 from public.service_listings s
    where s.id = listing_id and s.owner_id = provider_id
  )
);
create policy upd on public.projects for update
  using (provider_id = auth.uid())
  with check (provider_id = auth.uid() and public.is_active());

create policy read on public.courses for select using (true);
create policy adm on public.courses
  using (public.has_role('admin'))
  with check (public.has_role('admin'));

create policy read on public.conversations for select
  using (auth.uid() in (a, b));
create policy ins on public.conversations for insert
  with check (a = auth.uid() and a <> b and public.is_active());

create policy read on public.messages for select using (
  exists (
    select 1 from public.conversations c
    where c.id = conversation_id and auth.uid() in (c.a, c.b)
  )
);
create policy ins on public.messages for insert with check (
  sender_id = auth.uid()
  and public.is_active()
  and exists (
    select 1 from public.conversations c
    where c.id = conversation_id and auth.uid() in (c.a, c.b)
  )
);

create policy read on public.reviews for select using (true);
create policy ins on public.reviews for insert with check (
  reviewer_id = auth.uid()
  and public.is_active()
  and exists (
    select 1 from public.projects p
    where p.id = project_id
      and p.status = 'completed'
      and p.client_id = auth.uid()
      and p.provider_id = reviewee_id
  )
);

create policy ins on public.reports for insert
  with check (reporter_id = auth.uid() and public.is_active());
create policy read on public.reports for select
  using (reporter_id = auth.uid() or public.has_role('admin'));
create policy upd on public.reports for update
  using (public.has_role('admin'))
  with check (public.has_role('admin'));

create policy read on public.notifications for select
  using (user_id = auth.uid());
create policy upd on public.notifications for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- 9. Column-level privileges (defense in depth)
revoke insert, update, delete on public.user_roles from anon, authenticated;
revoke insert, update, delete on public.profiles from anon, authenticated;
revoke insert, update, delete on public.notifications from anon, authenticated;

revoke insert, update on public.jobs from anon, authenticated;
grant insert (title, description, location, salary, skills, status) on public.jobs to authenticated;
grant update (title, description, location, salary, skills, status) on public.jobs to authenticated;

revoke insert, update on public.job_applications, public.projects, public.reports, public.reviews from anon, authenticated;
grant insert (job_id, cover_note) on public.job_applications to authenticated;
grant insert (listing_id, provider_id, brief, budget) on public.projects to authenticated;
grant insert (target_type, target_id, reason) on public.reports to authenticated;
grant insert (project_id, reviewee_id, rating, comment) on public.reviews to authenticated;
grant update (status) on public.job_applications, public.projects, public.reports to authenticated;

grant update (full_name, category, language, bio) on public.profiles to authenticated;
grant update (is_read) on public.notifications to authenticated;
