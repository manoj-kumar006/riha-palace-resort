# Riha Palace Admin Authentication

## Authentication architecture

- Authentication provider: Supabase Auth
- Primary Admin: `mk8928644@gmail.com`
- Public website remains unchanged
- Dashboard: `/admin`
- Login: `/admin/login`
- Session validation: browser Supabase session plus Vercel `/api/admin/session`

## Local environment variables

Copy `.env.example` to `.env.local`, then enter the Supabase project URL and anon key:

```text
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
VITE_ADMIN_EMAIL=mk8928644@gmail.com
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
ADMIN_EMAIL=mk8928644@gmail.com
```

Do not add `SUPABASE_SERVICE_ROLE_KEY` or any secret key to frontend environment variables.

## Create the Supabase account

1. Open Supabase Dashboard → Authentication → Users.
2. Add user `mk8928644@gmail.com`.
3. Set a strong password yourself or send an invitation link.
4. In Authentication settings, enable email confirmation.
5. Complete email verification before login.
6. Do not use client registration to create or change admin users.

## Supabase SQL setup

Run `supabase/migrations/20261202_admin_auth.sql` in the Supabase SQL Editor. It:

- Creates `public.resort_content`.
- Enables RLS.
- Allows public read access.
- Allows only the authenticated email `mk8928644@gmail.com` to modify it.

No role column or client-controlled flag grants admin access.

## Vercel environment variables

Configure these in Vercel Project Settings → Environment Variables:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_ADMIN_EMAIL=mk8928644@gmail.com`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `ADMIN_EMAIL=mk8928644@gmail.com`

Redeploy after adding variables.

## Login

1. Open `/admin/login`.
2. Enter `mk8928644@gmail.com`.
3. Enter the password created in Supabase.
4. Complete email verification.
5. A verified, matching account opens `/admin`.

## Authorization behavior

- A different email cannot submit the login form as admin.
- Supabase account logout and invalid sessions are redirected to login.
- The Vercel API validates the access token and exact admin email.
- RLS protects database writes independently of frontend routing.
