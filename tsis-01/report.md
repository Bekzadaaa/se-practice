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
| Page skeleton, shared navigation, six pages | US-01, FR-01, FR-04 | must | 1 | done |
| Language switch with i18n dictionaries, kept across pages | US-02, FR-02, FR-03, NFR-07 | must | 1 | done |
| Content in English: home, about, education, projects | US-01, US-03, FR-04, FR-05, FR-06 | must | 1 | done |
| Contact form with validation and mailto | US-04, FR-07, FR-08 | must | 1 | done |
| Kazakh and Russian translations, reviewed by me | US-02, FR-02 | must | 2 | done |
| Responsive layout and mobile menu | US-05, NFR-01 | must | 2 | done |
| Privacy page and privacy check | US-06, FR-09, NFR-04 | must | 2 | done |
| 404 page and HTTPS redirect (.htaccess) | US-07, FR-10, NFR-05 | should | 2 | done |
| Accessibility pass (focus, contrast, labels) | US-08, NFR-03 | should | 2 | done |
| Course topics for each subject (approved by me) and academic hobbies | US-03, FR-05, FR-06 | should | 2 | done |
| Fixes from the agentic review (R-1, R-2, R-3, R-5, R-7, R-8, R-10) | US-02, US-05, US-08, NFR-01, NFR-03 | must | 2 | done |
| Content-Security-Policy and HSTS headers (review R-6) | NFR-05 | could | 3 | not started |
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
| About: personal and academic hobbies, achievements (incl. robotics: club, competitions, republican olympiad) | yes | yes | yes | My own facts; wording drafted with Claude and checked by me; owner: me | My own content |
| Education: KBTU SITE, previous school, completed subjects | yes | yes | yes | My own facts (no grades); owner: me | My own content |
| Education: course topics of each subject | yes | yes | yes | Drafted by Claude at my request as standard course topics, checked and approved by me; owner: me | My own content |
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
| Interests and hobbies (personal: volleyball, hunting and fishing, video games; academic: vibe coding, learning programming languages, learning foreign languages) | public | Shows me as a person; nothing sensitive |
| Achievements (informatics/mathematics olympiads, Altyn Belgi, regional judo gold, robotics club, competitions and the republican olympiad) | public | True and verifiable by me; the certificates themselves are not published |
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
| Navigation: Home / About / Education | navigation | Басты бет / Мен туралы / Білім | Главная / Обо мне / Образование | Home / About / Education |
| Navigation: Projects / Contact / Privacy | navigation | Жобалар / Байланыс / Құпиялылық | Проекты / Контакты / Конфиденциальность | Projects / Contact / Privacy |
| Mobile menu button | button | Мәзір | Меню | Menu |
| Form send button | button | Жіберу | Отправить | Send |
| Home buttons | button | Жобаларды көру / Маған жазу | Смотреть проекты / Написать мне | See projects / Contact me |
| Name error | validation | Атыңызды енгізіңіз (кемінде 2 таңба). | Введите имя (минимум 2 символа). | Please enter your name (at least 2 characters). |
| E-mail error | validation | Дұрыс электрондық пошта мекенжайын енгізіңіз, мысалы: name@example.com. | Введите корректный e-mail, например name@example.com. | Please enter a valid e-mail address, for example name@example.com. |
| Message error | validation | Кемінде 10 таңбадан тұратын хабарлама жазыңыз. | Напишите сообщение длиной не менее 10 символов. | Please write a message of at least 10 characters. |
| Page title (Home) | metadata | Сұлтан Бекзада — ҚБТУ SITE студенті | Султан Бекзада — студент SITE КБТУ | Sultan Bekzada — KBTU SITE student |
| Meta description | metadata | Қазақстан-Британ техникалық университетінің ... студенті Сұлтан Бекзаданың жеке сайты. | Личный сайт Султана Бекзады, студента Школы информационных технологий и инженерии КБТУ. | Personal website of Sultan Bekzada, a student of the School of Information Technology and Engineering at KBTU. |
| Status line | content | ҚБТУ студенті — Ақпараттық технологиялар және инженерия мектебі (SITE) | Студент КБТУ — Школа информационных технологий и инженерии (SITE) | Student at KBTU — School of Information Technology and Engineering (SITE) |
| 404 page | content | Бет табылмады / Басты бетке оралу | Страница не найдена / Вернуться на главную | Page not found / Back to Home |
| Privacy: not published | content | Телефон нөмірі, Жеке электрондық пошта, Студенттік ID нөмірі … | Номер телефона, Личная почта, Номер студенческого билета (ID) … | Phone number, Personal e-mail, Student ID number … |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Claude drafted the kk and ru texts from my English facts; I read every page in Kazakh and Russian on the deployed site (screenshots lang-kk.png, lang-ru.png) and compared them with English; the three dictionaries have the same keys (checked by a script) |
| How the switch keeps the visitor on the same page | `app.js` changes the texts in place and rewrites the address with `history.replaceState` (`projects.html?lang=kk`), and adds `?lang=` to every internal link; tests T-03 and T-04 |
| `lang` attribute per language | `<html lang="kk">`, `<html lang="ru">`, `<html lang="en">` set by `app.js` on every page; the switch buttons carry their own `lang` too |
| UTF-8 and Kazakh letters checked on the deployed site | `<meta charset="utf-8">` on every page; on https://bekzada-kbtu.page.gd I checked ә, ғ, қ, ң, ө, ұ, ү, і (for example "Сұлтан", "Құпиялылық", "Жобаларды көру") on desktop and on my iPhone |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-04, NFR-01 | T-01 | PASS |
| AC-02 | FR-02 | T-03 | PASS |
| AC-03 | FR-03 | T-04 | PASS |
| AC-04 | FR-05 | T-05 | PASS |
| AC-05 | FR-07 | T-06 | PASS |
| AC-06 | FR-07, FR-08 | T-07, T-18 | PASS |
| AC-07 | NFR-01 | T-08, T-09 | PASS |
| AC-08 | FR-09 | T-17 | PASS |
| AC-09 | FR-10 | T-15 | PASS |
| AC-10 | NFR-03 | T-12 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | responsive layout | Open index.html in kk, ru, en at 1366×768 and 375×667; measure h1, status, intro | Name and status fully visible, intro starts above the fold | Visible in all 6 cases | PASS | Local, Chrome headless (Playwright) |
| T-02 | navigation | Click every navigation link on every page; crawl with linkinator | Every page opens, current page highlighted | 13 internal links, all 200; aria-current on the right link | PASS | Local, Chrome headless, linkinator |
| T-03 | language switching | On projects.html?lang=en press ҚАЗ | Same page in Kazakh, html lang="kk" | URL projects.html?lang=kk, lang=kk, h1 "Жобалар" | PASS | Local, Chrome headless |
| T-04 | language switching | Choose РУС on Home, open Education; then open about.html without ?lang= | Education and About in Russian | Education h1 "Образование"; about.html opened in ru from localStorage | PASS | Local, Chrome headless |
| T-05 | navigation | Open education.html in en and search the text | KBTU SITE, the school, 7 subjects, no grades | 7 subjects, KBTU and school present, no grade pattern | PASS | Local, Chrome headless |
| T-06 | forms | Submit with an empty name and "not-an-email" in kk, ru, en | Errors in the page language, aria-invalid, no mail opened | Errors in kk/ru/en, aria-invalid=true, no mailto navigation | PASS | Local, Chrome headless |
| T-07 | forms | Fill a valid form and submit; capture the navigation | mailto to bek_sultan@kbtu.kz with subject and body | mailto:bek_sultan@kbtu.kz?subject=Message from the website — Test Visitor&body=… | PASS | Local, Chrome headless (DevTools protocol) |
| T-08 | responsive layout | All 7 pages × 3 languages at 320 and 375 px; measure scrollWidth; open the menu | No horizontal scroll; menu opens | privacy.html?lang=ru scrollWidth 408 at 320 px ("Конфиденциальность" does not wrap); found by review R-1 | FAIL | Local, Chrome headless |
| T-09 | responsive layout | Repeat T-08 after the R-1 fix | No horizontal scroll | All 21 page/language pairs fit at 320 and 375; menu opens, aria-expanded=true | PASS | Local, Chrome headless |
| T-10 | accessibility | axe-core (WCAG 2 A/AA + best practice) on 6 pages × 3 languages | 0 serious violations | color-contrast (serious) on index and projects: #a4651c on #fbf9f4 = 4.47:1 | FAIL | Local, Chrome headless, axe-core |
| T-11 | accessibility | axe-core with WCAG 2.1 A/AA after the fixes; Lighthouse on 4 pages | 0 violations; Lighthouse accessibility ≥ 90 | axe: 0 violations; Lighthouse accessibility 100 on all 4 | PASS | Local, Chrome headless, axe-core, Lighthouse 12 |
| T-12 | accessibility | Keyboard only on contact.html: press Tab 16 times | Every link, button and field focusable with a visible outline | Logical order (skip, brand, nav, ҚАЗ/РУС/ENG, …, fields), outline on all | PASS | Local, Chrome headless |
| T-13 | browser compatibility | Open the public site in Chrome on Windows and Safari on iPhone; a friend on his laptop and phone | Same layout and behaviour | Works in both; screenshots launch-desktop.png (Chrome) and launch-mobile.png (iPhone Safari) | PASS | Public URL: Chrome (Windows), Safari (iOS) |
| T-14 | error handling | Block i18n/kk.js (404); block js/app.js (404) | English fallback; page still visible | kk.js missing → h1 "About me"; app.js missing → page visible after 1.5 s | PASS | Local, Chrome headless (request routing) |
| T-15 | error handling | Open https://bekzada-kbtu.page.gd/abc | Custom 404 page with a link Home | Our 404 page appeared, link Home works | PASS | Public URL, Chrome (Windows) |
| T-16 | deployed-site | Open the site with HTTPS, then type http://bekzada-kbtu.page.gd | Padlock; redirect to https:// | Secure connection; http:// was redirected to https:// | PASS | Public URL, Chrome (Windows) |
| T-17 | deployed-site | On the public site switch all three languages on all 6 pages; read the Privacy page | Every text translated, Kazakh letters correct, privacy lists published / not published | All pages switch and keep the page; letters correct; privacy content present | PASS | Public URL, Chrome (Windows), Safari (iOS) |
| T-18 | links | Click the GitHub links and the e-mail link on the public site; send the form | GitHub profile opens; mail application opens | Both work (me and a friend) | PASS | Public URL, Chrome (Windows), Safari (iOS) |
| T-19 | deployed-site | Upload the final version over the old files; open education.html?lang=ru and about.html?lang=ru | Course topics and the new hobby groups in Russian | Keys shown instead of texts (subj.ads.desc, about.personal, hobby.proglang): the browser used the old cached i18n/ru.js with the new HTML | FAIL | Public URL, Chrome (Windows) |
| T-20 | deployed-site | Add a version to every CSS/JS link (`?v=20261211-2`), delete the old files, upload again, repeat T-19 | Texts instead of keys | All texts shown in Russian; i18n/ru.js on the server 11.7 KB | PASS | Public URL, Chrome (Windows) |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| axe-core 4 (in Playwright) | 6 pages × 3 languages, WCAG 2.0/2.1 A and AA + best practice | First run 1 serious rule (color-contrast) on 6 page/language pairs; after fixes 0 violations |
| Lighthouse 12 (mobile) | Performance, accessibility, best practices, SEO | Final: 100/100/100/100 on index, contact, about, education (ru); before the fix index accessibility 96, contact performance 83 (CLS 0.339) |
| html-validate (recommended rules) | All 7 HTML source files | Only warnings caused by the keys-only design (empty headings, link text, landmark names before JS fills them); inline style and role="presentation" fixed |
| linkinator | All internal links of the local site | 13 links scanned, all 200 |
| Playwright test script | AC-01..AC-10, fallbacks, review fixes | 17 checks, all PASS in the final run |

