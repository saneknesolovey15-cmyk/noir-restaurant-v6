# NOIR development progress

## Stage 1 — source-level functional review
- Completed static checks for duplicate IDs, internal anchors, translation keys,
  menu categories, dish translations and referenced assets.
- Improved the mobile navigation accessible label and gallery lightbox keyboard
  focus behavior.
- Browser/runtime verification remains outstanding.

## Stage 2 — online booking backend preparation
- Selected Supabase Postgres + Edge Function as the backend direction.
- Added a booking-request database migration with status tracking and RLS enabled.
- Added a server-side Edge Function with input validation and origin checking.
- Added setup documentation and explicitly kept public booking disabled.
- This is a request/confirmation workflow, not live availability or instant booking.

## Stage 3 — frontend booking integration
- Connected the form to a configurable Edge Function endpoint.
- Added localized sending/success/error feedback in DE/EN/RU.
- Kept the form disabled until backend configuration and end-to-end checks.

## Stage 4 — Supabase deployment preparation
- Added `supabase/config.toml` with JWT verification disabled only for the public
  booking-request function, which is required for a website without user login.
- Documented CLI login, project linking, migration push, secret configuration and
  function deployment commands.
- Documented that CORS Origin validation is not authentication and that the
  unauthenticated endpoint must receive abuse protection before public activation.
- No Supabase project has been linked and no database/function has been deployed
  from this repository yet.

## Current blockers before enabling online requests
1. The restaurant owner must create a Supabase project and link it to the CLI.
2. Confirm real restaurant contact details, hours, domain and booking policy.
3. Add server-side rate limiting/abuse protection and configure notification delivery.
4. Apply migration, deploy function, then run end-to-end tests with test data.
5. Keep `bookingEnabled: false` until all checks pass.
