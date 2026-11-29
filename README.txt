NOIR Restaurant v6 — demo project

Run locally
1. Download or clone the repository.
2. Keep index.html next to the assets folder.
3. Open the project folder in VS Code.
4. Start index.html with Live Server.

Project notes
- This is a front-end demonstration, not a production restaurant website.
- The booking form validates fields in the browser only. It does not submit, email, or store booking details.
- Do not enable booking until a secure server-side service, recipient, spam protection, and privacy notice are configured.
- The restaurant identity, contact details, menu, opening hours, photos, statistics, and legal text are sample content. Verify and replace them before any real use.
- impressum.html and datenschutz.html are templates with placeholders, not legal advice or finished legal notices.
- Google Fonts are requested from Google servers. Review this external request or self-host the fonts before production.
- No analytics or marketing tracking is included in the current front-end code.
- Images are bundled locally in assets/.

Repository hygiene
- .gitignore excludes local editor state, dependencies, build output, and environment files.
- Never commit API keys, passwords, private customer data, or other secrets.
