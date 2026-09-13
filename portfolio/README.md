# Nensi Senjaliya — AI Engineer Portfolio

A production-ready portfolio site: a React (Vite + Tailwind) frontend and a
FastAPI backend that emails contact-form submissions and visit notifications
to Gmail via SMTP.

```
portfolio/
├── frontend/        React + Vite + Tailwind + Framer Motion
└── backend/          FastAPI (Python) — contact form + visit notifications
```

## Quick start

You need two terminals — one for the backend, one for the frontend.

### 1. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# now edit .env — see "Connecting Gmail" below for GMAIL_USER / GMAIL_APP_PASSWORD

uvicorn app.main:app --reload --port 8000
```

The API is now at `http://localhost:8000`. Check `http://localhost:8000/health`
and the interactive docs at `http://localhost:8000/docs`.

### 2. Frontend

```bash
cd frontend
npm install

cp .env.example .env
# VITE_API_URL should point at the backend above (default is already correct for local dev)

npm run dev
```

Open `http://localhost:5173`.

## Connecting Gmail (securely)

The backend sends mail through Gmail's SMTP server using an **App Password** —
not your real Google account password, and nothing is ever hard-coded or sent
to the frontend. All credentials live only in `backend/.env`, which is
git-ignored.

1. Turn on 2-Step Verification on the Google account you want to send from:
   `https://myaccount.google.com/security`
2. Create an App Password: `https://myaccount.google.com/apppasswords`
   (choose "Mail" / "Other", name it e.g. "Portfolio Site")
3. Copy the 16-character password into `backend/.env`:
   ```
   GMAIL_USER=you@gmail.com
   GMAIL_APP_PASSWORD=the16charpassword
   OWNER_EMAIL=you@gmail.com   # where messages/notifications are delivered
   ```

If you'd rather use OAuth2 instead of an App Password (e.g. for a Google
Workspace account where App Passwords are disabled by admin policy), swap
`app/services/mailer.py` for Google's official Gmail API client — the rest of
the app is unaffected since everything else talks to `mailer.py`, not SMTP,
directly.

## What the backend does

| Endpoint          | Purpose                                                            |
| ------------------ | ------------------------------------------------------------------- |
| `POST /api/contact` | Validates the contact form, emails it to `OWNER_EMAIL`, rate-limited (default 5/hour/IP) to block spam. |
| `POST /api/visit`   | Pinged once per browser session when the site loads. Emails a "someone visited" notification, deduped per visitor IP by a cooldown window. |
| `GET /health`       | Basic status check — confirms email is configured, without exposing secrets. |

### Privacy note on visit notifications

The visit endpoint only ever receives standard, non-sensitive request
metadata: page path, referrer, browser user-agent, language, viewport size,
and a timestamp. No cookies and no third-party trackers are used.

Two things are opt-in/off by default and controlled from `backend/.env`:

- `VISIT_NOTIFICATIONS_ENABLED` — set to `false` to turn the whole feature off.
- `GEO_LOOKUP_ENABLED` — off by default. If enabled, the backend does a
  best-effort, city-level IP geolocation lookup (via a free keyless API) to
  include in the notification email. This never blocks or fails the request —
  if the lookup fails, the email just omits location.

`VISIT_NOTIFY_COOLDOWN_MINUTES` (default 30) caps notifications to at most one
email per visitor IP per window, so a visitor browsing multiple pages or
refreshing doesn't spam your inbox.

If you deploy this publicly, it's good practice to keep the footer's existing
visitor-analytics disclosure visible, and to check whether local regulations
(e.g. GDPR if you expect EU visitors) require a more formal privacy notice or
consent banner for your specific use case — this template is intentionally
minimal-data-by-default, but you know your audience best.

## Environment variables

**`backend/.env`** (see `backend/.env.example` for the full annotated version)

| Variable | Default | Notes |
|---|---|---|
| `FRONTEND_ORIGINS` | `http://localhost:5173` | Comma-separated list of allowed CORS origins. Add your production domain here. |
| `GMAIL_USER` | — | The Gmail address that sends mail. |
| `GMAIL_APP_PASSWORD` | — | 16-character App Password (see above). |
| `OWNER_EMAIL` | `GMAIL_USER` | Where messages/notifications are delivered. |
| `CONTACT_RATE_LIMIT` | `5/hour` | Per-IP limit on the contact form. |
| `VISIT_NOTIFICATIONS_ENABLED` | `true` | Master switch for visit emails. |
| `VISIT_NOTIFY_COOLDOWN_MINUTES` | `30` | Per-visitor email cooldown. |
| `GEO_LOOKUP_ENABLED` | `false` | Opt-in city-level IP geolocation. |

**`frontend/.env`**

| Variable | Default |
|---|---|
| `VITE_API_URL` | `http://localhost:8000` |

Secrets (`GMAIL_APP_PASSWORD`) only ever live in `backend/.env`, which is
listed in `.gitignore` and is never bundled into frontend code — Vite only
exposes variables you explicitly reference with `import.meta.env.VITE_*`, and
no Gmail credential is referenced from the frontend.

## Deployment notes

- **Frontend**: any static host works well — Vercel, Netlify, Cloudflare
  Pages. Run `npm run build`, deploy the `dist/` folder, and set
  `VITE_API_URL` to your deployed backend's URL as a build-time env var.
- **Backend**: any host that runs a long-lived Python process — Render,
  Railway, Fly.io, or a VPS behind Nginx. Run with
  `uvicorn app.main:app --host 0.0.0.0 --port $PORT` (a process manager like
  `gunicorn -k uvicorn.workers.UvicornWorker` is a good production choice for
  multiple workers). Set all variables from the table above in your host's
  environment/secrets panel — never commit `.env`.
- The in-memory rate limiter and visit-notification cooldown are per-process.
  If you deploy multiple backend instances/workers, swap them for a shared
  store (Redis) so the limits apply globally instead of per-instance.

## Customizing content

All resume-derived content (profile, skills, experience, projects, education)
lives in one place: `frontend/src/data/portfolioData.js`. Edit that file to
update copy without touching any component code. Replace
`frontend/public/resume.pdf` with an updated resume whenever it changes — the
Resume section and download links always point at that file.

## Tech stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, lucide-react
- **Backend**: FastAPI, Pydantic, slowapi (rate limiting), smtplib (Gmail SMTP)
