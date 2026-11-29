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


## QA pass — 2026-11-29

### Completed in this pass
- Added the missing `--line` theme token used by separators and header borders.
- Added visible keyboard-focus styling for links, buttons and form controls.
- Translated all eight sample menu items (names, descriptions and dietary tags) into German, English and Russian; changing language now refreshes the currently selected menu category.
- Fixed menu category `aria-pressed` state updates.
- Added an explicit `aria-controls` relationship for the mobile navigation and made Escape close the mobile menu and return focus to its toggle.
- Improved gallery lightbox keyboard behavior: opening moves focus to the close button; closing restores focus to the gallery trigger.
- Changed the booking date minimum to use the visitor's local calendar date rather than UTC.

### Static checks
- JavaScript syntax parsing: passed.
- Duplicate HTML IDs: none found.
- Internal fragment links: all targets found.
- Local HTML/CSS/JS/image references: all found in the repository tree.
- Booking submit remains disabled while no booking backend is configured.

### Still not verified
- A real browser session and visual QA at desktop, tablet and mobile widths have not been run in this pass.
- Keyboard focus trapping inside the gallery lightbox is not implemented yet.
- Demo contact details, menu prices, address, map location, event content and imagery must be replaced with a real restaurant's verified information.
- Legal pages remain templates and require the actual operator's details and qualified review.
- Real online booking is still not connected.


## Responsive layout audit — 2026-11-29

### Static issues found and corrected
- Added a tablet navigation breakpoint at 900px so the desktop link row is replaced by the compact menu before it becomes crowded.
- Kept the existing 760px phone breakpoint, which adjusts the menu panel to the shorter mobile header.
- Removed the mobile rule that hid the final gallery image; all five gallery items now have a place in the two-column mobile grid.
- Added the missing initial `aria-pressed="false"` state to the main-courses menu tab.
- Allowed long email/contact strings to wrap on narrow screens.

### Responsive rules reviewed
- Main content wrapper uses a fluid width with fixed side gutters.
- Two-column content sections collapse to one column at 760px.
- Menu list and booking form collapse to one column on phones.
- Gallery switches from a three-column desktop grid to a two-column mobile grid.
- Map height is reduced on phones; images use `max-width:100%` and `object-fit:cover`.
- Reduced-motion preference disables reveal movement and transitions.

### Browser-only checks still outstanding
No live browser/device emulation was available during this pass. Actual screenshots, computed overflow measurements, touch interaction, font loading, image crop review, and visual inspection at representative widths (1440px, 1024px, 768px, 390px and 320px) remain to be performed in a browser before calling responsive QA complete. Static checks after the fixes passed: JavaScript syntax, balanced CSS braces, breakpoint ordering, all menu-tab ARIA states, unique HTML IDs, valid internal anchors, and existing local asset references.
