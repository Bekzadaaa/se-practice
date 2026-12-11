# Sultan Bekzada — personal website (TSIS #01)

A static personal website in Kazakh, Russian and English: Home, About, Education, Projects,
Contact, Privacy and a 404 page. Live at https://bekzada-kbtu.page.gd (InfinityFree, free subdomain).

## Structure

```
site/
├── index.html, about.html, education.html, projects.html, contact.html, privacy.html, 404.html
├── css/style.css        one stylesheet for every page
├── js/app.js            language switch, navigation menu, contact form validation + mailto
├── i18n/kk.js ru.js en.js   every visible text, one dictionary per language, same keys
├── img/favicon.svg
├── .htaccess            HTTPS redirect, 404 page, security headers (Apache / InfinityFree)
├── README.md            this file
└── AGENTS.md            instructions for AI assistants working on this code
```

## How to run locally

No build step and no dependencies.

```
cd site
python -m http.server 8000
# open http://localhost:8000/
```

(Opening the files directly also works; the 404 page and `.htaccess` only work on the server.)

## How to deploy (InfinityFree)

1. Log in to the InfinityFree client area → the account → **File Manager** (or FTP).
2. Open `htdocs/`, delete the default `index2.html` if it exists.
3. Upload **the contents** of `site/` (not the folder itself), including the hidden `.htaccess`.
4. Open https://bekzada-kbtu.page.gd and check all three languages.

## Languages

A text is added by putting the same key into `i18n/kk.js`, `i18n/ru.js` and `i18n/en.js`, and
`data-i18n="key"` on the element. The language comes from `?lang=`, then localStorage, then `en`.

## Licences of reused parts

None: no template, CSS framework, icon set, web font or library. System fonts; the monogram,
favicon and the figure on the home page are original SVG written for this site.
