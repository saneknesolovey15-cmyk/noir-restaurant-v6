# NOIR — Stage 2 design foundation

**Date:** 29 November 2026  
**Branch:** `noir-premium-rebuild`  
**Status:** First premium homepage implementation committed; browser QA and remaining page work are still pending.

## Files added / replaced

- `index.html` — replaced the legacy single-file homepage with the premium responsive homepage.
- `styles.css` — standalone visual system and responsive layout.
- `app.js` — navigation, three-language UI, menu filtering, gallery lightbox, opening-hours rendering and reveal effects.
- `config.js` — first centralized set of restaurant identity/contact/location/opening-hours settings.
- `index-premium.html` — retained working copy of the new homepage during migration.
- `AUDIT-REPORT.md` — Stage 1 technical audit.

## Design direction

Editorial contemporary dining: warm ivory surfaces, charcoal sections, muted brass accents, large serif typography, generous spacing, full-bleed food/interior photography and restrained motion. Layouts are responsive and include a mobile navigation state.

## Homepage sections

1. Hero / first impression
2. Restaurant philosophy
3. Filterable menu categories
4. Dining experience
5. Seasonal moments / event feature
6. Image gallery with lightbox
7. Reservation information and inactive form state
8. Contact details, opening hours and map
9. Footer with legal links

## Functionality included

- German, English and Russian UI translations for the primary homepage content.
- Menu category filtering.
- Mobile navigation.
- Gallery lightbox with Escape-key close.
- Opening hours and contact/map fields read from `config.js`.
- Booking is explicitly disabled until a real booking endpoint is configured; the UI directs guests to phone/email rather than pretending a request was sent.

## Static validation completed

- No duplicate HTML IDs found.
- All in-page anchor targets found.
- All local image/file references in the new homepage resolve to files present in the repository.
- The booking submit control is disabled while booking integration is absent.

## Not yet completed / do not treat as production-ready

- No browser-based visual or cross-device QA has been completed yet.
- `impressum.html` and `datenschutz.html` are still the original demonstration legal pages and need separate redesign and content review.
- The menu, event copy, prices, contact details, location, map and imagery are sample NOIR content and must be confirmed/replaced for each restaurant.
- Some restaurant content (including menu entries) is still in `app.js`; it should be moved into configuration/data files in the next architecture pass.
- Google Fonts are currently loaded remotely; local font hosting / privacy configuration remains to be decided.
- SEO metadata currently retains `noindex` from the demonstration setup until the production domain and content are confirmed.
- No live booking delivery, database, mail integration or payment processing is included.

## Next recommended work

1. Run browser QA at desktop/tablet/mobile widths and fix any visual or interaction defects.
2. Finish the configuration-driven content model and move menu/event/gallery data out of interaction code.
3. Build/refresh dedicated legal and content pages.
4. Implement a real booking adapter only after the restaurant's recipient/service and privacy requirements are supplied.
