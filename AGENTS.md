# Passion to Profession

Employment platform for India. Next.js 15 (App Router), TypeScript, Tailwind 4, Supabase. See README.md.

## Current state
Stage 1 is written but has never been installed, built or run. The SQL is untested.
First task: `npm install`, `npm run typecheck`, `npm run build`, and fix all errors. Then test the SQL and RLS on a development Supabase project.

## Rules
- Never put the Supabase service-role key in the app.
- Never trust user metadata for authorization; roles live in `user_roles`.
- Every new table or write path needs RLS and column grants.
- All interface text goes in `src/lib/i18n.ts` in English, Telugu and Hindi.
- Schema changes go in new files in `supabase/migrations/`.
- Label demo features clearly. No empty buttons.

## Next, one module at a time
1. Freelancing and business listings (screens)
2. Farmer Connect and women's opportunities
3. Admin dashboard and per-category dashboards
4. Courses, progress, messaging, notifications
5. Resume upload with type and size checks, saved jobs
6. AI matching behind a server-side module, with a reason for each recommendation
