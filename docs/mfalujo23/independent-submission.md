# Independent midterm submission status

Repository: https://github.com/mfalujo23/neighborhood-listing-platform-midterm

Branch: `exam/services-booking-eval`, targeting `main`. Keep its examination pull request open for grading.

## Source and attribution

The imported application is the reviewed `d2b06a7` snapshot of the original team repository, with publication-specific README, setup and provenance notes. Runtime code, migrations and pinned dependencies are preserved. [CLEAN_HISTORY_PROVENANCE.json](../../CLEAN_HISTORY_PROVENANCE.json) identifies the original source and Michael Falujo's Codex-assisted examination commits without claiming earlier team work as his independent work. Original Git commit IDs are document references, not ancestors of this repository.

## Instructor access

On November 30, 2026, GitHub displayed an invitation for `pdt605`, ID `347502939`, with status **Pending Invite - awaiting pdt605's response**. The invitation was sent with the user's explicit approval for collaborator write access. Acceptance is not claimed.

## Actual verification

The reviewed application passed strict lint, TypeScript, 117 unit tests, 19 webhook tests, 45 backend and 50 midterm disposable PostgreSQL checks, and production build. The read-only preflight also executed successfully in disposable PostgreSQL. The [redacted repair evidence](midterm-repair-evidence/verification.json) records these results and their scopes. These local checks do not certify hosted Supabase Auth/PostgREST or applied cloud migrations.

A separate clean-history review candidate was scanned with default Gitleaks rules across its complete independent history and had zero findings. The actual published history is rescanned after publication; no claim is made that the original repository's history was erased or became clean.

## Remaining external evidence

- The instructor must accept the invitation.
- Connect the authorized Supabase/Vercel projects, inspect existing schema before applying migrations, and verify real sessions/RLS/API behavior using disposable audit fixtures.
- Record a public examination deployment URL and its exact source revision; the original protected preview and Lab 1 deployment are not substitutes.
- Complete student personal keyboard, console and private-window checks and any required saved AI Studio prompt. No student test, Canvas submission or instructor credit is invented.
