# BarrioList

Neighborhood services and appointment booking.

[Open the app](https://barriolist-mfalujo23.vercel.app/services) · [View the code](https://github.com/mfalujo23/barriolist/tree/exam/services-booking-eval) · [Pull request](https://github.com/mfalujo23/barriolist/pull/1)

Browse approved services, request a booking, and manage provider listings.
Provider and administrator access rules keep booking details private.
The app code is on `exam/services-booking-eval`.

## Run locally

Use Node.js 24 and npm 11.21.3.

```powershell
git clone --branch exam/services-booking-eval https://github.com/mfalujo23/barriolist.git
cd barriolist
npm ci --ignore-scripts
Copy-Item .env.example .env.local
```

Fill in `.env.local` using your own project settings, then run `npm run dev`.
Open `http://localhost:3000/services`.

## Checks

```powershell
npm run lint -- --max-warnings 0
npm run typecheck
npm test
npm run build
```

Local results: 117 unit tests, 19 webhook tests, and 95 SQL checks passed.
Hosted results: 28 checks passed. Provider DELETE over PostgREST was not run.
All audit accounts and test data were removed.

[Full results](https://github.com/mfalujo23/barriolist/blob/exam/services-booking-eval/docs/mfalujo23/hosted-verification.md) · [CI](https://github.com/mfalujo23/barriolist/actions/workflows/deploy.yml)

## Project notes

[Setup](https://github.com/mfalujo23/barriolist/blob/exam/services-booking-eval/docs/mfalujo23/midterm-setup-and-hosting.md) ·
[Requirements](https://github.com/mfalujo23/barriolist/blob/exam/services-booking-eval/docs/requirements.md) ·
[Security](https://github.com/mfalujo23/barriolist/blob/exam/services-booking-eval/docs/security-audit.md) ·
[AI log](https://github.com/mfalujo23/barriolist/blob/exam/services-booking-eval/docs/ai-log.md) ·
[Project history](https://github.com/mfalujo23/barriolist/blob/exam/services-booking-eval/CLEAN_HISTORY_PROVENANCE.json)

The AI log records assistance and verification decisions. Project history keeps
earlier team work credited to its original contributors.
