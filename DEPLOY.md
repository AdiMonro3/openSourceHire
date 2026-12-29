# Deploying OpenSourceHire (Google Cloud Run)

| Piece | Host |
|-------|------|
| Website + API (one container) | Google Cloud Run |
| Postgres + pgvector | Neon |
| Redis (optional cache) | Upstash |

The root `Dockerfile` builds the React app and copies it into the FastAPI
container, so the website and the API share one URL.

Live URL: https://opensourcehire-600701817549.us-east4.run.app

## 1. Settings

Copy `.env` to `production.env` (gitignored) and set:

```
GITHUB_OAUTH_CALLBACK_URL=https://opensourcehire-600701817549.us-east4.run.app/auth/github/callback
BACKEND_CORS_ORIGINS=https://opensourcehire-600701817549.us-east4.run.app
SESSION_SECRET=<output of: openssl rand -hex 32>
COOKIE_SAMESITE=lax
COOKIE_SECURE=true
```

`DATABASE_URL` must start with `postgresql+psycopg://`. Migrations run
automatically when the container starts.

## 2. GitHub OAuth app

At https://github.com/settings/developers set the callback URL to the same
value as `GITHUB_OAUTH_CALLBACK_URL`. An OAuth app has only one callback URL,
so use a second app for local development.

## 3. Deploy (also run this to update the site)

```bash
gcloud run deploy opensourcehire \
  --source . \
  --project shelf-519116 \
  --region us-east4 \
  --allow-unauthenticated \
  --max-instances 2 \
  --env-vars-file production.env
```

## 4. Check

- `/health` should return `{"status":"ok"}`.
- Sign in with GitHub. You should land on the dashboard.

Logs:

```bash
gcloud run services logs read opensourcehire --project shelf-519116 --region us-east4 --limit 50
```

## Notes

- The service stops when idle, so the first visit after a quiet period is slow.
- `.github/workflows/ingest.yml` refreshes the issue feed every 6 hours.
- `onboarding@resend.dev` only sends to your own Resend account email. To email
  other people, verify a domain in Resend and set `EMAIL_FROM`.
