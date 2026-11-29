# NOIR online booking — setup notes

## Current implementation

This is a **booking-request** flow, not an instant confirmed reservation system.
A visitor submits a request; the restaurant must confirm it manually. The current
project does not contain table inventory, opening-hours validation, email delivery,
or double-booking prevention. Do not describe a submitted request as a confirmed
reservation.

## Architecture

- Supabase Postgres stores requests in `public.booking_requests`.
- Supabase Edge Function `create-booking` validates input and writes using the
  server-only service-role key.
- Row Level Security is enabled and no public table policies are added.
- The service-role key must never be placed in `config.js`, HTML, or browser JS.
- `supabase/config.toml` disables JWT verification for this one function because
  the public website does not have signed-in users. The function therefore needs
  abuse protection before public activation. Origin checking is a browser CORS
  control, not authentication: non-browser clients can forge an Origin header.

## Deployment

The following commands are run in a terminal opened at the repository root.
Use the Supabase project created specifically for the restaurant.

1. Install the Supabase CLI and sign in:
   ```powershell
   npx supabase login
   ```
2. In the Supabase dashboard, create a project and copy its **Project Reference**
   (not the database password or service-role key).
3. Link this repository to that project:
   ```powershell
   npx supabase link --project-ref YOUR_PROJECT_REF
   ```
4. Apply the checked-in database migration:
   ```powershell
   npx supabase db push
   ```
5. Set the exact production website origin as a function secret:
   ```powershell
   npx supabase secrets set BOOKING_ALLOWED_ORIGIN=https://YOUR-PRODUCTION-DOMAIN
   ```
   Do not include a trailing slash or a path. For local testing, use a separate
   test project and its own exact local origin.
6. Deploy the Edge Function:
   ```powershell
   npx supabase functions deploy create-booking
   ```
7. Copy the function URL from the Supabase dashboard. It has this form:
   `https://YOUR_PROJECT_REF.supabase.co/functions/v1/create-booking`.

Supabase provides the function runtime with its project URL and service-role
environment variables. Never paste secrets into chat, GitHub files, browser
configuration, or screenshots. If the dashboard indicates a required variable is
missing, add it only in the Supabase project's Edge Function secrets.

## Before enabling the form

- Replace all demo restaurant details in `config.js`.
- Configure the real production domain in `BOOKING_ALLOWED_ORIGIN`.
- Add server-side abuse protection/rate limiting (and preferably CAPTCHA or an
  equivalent challenge) before exposing this unauthenticated public function.
- Configure restaurant notification delivery (email provider) and test delivery.
- Add an appropriate privacy notice, data-retention policy and deletion process.
- Agree on actual opening hours, available time slots, party-size limits and the
  staff confirmation workflow.
- Keep `bookingEnabled: false` until the backend, abuse protection and
  notification flow are deployed and tested end to end.

## Important limitation

This first backend stage stores requests securely. It does not check live table
availability and cannot prevent two requests for the same time. Staff confirmation
is therefore required. A later upgrade can add capacity-aware slot management and
atomic booking confirmation once the restaurant's table/capacity rules are known.

## Frontend integration

The booking form sends a JSON `POST` request to the configured
`bookingEndpoint` only when both `bookingEnabled: true` and a non-empty endpoint
are present in `config.js`. The request fields are `name`, `email`, `date`,
`time`, `guests`, and `message`. The browser never receives the Supabase
service-role key.

The UI provides sending, success and error states in German, English and Russian.
Keep `bookingEnabled: false` until the Edge Function has been deployed, its
allowed production origin is configured, abuse protection and notifications are
ready, and a real end-to-end test has passed.
