# Local Services and Appointment Booking Requirements

## 1. Service provider or merchant

As a provider or merchant, I want to submit service drafts with hourly rates so
residents can request appointments after administrator approval.

Scope: Medium. Backend identity: an authenticated session with profile role
`provider` or `merchant`.

- Given a verified provider or merchant session, when a valid service payload is
  submitted, then the server binds `provider_id` to that identity and saves a
  `draft`.
- Given no valid session, when a service draft is submitted, then the API returns
  401 without inserting a service.
- Given a verified client session, when a service draft is submitted, then the
  API returns 403 without inserting a service.
- Given an unknown key, short title, negative rate, duration below 15, or invalid
  radius, when a service payload is submitted, then structured 400 errors are
  returned before insertion.
- Given the provider's own draft or suspended service, when it is edited or
  deleted, then RLS permits the operation.
- Given another provider's service or an approved live service, when a provider
  attempts to edit or delete it, then access is denied.
- Given a provider's draft, when that provider tries to approve it, then the
  operation is denied and the provider cannot self-publish.

Trace: [database migration](../supabase/migrations/20261029140000_exam_services_persistence.sql),
[forward repair](../supabase/migrations/20261118000400_restore_backend_contracts_rls.sql),
[profile role constraint](../supabase/migrations/20261118000700_midterm_profile_roles.sql),
[service schema](../src/schemas/service.ts), [service API](../src/app/api/services/route.ts).

## 2. Neighborhood resident

As a resident, I want to browse approved local services and request an appointment
without seeing other clients' bookings or contact information.

Scope: Medium. Backend identity: `anon` for public requests, or an authenticated
session with profile role `client`.

- Given a public visitor, when services are requested, then only approved
  services with active coverage are returned, using exactly `id`, `title`,
  `hourly_rate`, `duration_minutes`, and `coverage_radius_miles`.
- Given valid public services, when `/services` is opened, then semantic cards
  show rate, duration, and radius in the Tailwind one/two/three-column layout.
- Given malformed runtime service data, when the catalog loads, then a
  recoverable error is shown instead of rendering unsafe data.
- Given a valid email, calendar date, and notes, when a booking is submitted,
  then only the booking payload is inserted and a receipt is returned without
  selecting or echoing contact records.
- Given invalid booking fields, when the form is submitted, then errors are
  associated with their controls and focus moves to the first invalid field.
- Given an open booking form, when Cancel is activated, then focus returns to
  the button that opened it.
- Given a successful booking response, when the receipt appears, then it receives
  focus and the form is removed.
- Given an anonymous visitor, when booking rows are selected, then SQL denies
  access with 42501.
- Given an authenticated client, when booking rows are selected, then RLS
  returns no booking rows.

Trace: [booking schema](../src/schemas/booking.ts),
[booking API](../src/app/api/bookings/route.ts),
[services page](../src/app/services/page.tsx),
[ServiceCatalog](../src/components/ServiceCatalog.tsx),
[ServiceCard](../src/components/ServiceCard.tsx),
[security matrix](security-audit.md).

The supplied schema has radius and active categories but no district entity or
coordinates. `coverage_active` is an availability flag; district grouping and
geographic distance matching are not implemented.

## 3. Platform administrator

As an administrator, I want to approve or suspend service offerings and audit
bookings so unsafe offerings can be removed from public discovery and booking.

Scope: Medium. Backend identity: an authenticated session with protected profile
role `admin`. The elevated `service_role` client stays inside authorized server
routes; it is not a browser user role.

- Given a verified administrator, when `/api/admin/services` receives a valid
  approved or suspended update, then the protected server route applies it.
- Given a provider or client session, when an administrator route is requested,
  then it returns 403 without privileged execution.
- Given a suspended service, when a public visitor requests services, then RLS
  excludes it from the results.
- Given a suspended service, when a visitor submits a booking for it, then RLS
  rejects the insert.
- Given a verified administrator, when `/api/admin/bookings` is requested, then
  the protected server route may return bookings for audit.
- Given a browser identity, when it tries to insert its own administrator
  profile, then RLS rejects the insert.
- Given a new or updated profile, when its role is validated, then only `admin`,
  `merchant`, `provider`, or `client` is accepted; unchanged legacy rows remain
  preserved.

Trace: [server-only helper](../src/lib/supabaseServer.ts),
[admin service API](../src/app/api/admin/services/route.ts),
[admin booking API](../src/app/api/admin/bookings/route.ts),
[profile role constraint](../supabase/migrations/20261118000700_midterm_profile_roles.sql).

Service suspension is implemented; Supabase Auth account deactivation is not.
[Hosted verification](mfalujo23/hosted-verification.md) records the completed
cloud checks and their limits. Provider DELETE over PostgREST was not run on the
hosted database; owner cleanup does not verify that provider permission.
