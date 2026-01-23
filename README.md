# Polls Project (Django)

## Local run

1. Create a virtual env and install deps:
   - `python -m venv .venv`
   - `./.venv/Scripts/pip install -r requirements.txt` (Windows)
2. Create `.env` from `.env.example`.
3. Run migrations:
   - `python manage.py migrate`
4. Start server:
   - `python manage.py runserver`

## Supabase (Postgres)

- Create a Supabase project → Settings → Database → Connection string.
- Set `DATABASE_URL` (include `?sslmode=require`).
- Run migrations against Supabase from your machine:
  - `python manage.py migrate`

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
