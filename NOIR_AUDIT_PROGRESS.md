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
- Deployment, secrets, email notifications, abuse protection and end-to-end tests
  still require the restaurant owner's Supabase project and production domain.

## Current blockers before enabling online requests
1. Create and configure the Supabase project.
2. Confirm real restaurant contact details, hours, domain and booking policy.
3. Configure notification delivery and abuse protection.
4. Test the deployed function and database end to end.

- Frontend booking form connected to the configurable Edge Function endpoint.
- Added localized sending/success/error feedback in DE/EN/RU.
- Form remains disabled unless both `bookingEnabled` and `bookingEndpoint`
  are configured; current production activation remains blocked pending Supabase setup.
