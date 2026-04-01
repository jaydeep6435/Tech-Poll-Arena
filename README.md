# Tech Poll Arena

An interactive Django polling app with stylish UI, live vote updates, and Supabase-ready Postgres support.

---

## Jump In

- [Quick Start (Windows)](#quick-start-windows)
- [Run Modes](#run-modes)
- [Supabase Setup](#supabase-setup)
- [Environment Variables](#environment-variables)
- [Screenshots](#screenshots)
- [Architecture Diagram](#architecture-diagram)
- [Deploy to Vercel](#deploy-to-vercel)
- [Troubleshooting](#troubleshooting)

---

## Quick Start (Windows)

### 1) Create environment and install dependencies

```powershell
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
```

### 2) Configure environment variables

Create or update `.env` in project root.

### 3) Apply migrations

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\manage.ps1 migrate
```

### 4) Start development server

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\manage.ps1 runserver
```

App URL:

```text
http://127.0.0.1:8000/
```

---

## Run Modes

| Mode | Database | Best For |
|---|---|---|
| Local Fast Mode | SQLite | UI and feature development |
| Cloud Mode | Supabase Postgres | Real deployment testing |

---

## Supabase Setup

1. Open Supabase project.
2. Go to Database -> Connect.
3. Copy the Connection Pooling URI exactly.
4. Put it in `.env` as `DATABASE_URL`.

Recommended format:

```text
postgresql://postgres.<project-ref>:<password>@aws-<region>.pooler.supabase.com:5432/postgres?sslmode=require
```

Then run:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\manage.ps1 migrate
```

---

## Environment Variables

Required:

- `SECRET_KEY`
- `DEBUG`
- `ALLOWED_HOSTS`
- `DATABASE_URL`

Optional (only when calling Supabase APIs from Python):

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Example:

```env
SECRET_KEY=replace_me
DEBUG=1
ALLOWED_HOSTS=127.0.0.1,localhost
DATABASE_URL=postgresql://postgres.<project-ref>:<password>@aws-<region>.pooler.supabase.com:5432/postgres?sslmode=require
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<anon-key>
```

---

## Screenshots

Use this section to show live UI previews for faster onboarding and demos.

### Home Page

![Home Page Screenshot](https://dummyimage.com/1200x640/111827/f9fafb&text=Tech+Poll+Arena+Home+Preview)

### Voting Page

![Voting Page Screenshot](https://dummyimage.com/1200x640/1f2937/f9fafb&text=Voting+Question+Preview)

### Results Page

![Results Page Screenshot](https://dummyimage.com/1200x640/0f172a/f8fafc&text=Live+Results+Preview)

Tip: replace these placeholder images with real screenshots for production docs.

---

## Architecture Diagram

```mermaid
flowchart LR
   U[User Browser] --> T[Django Templates]
   T --> V[Poll Views]
   V --> M[Poll Models]
   M --> D[(SQLite or Supabase Postgres)]
   V --> S[Static Assets CSS/JS]
```

Data flow summary:

1. User opens poll pages rendered by Django templates.
2. Views fetch questions and choices from models.
3. Models read/write vote counts in the active database.
4. Static assets style the voting and results experience.

---

## Deploy to Vercel

1. Push repository to GitHub.
2. Import project in Vercel.
3. Add environment variables:
   - `SECRET_KEY`
   - `DEBUG=0`
   - `ALLOWED_HOSTS=.vercel.app,your-project.vercel.app`
   - `CSRF_TRUSTED_ORIGINS=https://your-project.vercel.app`
   - `DATABASE_URL`
4. Set build command:

```bash
python manage.py collectstatic --noinput
```

5. Deploy.

---

## Troubleshooting

<details>
<summary>No tables visible in Supabase</summary>

- Ensure the project in Supabase dashboard matches the `DATABASE_URL` project-ref.
- Run migrations using the same environment as the app.
- Use pooler URI for better connectivity on local networks.

</details>

<details>
<summary>Password authentication failed</summary>

- Reset DB password in Supabase.
- Update `DATABASE_URL` with the new password.
- Avoid placeholders like `[YOUR-PASSWORD]`.

</details>

<details>
<summary>Page does not show latest question updates</summary>

- Restart Django server.
- Hard refresh browser.
- Verify active server/port is the same one you are testing.

</details>

---

## Project Snapshot

- Backend: Django
- Database: SQLite or Supabase Postgres
- Frontend: Django Templates + custom CSS
- Use case: Public technical polling with visible vote counts
