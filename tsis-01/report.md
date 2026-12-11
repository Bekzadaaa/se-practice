# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Sultan Bekzada
**Group:** SITE, practice group Monday 16:00–19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | claude.ai (Claude app, chat with a code workspace), plan: free |
| Assistant (tool) | Claude (claude.ai) |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (claude-opus-5-5) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static HTML5, hand-written CSS3 (no framework), vanilla JavaScript; an `.htaccess` file for HTTPS redirect and the 404 page |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | InfinityFree, free subdomain `bekzada-kbtu.page.gd` (HTTPS through InfinityFree's shared certificate for free subdomains) (no student ID in it) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Future employers and recruiters in IT, and admissions / programme reviewers (internships, exchange, master's) |
| User goals | Understand in under a minute who I am, what I study at KBTU SITE, what I have done and how to contact me; later the site works as my web résumé |
| Scope | A six-page static personal website (Home, About, Education, Projects, Contact, Privacy) plus a 404 page, in Kazakh, Russian and English, responsive for desktop and phone, with a client-side contact form, deployed on InfinityFree over HTTPS |
| Constraints | Free tools only (free InfinityFree hosting and subdomain, free AI plan); InfinityFree serves static files and PHP only; no PHP mail on the free plan; about three hours of working time; no personal photo |
| Risks | Publishing private data by accident; inaccurate machine translation into Kazakh; SSL certificate on InfinityFree not issued in time; AI inventing achievements or project details; a design that looks like a default template |
| Exclusions | No login or admin panel, no database, no blog, no CV file download, no photographs, no grades, no phone number, no analytics or third-party trackers |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Every page has the same navigation bar with links to Home, About, Education, Projects, Contact and Privacy; the current page is highlighted |
| FR-02 | Every page has a language switch (ҚАЗ / РУС / ENG) that changes all texts on the page without leaving it |
| FR-03 | The chosen language is kept when the visitor moves to another page and when they return later (URL parameter `?lang=` and the browser's localStorage) |
| FR-04 | The Home page shows my name, my status as a KBTU SITE student, a one-paragraph introduction and links to the other sections |
| FR-05 | The Education page shows KBTU SITE, my previous school and the subjects I have completed, without grades |
| FR-06 | The Projects page lists my course projects (family budget tracker, alternative WSP) with honest descriptions, and the About page lists my interests and achievements |
| FR-07 | The Contact page has a form (name, e-mail, message) that is validated in the browser with error messages in the current language; a valid form opens the visitor's mail application addressed to my university e-mail; nothing is stored or sent to a server |
| FR-08 | The Contact page shows my university e-mail and my GitHub profile as links |
| FR-09 | The Privacy page states what the site publishes, what it deliberately does not publish and that the form stores no data |
| FR-10 | An unknown address on the deployed site shows a custom 404 page in the visitor's language with a link back to Home |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | Every page is usable from 320 px to 1920 px wide with no horizontal scrolling; below 760 px the navigation collapses into a menu button |
| NFR-02 | Usability | Any page is reachable from any other in one click; the language switch is visible without scrolling on every page |
| NFR-03 | Accessibility | Text contrast at least 4.5:1 (WCAG 2.1 AA), a visible keyboard focus on every link, button and field, labels on all form fields, `alt` on every image; axe reports 0 serious or critical violations |
| NFR-04 | Privacy | No student ID, phone number, home address, grades, documents or photographs anywhere on the site or in its URL; the contact form stores nothing (check_tsis W3 passes) |
| NFR-05 | Security | The site is served over HTTPS and HTTP requests are redirected to HTTPS; no secrets or credentials in the repository; no third-party scripts are loaded |
| NFR-06 | Performance | Each page with its CSS and JS weighs under 150 KB, uses no external fonts or frameworks; Lighthouse performance score at least 90 |
| NFR-07 | Maintainability | Every visible text lives in exactly one place per language (`site/i18n/kk.js`, `ru.js`, `en.js`); pages hold only keys; adding a language means one new file and one entry in the switch |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As an employer, I want to see who Sultan is and what he studies on the first screen, so that I can decide in seconds whether to read further |
| US-02 | As a Kazakh- or Russian-speaking visitor, I want to switch the language on any page and stay on that page, so that I read everything in my language without getting lost |
| US-03 | As an admissions reviewer, I want to see Sultan's education and completed subjects, so that I can judge his academic background |
| US-04 | As an employer, I want to write to Sultan directly from the site, so that I do not have to search for his contacts elsewhere |
| US-05 | As a visitor on a phone, I want the pages to fit my screen, so that I can read them without zooming or scrolling sideways |
| US-06 | As a privacy-conscious visitor, I want to know what data the site publishes and keeps, so that I can trust it |
| US-07 | As a visitor who followed a broken link, I want a helpful error page, so that I can return to the site instead of leaving |
| US-08 | As a keyboard or screen-reader user, I want to reach every link, button and field, so that I can use the site without a mouse |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | the Home page in any of the three languages at 1366×768 or 375×667 | the page has loaded | my name, "KBTU SITE student" and the short introduction are visible without scrolling |
| AC-02 | US-02 | I am on the Projects page in English | I press "ҚАЗ" | the Projects page is shown in Kazakh, `<html lang="kk">`, the address is still `projects.html` |
| AC-03 | US-02 | I chose Russian on the Home page | I open Education from the navigation | the Education page opens in Russian |
| AC-04 | US-03 | the Education page | it has loaded | KBTU SITE, my previous school and the seven completed subjects are listed and no grade appears |
| AC-05 | US-04 | the Contact form with an empty or malformed e-mail | I press Send | an error message in the current language appears next to the field and no mail application opens |
| AC-06 | US-04 | the Contact form with a name, a valid e-mail and a message | I press Send | the mail application opens addressed to bek_sultan@kbtu.kz with the subject and message filled in |
| AC-07 | US-05 | any page at 375 px width | I open it and press the menu button | there is no horizontal scroll and the navigation opens as a list |
| AC-08 | US-06 | the Privacy page | it has loaded | it lists what is published and what is not, and states that the form stores nothing |
| AC-09 | US-07 | the deployed site | I open an address that does not exist | the custom 404 page appears in my language with a link to Home |
| AC-10 | US-08 | any page, keyboard only | I press Tab repeatedly | every link, button and field receives a visible focus in a logical order |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Page skeleton, shared navigation, six pages | US-01, FR-01, FR-04 | must | 1 | planned |
| Language switch with i18n dictionaries, kept across pages | US-02, FR-02, FR-03, NFR-07 | must | 1 | planned |
| Content in English: home, about, education, projects | US-01, US-03, FR-04, FR-05, FR-06 | must | 1 | planned |
| Contact form with validation and mailto | US-04, FR-07, FR-08 | must | 1 | planned |
| Kazakh and Russian translations, reviewed by me | US-02, FR-02 | must | 2 | planned |
| Responsive layout and mobile menu | US-05, NFR-01 | must | 2 | planned |
| Privacy page and privacy check | US-06, FR-09, NFR-04 | must | 2 | planned |
| 404 page and HTTPS redirect (.htaccess) | US-07, FR-10, NFR-05 | should | 2 | planned |
| Accessibility pass (focus, contrast, labels) | US-08, NFR-03 | should | 2 | planned |
| Dark colour theme toggle | — | could | 3 | not started |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | @@CP1@@ | none | Report §1–§3: baseline, 10 FR, 7 NFR, 8 stories, 10 criteria, backlog, content inventory, privacy classification, contact method |
| CP2 Design | 2026-12-11 | @@CP2@@ | none | Report §4; design/: sitemap, desktop and mobile wireframes (SVG), sequence and component diagrams (PlantUML) |
| CP3 Prototype | 2026-12-11 | @@CP3@@ | none | site/: the first AI output committed unchanged, then the clean-up; site/README.md and AGENTS.md; report §5 |
| CP4 Quality | 2026-12-11 | @@CP4@@ | none | Contrast and validator fixes, refactoring of app.js, course topics and academic hobbies, fixes from the agentic review; 18 tests, automated checks, user test; report §6–§8; ai-evidence.md |
| CP5 Launch | 2026-12-11 | @@CP5@@ | none | Deployed on InfinityFree over HTTPS, deployed checks, screenshots, submission.yml, release tag, reflection; report §9–§10 |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home: name, status, introduction | yes | yes | yes | Written from my own answers; owner: me | My own content, published by me |
| About: interests, hobbies, achievements | yes | yes | yes | My own facts; wording drafted with Claude and checked by me; owner: me | My own content |
| Education: KBTU SITE, previous school, completed subjects | yes | yes | yes | My own facts (no grades); owner: me | My own content |
| Projects: family budget tracker, alternative WSP | yes | yes | yes | My own university course projects; owner: me | My own content; no code or screenshots of the university's WSP are reused |
| Contact form, labels and validation messages | yes | yes | yes | Generated with Claude, checked by me; owner: me | My own content |
| Privacy statement | yes | yes | yes | Written for this site; owner: me | My own content |
| 404 page text | yes | yes | yes | Written for this site; owner: me | My own content |
| Monogram logo "SB" and favicon (SVG) | n/a | n/a | n/a | Drawn in SVG code by Claude for this site; owner: me | Original work, no third-party assets |
| Icons (GitHub, mail, arrow) | n/a | n/a | n/a | Simple inline SVG shapes drawn for this site; owner: me | Original work; GitHub is named as text only, its logo is not reused |
| Fonts | n/a | n/a | n/a | The visitor's system fonts (system-ui, monospace stack) | Nothing downloaded, nothing to license |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name (Sultan Bekzada) | public | Needed for a résumé site; employers must know whose site it is |
| University and school (KBTU, SITE) | public | The main fact for the target audience |
| Previous school (secondary school named after A. Baitursynov) | public | Asked by the brief; a school name does not locate my home |
| Completed subjects (names only) | public | Shows my background; no grades attached |
| Interests and hobbies (volleyball, hunting and fishing, video games, vibe coding) | public | Shows me as a person; nothing sensitive |
| Achievements (informatics/mathematics olympiads, Altyn Belgi, regional judo gold) | public | True and verifiable by me; the certificates themselves are not published |
| University e-mail and GitHub username | public | Professional contact channels, safe to publish |
| Personal Gmail address | omitted | The university address is enough; a personal address attracts spam |
| Phone number | omitted | Forbidden by the brief; a call is not needed, e-mail is enough |
| Student ID | omitted | A private identifier, forbidden by the brief (not in the subdomain either) |
| Home address and city district | omitted | Not needed and unsafe |
| Grades, GPA, transcripts, certificates as files | omitted | Forbidden by the brief; achievements are named in words only |
| Photograph of me | omitted | My choice; not required by the brief |
| Information about other people | omitted | No other person is named or shown, so no permission is needed |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | The AI or I add a phone number, the personal e-mail, the student ID or a city address "for completeness" | Classified every detail in §3.2 before any code; told the AI explicitly what must not appear; check_tsis W3 and a manual search of site/ before launch |
| Copyright | Reusing a template, a photo, a font or the university logo without a licence | Own CSS, own SVG monogram, system fonts, no images or logos of KBTU or other brands; §4.5 lists no reused components |
| False claims | The AI invents an award, a technology stack, a percentage or a project result that I never had | I read every sentence in all three languages; projects are described only as what they are (course projects), without invented features or numbers |
| Bias in generated text | Generated text sounds exaggerated ("passionate expert", "world-class") or one language version says more than another | Neutral, factual wording; the three versions were compared line by line so none of them says more than the others |
| Account security | Someone takes over my InfinityFree, GitHub or e-mail account and changes the site | Unique strong passwords, two-factor authentication on GitHub and e-mail, no credentials in the repository or in submission.yml |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

The Contact page offers my university e-mail (bek_sultan@kbtu.kz), my GitHub profile (Bekzadaaa) and a
contact form. The form does not send anything to a server: after validation in the browser it opens
the visitor's own mail application with a message addressed to my university e-mail. No phone number,
personal e-mail or address is shown, nothing is stored, and the university address can be filtered or
replaced at any time without exposing my private accounts.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (index.html) ........ Home: name, status, introduction, section cards
├── about.html ........ About: interests and hobbies, achievements
├── education.html .... Education: KBTU SITE, previous school, completed subjects
├── projects.html ..... Projects: family budget tracker, alternative WSP
├── contact.html ...... Contact: university e-mail, GitHub, contact form (mailto)
├── privacy.html ...... Privacy: what is published, what is not, the form stores nothing
└── 404.html .......... Not found (served by .htaccess ErrorDocument)

Every page: header (monogram, navigation, language switch ҚАЗ / РУС / ENG), main, footer
Language: ?lang=kk|ru|en on every internal link + localStorage; default en
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | design/sequence-language-switch.puml |
| Structure | component | design/component-structure.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Seven static HTML pages share one stylesheet (`css/style.css`) and one script (`js/app.js`); every visible text is an `data-i18n` key resolved from `i18n/kk.js`, `ru.js`, `en.js` |
| Navigation | The same header on every page with six links and `aria-current="page"` on the current one; below 760 px it collapses into a menu button with `aria-expanded` |
| Language switching | `app.js` reads the language from `?lang=`, then localStorage, then defaults to `en`; it fills every `data-i18n` element, the title, the meta description and `<html lang>`; the switch rewrites the URL of the same page (`history.replaceState`) and adds `?lang=` to all internal links, so the visitor stays on the page |
| Storage | No database and no server-side storage; only the chosen language code in the visitor's localStorage; the contact form keeps nothing |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Static HTML + vanilla JS + own CSS, no build step | React/Vite or a CSS framework (Bootstrap, Tailwind) | Uploads to InfinityFree as-is and stays small and unique; but the header markup is repeated in seven HTML files |
| 2 | Texts in one JS dictionary per language, pages hold only keys | Three copies of every page (`/kk/`, `/ru/`, `/en/`) or PHP includes | One place to change each text and no drift between languages; but the texts need JavaScript, so a `<noscript>` notice is shown and search engines index the default language only |
| 3 | Contact form that opens the visitor's mail application (mailto) | A PHP form that sends e-mail from the server | No server code, no SMTP password to protect and nothing stored; but the visitor needs a mail application, so the address is also shown as a plain link |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No template, framework, icon set, web font or library; system fonts and own SVG only | — |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** @@FIRST@@

The exact initial prompt:

```text
Build the first version of my personal website in site/ from the requirements (report.md §2: FR-01..FR-10, NFR-01..NFR-07, AC-01..AC-10) and the design (§4: sitemap, wireframes, sequence and component diagrams). Static HTML + own CSS + vanilla JS, no frameworks, for InfinityFree. Pages: index, about, education, projects, contact, privacy, 404. All texts only in i18n/kk.js, ru.js, en.js; a ҚАЗ/РУС/ENG switch on every page that keeps the same page (?lang= + localStorage). Contact form with validation messages in 3 languages that opens mailto to bek_sultan@kbtu.kz. Style: moderate minimalism, "engineering notebook", not childish, not a default template. Content (true, do not invent anything): Sultan Bekzada, KBTU SITE student; school named after A. Baitursynov; subjects ADS, Statistics, History, Databases, Cybersecurity, Discrete Mathematics, Machine Learning; hobbies volleyball, hunting and fishing, video games, vibe coding; achievements: informatics/math olympiads, Altyn Belgi, regional judo gold, robototechnics; projects: family budget tracker (...), alternative WSP (...), ; GitHub Bekzadaaa. Never include phone, personal email, student ID, address, grades. Also add .htaccess (HTTPS redirect, 404), README.md and AGENTS.md.
```

Risks I saw at CP3: the Kazakh translation could be wrong; the texts depend on JavaScript; the free
hosting was unstable (502 banner, a DNS error when creating the account); the AI could fill my "(...)"
placeholders with invented project details (it did not).

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | A script compared every `data-i18n` key and every CSS class with the dictionaries and the stylesheet: the key `nf.label` (3 files) and the class `.mono` were unused and removed; later the refactoring removed duplicated loops and checks in `js/app.js` |
| Placeholder text | My prompt still had "(...)" for the projects; the output had no "Lorem ipsum", "John Doe" or invented filler (searched all files). The chart labels were English-only text inside HTML: moved into the three dictionaries |
| Fabricated claims | Read every sentence in kk, ru and en: projects are only "course project" descriptions, no invented stack or numbers; "Robotics" was too vague and was rewritten from my own description (club, competitions, republican olympiad); "no cookies" turned out false on the live host and was corrected |
| Exposed secrets | Searched site/ for keys, passwords and tokens (check_tsis W2 plus a manual grep for "password", "key", "token"): none found; the hosting password is not in any file |
| Unnecessary packages | none found: no package.json, no CDN, no framework, no web font; the testing tools (axe-core, html-validate, Lighthouse, linkinator) were installed outside site/ and are not deployed |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
