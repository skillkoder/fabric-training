# SkillKoder · Azure & Microsoft Fabric Training

This repository contains a static, frontend-only training institute website. Every public page is pre-rendered as HTML at build time, so course and article pages can be crawled without client-side rendering. The site has no application server, database, login, or built-in administration panel.

## Included

- Responsive homepage, navigation, footer, course catalogue and reusable course detail pages.
- More than 50 Azure, Fabric, Big Data, Data Engineering, Analytics and AI course routes.
- Requested institute, course, career, Hyderabad, roadmap, project, certification and FAQ pages.
- Blog listing, seven category pages and 15 original starter articles with search, table of contents, sharing, related links and metadata.
- Unique page titles, descriptions, canonicals, Open Graph metadata, breadcrumbs, structured data, `sitemap.xml`, `robots.txt` and a static 404 page.
- Google Search Console site-verification meta tag in generated page heads.
- Course enquiry and demo forms with browser validation, a honeypot field and explicit submission status.
- Optional configurable WhatsApp contact button.

## Build and preview

1. Install Node.js 20 or newer. No npm packages are required.
2. Copy `.env.example` to `.env` and set `INSTITUTE_NAME` and the production `BASE_URL`. The selected Pages domain is `https://fabric.skillkoder.in`. Optional public settings are `WHATSAPP_NUMBER` and `CONTACT_EMAIL`; `FORM_ENDPOINT` is the deployed Google Apps Script web-app URL.
3. Run `npm run build`. The pre-rendered static website is written to `dist/`.
4. Preview `dist/` with any static file server, for example `python -m http.server 4173 --directory dist`, then visit `http://localhost:4173`.

GitHub Pages deployment is defined in `.github/workflows/pages.yml`. A push to `main` builds the site and publishes the contents of `dist/`, including the existing `CNAME`, to `https://fabric.skillkoder.in`. Ensure the repository's Pages source is set to **GitHub Actions** in Settings > Pages. The workflow supplies `BASE_URL` and `FORM_ENDPOINT` at build time; it does not expose `.env` or change DNS. For other static hosts, deploy the contents of `dist/` and set `BASE_URL` to the real HTTPS domain before building.

Run `npm run deploy` from the `main` branch to build and test, commit tracked site changes and generated `dist/`, and push them to `origin/main`. The push triggers the Pages workflow; if there are no file changes, the command creates an empty commit so the workflow still runs. It refuses untracked files outside `dist/` and refuses environment files. Use `npm run deploy -- --dry-run` to build and test without staging, committing or pushing.

## Enquiry and demo delivery

The website itself does not store form submissions. Forms post to the public Google Apps Script web app configured by `FORM_ENDPOINT`. The script must be deployed to execute as the spreadsheet owner and allow website visitors to access the web app. Configure `LEADS_SPREADSHEET_ID` in Apps Script by opening Extensions > Apps Script from the destination spreadsheet and running `configureLeadSpreadsheet()` once. The script writes requests to the `Contact Form` sheet and sends the configured email notification.

The endpoint URL is public and included in the built website; never put a private API key or secret in it. The browser sends JSON using the CORS-safelisted `text/plain` content type to avoid a preflight, then follows Apps Script's response redirect. The site goes to `/thanks/` only after it receives JSON with `status: "success"`; HTTP errors, script validation errors and unreadable responses remain visible as form errors. When `FORM_ENDPOINT` is blank, the form explains that delivery is not configured and sends no data. Staff review submissions in the linked spreadsheet; this static website has no admin login.

Set `WHATSAPP_NUMBER` to the verified business number in international digits-only format (include country code; omit punctuation). Set `CONTACT_EMAIL` to a verified public institute email. These values are public website content, not secrets.

## Content updates

- Courses, categories, URL slugs and article content: `content.js`.
- Multi-part course syllabuses, module explanations, topic lists, labs and learning outcomes: `syllabus.js`.
- Informational page copy and page templates: `build.js`.
- Shared typography, colors, buttons, hero treatment, page spacing and responsive overrides: `assets/site-theme.css`.
- Page-specific visual styles and interactions: `assets/site.css` and `assets/site.js`.
- Brand and public contact/form settings: build-time variables in `.env`.

After content changes, rebuild and redeploy `dist/`. Course copy uses a common template; extend course records in `content.js` if an individual syllabus or prerequisite differs. Verified trainer profiles, reviews, current schedules, duration and fees can be added when the institute supplies them.

## Before launch

The current GitHub Pages host is `https://fabric.skillkoder.in`; no DNS records were changed by this project. Other Azure, data engineering and Generative AI subdomains require separate host configuration. Before launch, provide verified contact information, classroom details (if applicable), trainer biographies, batch schedules, durations, fees and consented student reviews. Verify the final curriculum and certification objectives against the latest Microsoft Learn documentation. DP-600 and DP-700 pages link to Microsoft Learn.
"# fabric-training" 