```text
== axe (first run)
AXE: {"color-contrast (serious)": ["index-kk", "index-ru", "index-en", "projects-kk", "projects-ru", "projects-en"]}
.card[href="about.html?lang=en"] > .num | Element has insufficient color contrast of 4.47 (foreground color: #a4651c, background color: #fbf9f4, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1
== axe (final run, wcag2a, wcag2aa, wcag21a, wcag21aa, best-practice)
AXE: {}
== Lighthouse (mobile)
index {'performance': 100, 'accessibility': 96, 'best-practices': 100, 'seo': 100} weight KB 52.7     (first run)
contact run 1 perf 83 LCP 1.3 s TBT 70 ms CLS 0.339 FCP 0.8 s                                       (after R-8, regression)
contact {'performance': 100, 'accessibility': 100, 'best-practices': 100, 'seo': 100} CLS 0          (final)
index.html?lang=ru performance=100 accessibility=100 best-practices=100 seo=100 total-byte-weight=59.2KB
== html-validate (source files, final)
     32   empty-heading
      8   text-content
      6   unique-landmark
     67   wcag/h30
== linkinator
✓ Successfully scanned 13 links in 1.087 seconds.
== Playwright (final run, excerpt)
AC02 PASS - url=/projects.html?lang=kk, lang=kk, h1=Жобалар
AC07 PASS - scrollWidth all 21 page/language pairs fit at 320 and 375; menu hidden=True, opens=True, aria-expanded=true
ERR-dict-missing PASS - kk.js returns 404 -> h1 falls back to English: 'About me'
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A friend | Browsed the pages on his laptop and on his phone, opened GitHub from the link, wrote me a message through the contact form | Everything worked: the form opened his mail application with the message, the GitHub link opened my profile, the layout worked on both devices | Nothing needed correcting after his test; no defects were reported |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | done | InfinityFree's certificate covers the free subdomain; `.htaccess` redirects HTTP to HTTPS (T-16) |
| Input validation | done | The form checks name (2+), e-mail (pattern) and message (10–1000) in the browser; texts are inserted only with textContent / encodeURIComponent, never innerHTML; the language from ?lang= is whitelisted (T-06, review "Checked and OK") |
| Secret handling | done | No server code, so no secrets exist; no credentials in the repository or in submission.yml; check_tsis W2 PASS |
| Authentication (`none`, or the threat model) | none | No login: the site publishes only public data, so nothing needs protecting |
| Graceful failure | done | Missing dictionary → English fallback; missing app.js → page shown after 1.5 s; unknown URL → 404 page; mail application missing → the address is shown as a plain link (T-14, T-15) |
| Backup of source files | done | The source is in Git (branch tsis-01 on GitHub), a local copy on my laptop, and the deployed copy on InfinityFree |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The full assignment (handout + README in the zip) at the start; then report.md §2 with FR, NFR and AC IDs named in every prompt |
| Repository map | The tsis-01 template folder (zip) and later the sitemap of §4.1; site/README.md and AGENTS.md describe the structure for any agent |
| Constraints | Stated in the prompts: static only, InfinityFree, no frameworks, texts only in i18n files, never phone / personal e-mail / student ID / address / grades, do not invent anything |
| Relevant files | Named in each prompt: report.md §2 and §4 for the first version, the axe output and css/style.css for debugging, js/app.js for refactoring, site/ and report.md §1–§4 for the review |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
You are an independent code reviewer. Do NOT modify any files; read only.

The student's request, verbatim: "Act as a code reviewer agent. Review site/ against my requirements FR-01..FR-10 and NFR-01..NFR-07, security, accessibility and maintainability. List findings with file and line, severity and a suggested fix."

Context you are given:
- The code: /home/claude/work/tsis-01/site/ (static HTML pages, css/style.css, js/app.js, i18n/kk.js ru.js en.js, .htaccess, README.md, AGENTS.md). It is deployed as static files on InfinityFree (Apache) at https://bekzada-kbtu.page.gd.
- The requirements: /home/claude/work/tsis-01/report.md, section 2.2 (FR-01..FR-10, NFR-01..NFR-07) and section 2.3 (AC-01..AC-10). Read only sections 1–4 of that report.
- Constraints: static only, no frameworks, no server code, free hosting, texts must live only in i18n files (NFR-07), no private data (NFR-04).
- A local copy is served at http://localhost:8765/ if you want to run things (Chrome at /usr/bin/google-chrome, Python playwright installed, axe-core at /home/claude/work/tools/node_modules/axe-core/axe.min.js). Running is optional.

Review against: each FR and NFR, security (HTTPS, headers, injection/XSS in the JS, mailto construction, external links), accessibility (WCAG 2.1 AA: names, labels, focus, contrast, landmarks, lang), maintainability (duplication, structure, consistency of i18n keys across kk/ru/en).

Output format (plain text, no preamble): a numbered list of findings. For each: ID (R-1, R-2…), severity (high / medium / low), file:line, the requirement or area it concerns, what is wrong (concrete evidence), and a suggested fix. Then a short list "Checked and OK" naming requirements you verified as met. Be precise and do not invent problems: every finding must point to real code you read. Aim for 6–12 findings max, most important first.
```

