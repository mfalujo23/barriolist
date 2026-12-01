# Hosted verification

[Open BarrioList services](https://barriolist-mfalujo23.vercel.app/services).

The hosted audit took place on November 30, 2026 using application source
[d1c4ee0](https://github.com/mfalujo23/barriolist/commit/d1c4ee08815ce088b52468ef3f9f078537861bef).
These results remain tied to that tested source. The deployment identifiers and
individual outcomes are preserved in the [detailed verification record](hosted-verification.json).

## Results

**28 PASS, 0 FAIL, 1 NOT_RUN.** Real temporary accounts were used to check
approved-service visibility, provider ownership, unauthorized access, private
bookings, strict request validation, and administrator guards.

Provider DELETE over PostgREST was not run because removing a parent service
could cascade to related records. That permission remains unverified on the
hosted database. Successful owner cleanup does not count as a provider deletion
test.

The public page and services endpoint returned HTTP 200 without an authentication
redirect. Service responses contained exactly five public fields. The grid
displayed one, two, and three columns at 390, 820, and 1280 pixels, with no
horizontal overflow. Tab, Shift+Tab, Enter, Space, and cancel worked with visible
focus and no captured console errors. One fictional booking was submitted
through the browser and included in cleanup.

## Cleanup and scope

All temporary fixtures were removed: **4 Auth users, 4 profiles, 2 categories,
8 services, 4 mappings, and 4 bookings**. Fresh checks found zero remaining
fixtures. Application rows were removed in the reviewed owner SQL transaction;
Auth account deletion was verified separately, rather than as one atomic
operation.

The **117 unit tests, 19 webhook tests, 95 local SQL checks, lint, TypeScript,
and production build** are separate local evidence, not additional hosted cases.
The existing hosted schema and RLS were inspected; this session does not claim
to have applied migrations.

PR #1 remains open and unmerged for grading. The instructor was invited, but
acceptance has not been verified. The repository is public.
