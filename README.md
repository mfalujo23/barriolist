# Neighborhood Listing Platform - Midterm

Individual services and appointment-booking submission by **Michael Falujo
(`mfalujo23`)**, prepared with Codex assistance. The app uses Next.js App Router,
TypeScript, Tailwind, and Supabase authorization and row-level security.

## Submission

- [Repository](https://github.com/mfalujo23/neighborhood-listing-platform-midterm)
- [PR #1 - open and unmerged](https://github.com/mfalujo23/neighborhood-listing-platform-midterm/pull/1)
- Exam branch: `exam/services-booking-eval`; PR target: `main`.
- Instructor `pdt605` was invited on November 30; acceptance has not been verified.

## Hosted application

- [Services page](https://neighborhood-listing-platform-midte-tawny.vercel.app/services)
- [Production alias](https://neighborhood-listing-platform-midte-tawny.vercel.app)
- [Verified source deployment](https://neighborhood-listing-platform-midterm-qzkyiw6vd-mfalujo23.vercel.app/services)
- Application source: [d1c4ee0](https://github.com/mfalujo23/neighborhood-listing-platform-midterm/commit/d1c4ee08815ce088b52468ef3f9f078537861bef).

Vercel reported this deployment Ready. On November 30, 2026, the public services
page rendered one fictional home inspection service without a server or loading
error. Real hosted Auth, write/denial cases, and disposable-fixture cleanup are
recorded in the [hosted verification evidence](docs/mfalujo23/hosted-verification.md). The production alias can advance; deployment evidence
must identify its actual source revision.

## Local setup

Use Node.js 24 and the pinned npm 11.21.3 toolchain.

```powershell
git clone --branch exam/services-booking-eval https://github.com/mfalujo23/neighborhood-listing-platform-midterm.git
cd neighborhood-listing-platform-midterm
node --version
npm --version
npm ci --ignore-scripts
Copy-Item .env.example .env.local
```

Configure `.env.local` with your own authorized server environment values, then:

```powershell
npm run dev
```

Open `http://localhost:3000/services`. Keep local environment files untracked.
The example file contains names and empty values, not working credentials.

## Requirements, database, and implementation

- [User stories and acceptance criteria](docs/requirements.md)
- [Security audit](docs/security-audit.md)
- [Database setup and hosting scope](docs/mfalujo23/midterm-setup-and-hosting.md)
- [Required exam migration](supabase/migrations/20261029140000_exam_services_persistence.sql),
  [forward RLS repair](supabase/migrations/20261118000400_restore_backend_contracts_rls.sql),
  and [role constraint](supabase/migrations/20261118000700_midterm_profile_roles.sql)
- [Service schema](src/schemas/service.ts), [booking schema](src/schemas/booking.ts),
  [services API](src/app/api/services/route.ts), [bookings API](src/app/api/bookings/route.ts),
  and [ServiceCard](src/components/ServiceCard.tsx)

Read-only hosted metadata inspection found the five exam tables plus shared
properties present with RLS enabled and validated constraints. Migration history was absent; this observation
does not claim execution of the required migration script in this session.

## Verification and AI evidence

```powershell
npm run lint -- --max-warnings 0
npm run typecheck
npm test
npm run build
```

- [Passing CI at application source d1c4ee0](https://github.com/mfalujo23/neighborhood-listing-platform-midterm/actions/runs/46532077965/job/142248329921):
  locked installation, lint, TypeScript, tests, and production build passed.
- Local verification: **117 unit tests, 19 webhook tests, and 95 SQL checks**
  passed using disposable local fixtures; these counts are not real hosted Auth results.
- Pre-audit public read/UI checks: HTTP 200 with five service fields; computed 1/2/3-column
  layouts at 390/820/1280 px without overflow; Tab, Shift+Tab, Enter, Space,
  and cancel worked with no console errors or booking writes during those checks.
- A later browser booking persisted and was included in the four removed audit bookings.
- **Hosted Auth/RLS audit:** 28 PASS, 0 FAIL, 1 NOT_RUN. Provider parent-row
  DELETE over PostgREST remains unverified. See [actual results and cleanup](docs/mfalujo23/hosted-verification.md).
- [Latest branch CI](https://github.com/mfalujo23/neighborhood-listing-platform-midterm/actions/workflows/deploy.yml) and [PR #1 verification](https://github.com/mfalujo23/neighborhood-listing-platform-midterm/pull/1)
  identify their actual checked revisions; deployment evidence retains its tested application source.
- [Recorded published-history scan](docs/mfalujo23/published-history-verification.json)
  identifies its scanned revision and scope; zero findings do not certify the original repository's history.
- [Individual midterm AI journal](docs/mfalujo23/midterm-ai-log.md) and
  [team AI journal](docs/ai-log.md) preserve prompts, used/rejected output,
  verification, and commit attribution.

## Attribution

[Provenance](CLEAN_HISTORY_PROVENANCE.json) identifies the original repository,
Michael's exam contributions, and the independent publication. Inherited team
work remains credited to its original contributors.
[Historical Lab 1 verification](docs/mfalujo23/lab1-verification.md) and earlier
team records retain their original dates and scope; they are not new midterm
runtime evidence. Student personal review is separate from automated and
Codex-operated verification.