The agent was a separate Claude agent with a fresh context (it had not seen how the code was written).
Its complete answer is Exchange 7 in ai-evidence.md. I verified R-1 myself (privacy.html?lang=ru,
scrollWidth 408 at 320 px) before deciding.

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | R-1: "Конфиденциальность" overflows at 320 px; add overflow-wrap/hyphens and a smaller minimum font size | accepted | Real AC-07/NFR-01 failure that my own test missed (it checked only kk) | T-08 FAIL → T-09 PASS; css/style.css `.page-head h1`; commit @@CP4@@ |
| 2 | R-2: the focus ring of ҚАЗ/РУС/ENG is clipped by overflow:hidden | accepted | AC-10 requires a visible focus on every button | `.lang` without overflow; R2-focus check PASS; T-12 |
| 3 | R-3: the logo's aria-label does not contain the visible text "SB" (axe serious) | accepted | NFR-03 says 0 serious violations | brand.home = "SB — Sultan Bekzada, Home" in 3 files; T-11 axe {} |
| 4 | R-5: footer name in Latin on kk/ru pages, English aria-label on Contact, HTML meta differs from en.js | accepted | FR-02 and NFR-07: every text must change with the language | footer uses `home.name`; new key `contact.links.label`; meta text equal to en.js |
| 5 | R-7: the form's success message stays in the old language after switching | accepted | FR-02 "changes all texts" | statusKey in js/app.js; R7-status check PASS |
| 6 | R-4: remove "Robotics" and the two academic hobbies because the report does not list them | corrected | They are true (I told the assistant myself); instead of removing them I made "Robotics" concrete (club, competitions, republican olympiad) and added them to the report | ach.robotics in 3 dictionaries; report §3.1/§3.2 updated |
| 7 | R-8: if app.js fails the page stays invisible; set the "js" class from app.js | corrected | The first version of the fix caused a layout shift (Lighthouse CLS 0.339, contact performance 83 < NFR-06); corrected with a CSS fallback that shows the page after 1.5 s | T-14; Lighthouse contact 100, CLS 0 |
| 8 | R-10: long mailto URLs may be cut by some mail clients | corrected | Instead of new JS logic I lowered the message limit from 2000 to 1000 characters | contact.html maxlength="1000" |
| 9 | Live host sets a cookie, the Privacy page says "no cookies" | accepted | It would be a false statement on my site | privacy.storage.text updated in 3 languages |
| 10 | R-6: add Content-Security-Policy and HSTS headers to .htaccess | rejected | I cannot verify before the deadline that InfinityFree passes these headers, and a wrong CSP can break the live site; kept as a known limitation and next improvement | §9.1 Known limitations |
| 11 | R-9: keep the e-mail address in one place only | rejected | Low risk for a one-person site; documented in AGENTS.md instead of adding placeholder logic | site/AGENTS.md "Conventions" |
| 12 | html-validate unique-landmark / empty-heading on source files | rejected | False positives of the keys-only design (texts filled by JS); fixing them would put texts back into HTML and break NFR-07 | Rendered-DOM validation has no such errors; §4.4 decision 2 |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://bekzada-kbtu.page.gd |
| Final commit | @@CP5@@ |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free plan: a shared certificate for the free subdomain (no custom SSL); a JavaScript bot check and a technical cookie on the first visit, so automated tools cannot reach the site (Lighthouse and axe were run locally); no PHP mail; daily usage limits; the host had a 502 incident and a DNS error while I created the account |
| Known limitations | After every change to CSS or JS the `?v=` version must be raised, or visitors keep old cached files (T-19); texts need JavaScript (a trilingual noscript notice is shown); no Content-Security-Policy or HSTS header yet (R-6); the form depends on the visitor's mail application; automated checks ran on a local copy, the public URL was checked by hand |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | kk, ru, en on all pages, the page is kept when switching; screenshots lang-kk.png, lang-ru.png, lang-en.png |
| Every navigation path | PASS | All menu items, home cards, footer links and the 404 link Home |
| Every asset (images, fonts, styles) | PASS | CSS, JS, three dictionaries and the favicon load; no web fonts are used; a cached old dictionary showed keys after re-upload (T-19), fixed with versioned links (T-20) |
| Every form | PASS | Errors appear in the page language; a valid form opened the mail application (me and a friend) |
| Mobile layout | PASS | iPhone Safari: one column, menu button opens the navigation (launch-mobile.png) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The final run of check_tsis.py is clean |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

