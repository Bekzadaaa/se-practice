# AGENTS.md — instructions for AI assistants working on this site

## Scope
Personal website of Sultan Bekzada (KBTU SITE student). Purpose: a truthful web résumé for employers
and admissions reviewers. Pages: index, about, education, projects, contact, privacy, 404.
Requirements: `tsis-01/report.md` §2 (FR-01..FR-10, NFR-01..NFR-07). Out of scope: login, database,
blog, analytics, photographs.

## Commands
- Run locally: `cd site && python -m http.server 8000`, open http://localhost:8000/
- Repository checks (from `tsis-01/`): `python tests/check_tsis.py` and `python tests/validate_submission.py`
- Deploy: upload the contents of `site/` (with `.htaccess`) to `htdocs/` on InfinityFree. No build step.

## Conventions
- Static HTML5 + one CSS file + vanilla JS. No frameworks, no CDNs, no external fonts or scripts.
- Never write visible text into HTML. Add a key to **all three** of `i18n/kk.js`, `ru.js`, `en.js`
  and reference it with `data-i18n="key"` (or `data-i18n-attr="attr:key"` for attributes).
- Semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`), one `h1` per page,
  labels on every form field, `alt` on every `<img>`.
- Style: CSS custom properties in `:root`; keep the "engineering notebook" look (paper, dot grid,
  ink, one green accent). Contrast at least 4.5:1.
- After changing CSS or JS, raise the `?v=` version in the `<link>` and `<script>` tags of every page
  (build script in the commit history: same value everywhere), otherwise browsers keep the old files.
- Code style: 2-space indentation, `"use strict"`, no global variables except `window.I18N`.

- The contact address bek_sultan@kbtu.kz appears in js/app.js (CONTACT_EMAIL), contact.html and the
  `form.ok` text of the three i18n files: change all of them together (review finding R-9).
- Exceptions to "texts only in i18n": the `<title>`, the meta description (English fallbacks, kept
  identical to en.js) and the trilingual `<noscript>` notice.

## Privacy rules (never break)
Never add a phone number, personal e-mail, student ID, home address, grades, documents or photos.
Never invent achievements, project features, numbers or technologies. Only facts from the report.

## Acceptance criteria (definition of done)
A change is done when the acceptance criteria AC-01..AC-10 in `report.md` §2.3 still hold, in short:
- AC-01: name, status and intro visible without scrolling on Home (1366×768 and 375×667).
- AC-02/AC-03: the ҚАЗ/РУС/ENG switch keeps the page; the language follows to other pages.
- AC-04: Education lists KBTU SITE, the school and seven subjects, no grades.
- AC-05/AC-06: the form shows errors in the current language; a valid form opens mailto.
- AC-07: no horizontal scroll at 375 px; the menu button opens the navigation.
- AC-08: Privacy lists published / not published data.
- AC-09: unknown URLs show the 404 page with a link Home.
- AC-10: every interactive element is reachable by keyboard with a visible focus.
