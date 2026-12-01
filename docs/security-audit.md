# Services and bookings authorization audit

The November 30 hosted audit recorded **28 PASS, 0 FAIL, 1 NOT_RUN** using
temporary fictional accounts and records. It tested application source
[`d1c4ee0`](https://github.com/mfalujo23/barriolist/commit/d1c4ee08815ce088b52468ef3f9f078537861bef).
Migrations, contracts and server handlers are unchanged from that tested
source. Later presentation changes do not represent a new
hosted write audit.

See the [hosted report](mfalujo23/hosted-verification.md) and its
[individual case record](mfalujo23/hosted-verification.json). Hosted IDs below
refer to that record. A denied operation is a successful negative test, not an
audit failure.

## Access matrix

| Identity and operation | Expected access | Hosted evidence | Local PostgreSQL evidence |
| --- | --- | --- | --- |
| Anonymous: read services, categories and mappings | Approved services with active coverage, active categories and visible mappings only | PASS, hosted-01–03; draft and inactive fixtures excluded | PASS |
| Provider A: read own draft versus Provider B's draft | Own draft visible; other provider's draft hidden | PASS, hosted-04 | PASS |
| Provider A: insert draft and forge another owner | Own draft allowed; forged ownership denied | PASS, hosted-05–06 | PASS; merchant draft insertion also passes locally |
| Provider A: update own versus another provider's draft | Own update allowed; other update affects zero rows | PASS, hosted-07–08 | PASS |
| Provider A: edit an approved service or self-publish a draft | Denied | PASS, hosted-09–10 | PASS; self-publication returns SQLSTATE 42501 |
| Provider A: update own suspended service | Allowed | PASS, hosted-11 | PASS |
| Provider A: delete own draft or suspended service | Policy permits only owned draft/suspended rows | **NOT_RUN**, hosted-12 | Own suspended deletion passed in rolled-back fresh and legacy tests; draft status is included in the inspected policy |
| Client: promote own profile to administrator | Denied | PASS, hosted-13 | PASS; administrator profile creation also denied |
| Anonymous visitor and authenticated client: insert valid booking | Allowed for an approved service with active coverage | PASS, hosted-14–15 | PASS |
| Anonymous visitor: book a draft or inactive service | Denied | PASS, hosted-16–17 | PASS, SQLSTATE 42501 |
| Anonymous visitor and client: read booking contact rows | No access | PASS, hosted-18–19 | Anonymous SELECT denied with 42501; client SELECT returns no rows |
| Provider: read bookings | Only bookings for the provider's own services | PASS, hosted-20–21 | PASS, including other-provider denial |
| Server administrator: read scoped audit bookings and approve/suspend services | Allowed through elevated server execution | PASS, hosted-22–24 and hosted-29 | PASS; SQL constraints still apply |
| Application API: unknown service fields, client role and provider draft | Structured 400, role denial 403, valid draft 201 | PASS, hosted-25–27 | Mocked route tests also cover these cases |
| Application booking API: valid request | Private 201 receipt without contact data | PASS, hosted-28 | PASS |

Hosted provider DELETE was deliberately withheld because parent deletion can
cascade. Successful **owner** cleanup is not a provider DELETE test. No separate
hosted merchant account was used; merchant behavior has local SQL and mocked
route coverage. Administrator grants cover the five application tables, but the
audit does not claim every CRUD verb on every table was exercised live.

## Database and server boundaries

The [required migration](../supabase/migrations/20261029140000_exam_services_persistence.sql)
defines the five examination tables, primary and foreign keys, checks,
timestamps, table grants and RLS. Existing deployments use reviewed forward
repairs rather than replaying historical schema exports. The hosted catalog
review found the five tables, enabled RLS, validated constraints and expected
policies/grants. **This proves the observed schema, not execution of the
versioned migration on that hosted project.** Its migration history was absent;
hosted execution of the required file is not claimed.

[Service validation](../src/schemas/service.ts) rejects unknown fields and
invalid title, rate, duration and radius values. The
[service route](../src/app/api/services/route.ts) returns structured HTTP 400
details before insertion, verifies the bearer session and provider/merchant
profile, binds ownership and forces draft status. GET selects exactly the five
public fields and filters approved, active coverage.

[supabaseServer.ts](../src/lib/supabaseServer.ts) is server-only. Ordinary writes
use the public key and verified session. The lazy
[administrator getter](../src/lib/supabase-server.ts) reads
`SUPABASE_SERVICE_ROLE_KEY` only on the server. Administrator routes verify the
session and role before constructing that elevated client; no publicly prefixed
service key is used. Structured Supabase `.insert`, `.update`
and `.eq` parameters are used instead of interpolating input into SQL text.
Booking responses and error logs do not expose contact payloads.

## Verification scope and cleanup

The separate local suite passed **117 unit tests, 19 webhook tests and 95
PostgreSQL checks**: [45 backend cases](mfalujo23/exam-followup-evidence/backend-postgres-results.json)
and [50 fresh/legacy cases](mfalujo23/exam-followup-evidence/midterm-postgres-results.json).
Local PostgreSQL uses PGlite, local Auth stubs and role switching; it is not
additional hosted Auth evidence. Route tests use explicit synthetic transports.

All hosted audit fixtures were removed: 4 Auth users, 4 profiles, 2 categories,
8 services, 4 mappings and 4 bookings, including the browser booking. Application
cleanup used reviewed exact-UUID owner SQL with reference guards. Auth deletion
was verified separately; it was not one atomic transaction with SQL cleanup.
No remaining audit fixtures or cleanup failures were reported.

## Historical repository records

The original team repository's scanner findings remain preserved in their
[classification](mfalujo23/midterm-evidence/history-classification-safe.json)
and [remediation notes](mfalujo23/security-history-remediation.md). They describe
that earlier repository, not current findings in this independent repository.
Use the [published-history verification](mfalujo23/published-history-verification.json)
and [independent submission record](mfalujo23/independent-submission.md) for their
stated repository/revision scope. No exhaustive, all-history secret certification
is inferred from these checks.