I started with one detailed prompt that set the structure: seven pages, three languages with a separate dictionary file for each, and a contact form that works through mailto. I left the projects section empty with "(...)" because I hadn't decided what to put there yet. The first version worked right away, but I found a few problems when i checked it. The chart labels were only in English, and the code had an extra key and an unused class. After that I added more content: course topics for seven subjects, hobbies split into personal and academic, and a robotics section . The final site has seven pages in three languages, with 132 keys in each dictionary.

It wasnt enough for me that the code "looked right," so I tested the site after it was live: in Chrome on my computer and in Safari on my iPhone. I went through six pages in each of the three languages and made sure that switching the language keeps you on the same page. First I submitted the form with empty fields, and it showed error messages. With the fields filled in, it opened the mail app. The address /abc shows my own 404 page, and http:// redirects to https;// by itself. I asked a friend to open the site on his laptop and phone. He sent me an email, opened my GitHub and didn't find any problems. Besides checking by hand, I ran 20 automated tests, axe, Lighthouse and an HTML validator.

The most useful bugs were the ones you can't see. The contrast of my amber color was 4.47, and the minimum is 4.5. You can't tell the difference by looking, and changing one color variable fixed it. On a 320 px screen, the word «Конфиденциальность» took up 408 px and broke the layout. My test only checked the Kazakh version, so an AI reviewer agent found this problem instead. It showed me that a test only checks what I put into it. The second lesson was that fixing one problem can cause another. If the app.js file failed to load, the page stayed invisible, even with JavaScript turned on. When I fixed this, the fix caused a layout shift, and my Lighthouse score dropped to 83. After I uploaded the site again, it showed keys like subj.ads.desc instead of text, because the browser was using an old dictionary from its cache. Adding a version number (?v=) to the file address solved it. The InfinityFree hosting had its own issues: I got a DNS error when creating the site, and my archive unpacked into a subfolder called soft.

The site has some weak points. The text loads from the dictionaries, so without JavaScript you cant see it. I didnt add the CSP and HSTS security headers because I couldnt test them on the hosting before the deadline, and a setting I hadnt tested could break the site. The form only works through the user's mail app. I ran the automated tests only on my own computer because the hosting blocks bots. The free hosting uses a shared certificate, has limits and sometimes goes down.

In the next version I want to set up CSP and HSTS, add my own projects with code on GitHub and links, and make a dark theme. My main takeaway: launching a site quickly is only the beginning. Most of the real work is testing it on real devices, in every language and on different screen sizes.

