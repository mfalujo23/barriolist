# Hosted Services and Bookings Verification

Application source: [d1c4ee0](https://github.com/mfalujo23/neighborhood-listing-platform-midterm/commit/d1c4ee08815ce088b52468ef3f9f078537861bef).
Current Ready deployment: `64Mqdk42MA5UZCMfLafKv3swBdGP`; branch `exam/services-booking-eval`.
[Public services](https://neighborhood-listing-platform-midte-tawny.vercel.app/services) | [Immutable deployment](https://neighborhood-listing-platform-midterm-qzkyiw6vd-mfalujo23.vercel.app).

The hosted write/role audit used deployment `9MhXfM8ctPqiMqw71oJJ1Z6NCgai` at the same exact application source.
After that audit, server configuration was refreshed and the identical source was redeployed.
The replacement was Ready in 40 seconds; a cookie-free public read returned HTTP 200 with exactly five service fields.

## Actual hosted audit

**28 PASS, 0 FAIL, 1 NOT_RUN.** Provider parent-row DELETE over PostgREST remains unverified;
its NOT_RUN result is not a passed deletion test. Owner cleanup does not establish provider-role DELETE behavior.

- **Anonymous service reads expose only approved active audit fixtures: pass** - PASS as recorded by the real hosted fixture audit.
- **Anonymous categories hide the inactive audit category: pass** - PASS as recorded by the real hosted fixture audit.
- **Anonymous mappings exclude draft inactive-coverage and inactive-category fixtures: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider A can read own draft but cannot read provider B draft: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider A can insert a draft owned by its real Auth identity: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider A cannot forge provider B ownership on insert: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider A can update own draft: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider A cannot update provider B draft: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider A cannot modify its approved live service: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider A cannot publish its own draft: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider A can update own suspended service: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider parent-row DELETE over PostgREST: not_run** - Not run: parent-row DELETE over PostgREST was withheld because cascade-safe removal requires the reviewed owner SQL transaction. Provider DELETE behavior remains unverified.
- **Client cannot promote its own profile to administrator: pass** - PASS as recorded by the real hosted fixture audit.
- **Anonymous visitor can persist a private audit booking: pass** - PASS as recorded by the real hosted fixture audit.
- **Authenticated client can persist an audit booking: pass** - PASS as recorded by the real hosted fixture audit.
- **Anonymous visitor cannot book an unapproved draft: pass** - PASS as recorded by the real hosted fixture audit.
- **Anonymous visitor cannot book inactive approved coverage: pass** - PASS as recorded by the real hosted fixture audit.
- **Anonymous visitor cannot read audit booking contact rows: pass** - PASS as recorded by the real hosted fixture audit.
- **Authenticated client cannot read audit booking contact rows: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider A sees only its own audit service booking: pass** - PASS as recorded by the real hosted fixture audit.
- **Provider B sees only its own audit service booking: pass** - PASS as recorded by the real hosted fixture audit.
- **Server administrator can read every created audit booking: pass** - PASS as recorded by the real hosted fixture audit.
- **Server administrator can approve an audit draft: pass** - PASS as recorded by the real hosted fixture audit.
- **Server administrator suspension removes an audit listing from anonymous discovery: pass** - PASS as recorded by the real hosted fixture audit.
- **Next service route rejects unknown fields before persistence: pass** - PASS as recorded by the real hosted fixture audit.
- **Next service route rejects an authenticated client role: pass** - PASS as recorded by the real hosted fixture audit.
- **Next service route persists a provider-owned draft in the selected project: pass** - PASS as recorded by the real hosted fixture audit.
- **Next booking route returns a private receipt backed by a selected-project fixture: pass** - PASS as recorded by the real hosted fixture audit.
- **Next administrator route permits the real audit admin and denies a provider: pass** - PASS as recorded by the real hosted fixture audit.

## Cleanup

All 4 Auth users, 4 profiles, 2 categories, 8 services, 4 mappings, and 4 bookings were removed, including the browser-created booking. Owner SQL completion and fresh application-fixture absence checks were verified. Auth deletion was separately verified and is not transactionally atomic with owner SQL.
Remaining disposable fixture counts: `{"bookings": 0, "categories": 0, "mappings": 0, "profiles": 0, "services": 0, "users": 0}`.
The owner SQL removed only confirmed-created application fixtures, followed by fresh absence checks.
Auth user deletion was verified separately; SQL and Auth cleanup are not one atomic transaction.
No credential values or private customer records are included in this proof.

## Browser observations

Public read/layout/keyboard checks found HTTP 200 and five service fields, computed 1/2/3 columns
at 390/820/1280 px without overflow, and working Tab/Shift+Tab/Enter/Space/cancel with zero console errors.
Those initial checks made no booking writes. A later browser booking was persisted and included in the
four removed audit bookings.

## Scope and attribution

The read-only metadata preflight observed the existing exam schema; it applied no migration.
Local 117-unit, 19-webhook, and 95-SQL checks remain distinct from the hosted results above.
The deployment/source identifiers above identify the tested application, independently of this later documentation commit.
Committed CI and history records retain their actual verified revisions; the final publication head receives separate verification.
[Sanitized structured evidence](hosted-verification.json) records actual outcomes and scope.
Michael Falujo directed the work with Codex assistance. Inherited team work remains credited to its original contributors.
PR #1 remains open and unmerged; personal student review is not inferred from these checks.
