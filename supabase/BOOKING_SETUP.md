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

## Deployment

1. Create a Supabase project for the restaurant.
2. Install the Supabase CLI and link this repository to that project.
3. Apply the migration: `supabase db push`.
4. Deploy the function: `supabase functions deploy create-booking`.
5. Set function secrets:
   - `BOOKING_ALLOWED_ORIGIN`: the exact production origin, e.g. `https://example.com`.
   - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`: supplied by Supabase.
6. Only after deployment, connect the public form to the function URL and test it
   with a non-production test booking.

## Before enabling the form

- Replace all demo restaurant details in `config.js`.
- Configure the real production domain in `BOOKING_ALLOWED_ORIGIN`.
- Add abuse protection/rate limiting and an appropriate privacy notice/retention
  policy before accepting public submissions.
- Configure restaurant notification delivery (email provider) and test delivery.
- Agree on actual opening hours, available time slots, party-size limits and the
  staff confirmation workflow.
- Keep `bookingEnabled: false` until the backend and notification flow are deployed
  and tested end to end.

## Important limitation

This first backend stage stores requests securely. It does not check live table
availability and cannot prevent two requests for the same time. Staff confirmation
is therefore required. A later upgrade can add capacity-aware slot management and
atomic booking confirmation once the restaurant's table/capacity rules are known.


## Frontend integration

The booking form now sends a JSON `POST` request to the configured
`bookingEndpoint` when both `bookingEnabled: true` and a non-empty endpoint
are present in `config.js`. The request fields are `name`, `email`, `date`,
`time`, `guests`, and `message`. The browser never receives the Supabase
service-role key.

The UI provides sending, success and error states in German, English and Russian.
Keep `bookingEnabled: false` until the Edge Function has been deployed, its
allowed production origin is configured, and a real end-to-end test has passed.
