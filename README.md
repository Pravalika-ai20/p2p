# Passion to Profession (stage 1)

## Run
1. Node 20+. `npm install`
2. Create a Supabase project. Run `supabase/migrations/001_init.sql` once in the SQL editor.
3. `cp .env.example .env.local` and add the project URL and anon key (never the service-role key).
4. In Supabase Auth URL settings, set the Site URL and allow `http://localhost:3000/**`.
5. `npm run dev`. Without keys the app runs in demo mode.

## Make an employer or admin (SQL editor)
`insert into user_roles(user_id,role) select id,'employer' from auth.users where email='you@example.com';`

## Test
`npm run typecheck && npm run build`, then by hand: register, confirm email, log in, post a job as employer,
apply as a second user, check both dashboards, switch languages. Try posting a job without the role (must fail).

## Deploy
Import into Vercel, set the three variables (SITE_URL = live URL), add that URL in Supabase Auth.

## Status
Working: auth and password reset, 3-language UI, job post/search/apply, applicant list.
Demo: rule-based Passion Finder, sample jobs without Supabase.
Database only (no screens yet): freelancing, businesses, farmers, courses, messaging, reviews, reports, notifications.
Not started: admin dashboard, separate dashboards per category, resume upload, saved jobs, AI service.
Have a native speaker review the Telugu and Hindi text. Job content is shown as written, not translated.
