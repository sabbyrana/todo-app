# My To-Do App

A production-ready To-Do application built to learn full-stack development.

## Stack
- **Next.js 15** (App Router) + **React 19** — UI & routing
- **TypeScript** — type safety
- **Tailwind CSS** — styling
- **Supabase** (PostgreSQL + Auth) — database & login
- **Vercel** — hosting

## Features
- Email / password authentication (sign up, log in, log out)
- Create / edit / complete / delete tasks
- Each user only sees **their own** tasks (Row Level Security)
- Responsive, clean UI

## Prerequisites
- Node.js >= 20
- A free [Supabase](https://supabase.com) account
- A [Vercel](https://vercel.com) account (for deploy)

## Local development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a Supabase project, then open **SQL Editor** and run the
   contents of `supabase/migrations/0001_create_todos.sql`.
3. Copy the env template and fill in your values (Supabase → Settings → API):
   ```bash
   cp .env.local.example .env.local
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## Scripts
| Command | What it does |
|---|---|
| `npm run dev` | Start the local dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the code |

## Environment variables
| Variable | Where it goes | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `.env.local` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `.env.local` | Public anon key. Safe to expose **because** Row Level Security protects the data. |

> Never prefix a **secret** (like the service-role key) with `NEXT_PUBLIC_` —
> that would ship it to the browser.

## Deploy (Vercel)
1. Push this repo to GitHub.
2. In Vercel, **Add New Project** → import the repo (Next.js is auto-detected).
3. Add the two `NEXT_PUBLIC_SUPABASE_*` env vars (same values as `.env.local`).
4. Deploy.
5. In Supabase → **Auth → URL Configuration**, add your Vercel URL
   (e.g. `https://your-app.vercel.app`) to **Redirect URLs** and set **Site URL**.

## Project structure
```
app/            Routes & pages (App Router)
components/      Reusable UI (ui/, todo/, auth/, layout/)
lib/            Supabase clients + shared types
hooks/          (reserved for custom hooks)
supabase/       SQL migrations
public/         Static assets
```
