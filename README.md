# Polls Project (Django)

## Local run

1. Create a virtual env and install deps:
   - `python -m venv .venv`
   - `./.venv/Scripts/pip install -r requirements.txt` (Windows)
2. Create `.env` from `.env.example`.
3. Run migrations:
   - Recommended (ensures correct venv): `powershell -ExecutionPolicy Bypass -File ./scripts/manage.ps1 migrate`
   - Or directly: `D:/jay_pro/.venv/Scripts/python.exe manage.py migrate`
4. Start server:
   - `powershell -ExecutionPolicy Bypass -File ./scripts/manage.ps1 runserver`

## Supabase (Postgres)

- Create a Supabase project → Settings → Database → Connection string.
- Set `DATABASE_URL` (include `?sslmode=require`).
- Run migrations against Supabase from your machine:
   - Recommended: `powershell -ExecutionPolicy Bypass -File ./scripts/manage.ps1 migrate`

### Security (rotate leaked keys)

If you shared keys publicly (chat, GitHub, etc.), rotate them in Supabase:

- Supabase Dashboard → Project Settings → API:
   - Regenerate/roll the JWT secret (this regenerates anon/service role keys)
   - Update your environment variables (`SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` if you use it)
- If you shared the DB password, also reset it:
   - Project Settings → Database → Reset database password
   - Update `DATABASE_URL` (or `SUPABASE_DB_PASSWORD`)

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import into Vercel.
3. Set Environment Variables in Vercel:
   - `SECRET_KEY`
   - `DEBUG=0`
   - `ALLOWED_HOSTS=.vercel.app,your-project.vercel.app`
   - `CSRF_TRUSTED_ORIGINS=https://your-project.vercel.app`
   - `DATABASE_URL` (Supabase)
4. In Vercel project settings, set **Build Command**:
   - `python manage.py collectstatic --noinput`

Then deploy.
