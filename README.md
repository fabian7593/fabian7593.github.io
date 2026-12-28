# Fabián Rosales · Portfolio

**Live:** https://fabian7593.github.io/

My personal portfolio: one page, English and Spanish, with a 3D "from zero to production"
walkthrough, an animated view of an AI system in production, projects, experience and a
one-screen CV.

It is built with **plain HTML, CSS and JavaScript**. No framework, no npm, no build step.
What you see in the editor is exactly what runs in the browser.

| Piece | What it is |
|---|---|
| HTML | `index.html`: the page skeleton, sections in order, mostly empty |
| CSS | `css/styles.css`: every style, with colors and fonts as CSS variables |
| JavaScript | `js/*.js`: plain ES5 scripts, no modules, no bundler |
| 3D | [three.js r128](https://threejs.org/) from the cdnjs CDN, used only by the 3D loop |
| Font | Inter from Google Fonts (falls back to system fonts offline) |
| Hosting | GitHub Pages, straight from the `main` branch |

---

## Run it on your computer

Option 1. Double-click `index.html`. That's it.

Option 2. Serve the folder (closer to how GitHub Pages serves it):

```bash
# Python (already installed on most machines)
python -m http.server 8000
# then open http://localhost:8000
```

Or use the **Live Server** extension in VS Code: right-click `index.html` → *Open with Live Server*.
It reloads the page every time you save.

---

## Folder structure

```
index.html            the page: header, empty sections, script tags (order matters)
css/
  styles.css          all the styles; colors and fonts in :root at the top
js/
  content.js          ALL texts and data, in Spanish and English  ← you edit this one most
  content-ai.js       texts for the 3D loop and the AI section; also replaces a few values of content.js
  loop3d.js           draws the 3D loop with three.js (only drawing, no text)
  app.js              reads the content and builds every section; runs the animations
assets/
  cv/                 the PDF resumes (EN and ES) behind the "Resume" button
  shots/              screenshots and logos for the project cards
  foto-*.jpg          the two photos in About
  reel.mp4            the 20-second intro video (also on YouTube; the page plays it from there) + reel-poster.jpg
  og.jpg              the preview image LinkedIn and WhatsApp show when you share the link
  favicon.svg         the tab icon
.nojekyll             tells GitHub Pages to serve the files as they are
```

## How the page gets built

The scripts load in this order (see the bottom of `index.html`):

```
three.js (CDN) → content.js → content-ai.js → loop3d.js → app.js
```

1. `content.js` creates one big object, `window.CONTENT`, with every text in both languages.
2. `content-ai.js` adds the AI and 3D-loop texts to that same object.
3. `loop3d.js` defines `window.Loop3D`, the function that draws the 3D scene.
4. `app.js` reads `CONTENT`, writes the HTML of each section and starts the animations.

So the HTML file has almost no text. To change what the page says, change `js/content.js`.

---

## Edit the content

A text is written in one of two ways:

```js
name: "Wizard Player"                                    // same in both languages
short: { es: "Texto en español", en: "Text in English" } // one per language
```

In `content-ai.js` texts use a helper with **English first**: `L('Skills', 'Tecnologías', 'Tecnologias')`
(English, Spanish, Portuguese).

Save, then reload the browser (Ctrl+F5 to skip the cache).

| I want to change... | Where |
|---|---|
| Name, alias, page title | `content.js` → `meta` |
| WhatsApp, email, LinkedIn, GitHub, YouTube | `content.js` → `links` |
| The resume PDFs | put the new files in `assets/cv/` and point `links.cv` to them (names end in the year: `-2027.pdf`) |
| The photos in About | `assets/foto-*.jpg` (4:5, vertical) and `links.photo` |
| Hero sentence | `content.js` → `hero` |
| Hero small line "AI · Backend · Web..." | `content-ai.js` → `C.hero.kicker` |
| Projects | `content.js` → `projects.items` (the first one is the big card) |
| Experience | `content.js` → `experience.items` |
| Skills | `content.js` → `skills.groups` |
| Services | `content.js` → `services` |
| Education, courses, facts about me | `content.js` → `about` |
| The 3D loop steps | `content-ai.js` → `C.loop` |
| The AI section (8 steps, console lines, OWASP) | `content-ai.js` → `C.hood` |
| Colors, font, spacing | `css/styles.css` → `:root` at the top |

### Add a project

Copy this into `projects.items` in `content.js`. Only `kind`, `name` and `short` are required.

```js
{
  kind: { es: "Código abierto", en: "Open source" },
  year: "2026",
  name: "Project name",
  short: { es: "Una o dos líneas para la tarjeta.", en: "One or two lines for the card." },
  text: { es: "Descripción completa.", en: "Full description." },     // shown in "Details"
  stats: [ { v: "534", k: { es: "rutas de API", en: "API routes" } } ], // big numbers (they count up on the first card)
  facts: [ { es: "Un dato", en: "A fact" } ],
  stack: ["TypeScript", "Node.js"],
  url: "https://github.com/fabian7593/...", linkLabel: "GitHub",
  shots: [ { src: "assets/shots/my-project-1.jpg", alt: { es: "…", en: "…" } } ]
},
```

### Add a video

**In "Videos I made"** (`videos.items` in `js/content.js`): upload it to YouTube and use its id (what comes after `v=` or `youtu.be/`). The page shows the poster, and the YouTube player loads when the visitor taps play.

```js
{
  yt: "H7EWc8NeKSA", poster: "assets/my-video.jpg",
  kind: { es: "Animación · 1:30", en: "Animation · 1:30" },
  title: { es: "Título", en: "Title" },
  text: { es: "Una o dos líneas.", en: "One or two lines." },
  link: { url: "https://…", label: { es: "Ver más", en: "See more" } }
},
```

**Inside a project** (its `videos` list): only the YouTube id is needed (what comes after `v=` in the address). The card or its sheet shows the thumbnail, which opens YouTube. `lang` (optional) is the language spoken in the video: the one in the visitor's language is shown first.

```js
videos: [ { id: "796_B60m0cw", lang: "es", title: { es: "Título", en: "Title" } } ],
```

A project can also have a `logo` and a `slogan` (shown next to its name), and a `process` block (title, text, facts, videos) for the road to its current version: its screenshots are the ones marked `phase: "process"`.

---

## Useful addresses

| Address | What it does |
|---|---|
| `/` | the portfolio, in English (or in the language the visitor picked before) |
| `/?lang=es` | forces Spanish (`?lang=en` forces English) |
| `/#cv` | the Quick view: the whole CV on one screen, ready to print |
| `/?lang=es#cv` | Quick view in Spanish |

The visitor's language choice is saved in `localStorage` under the key `portfolio-lang-v2`.

---

## Debugging

Open the browser console with **F12** (or right-click → *Inspect* → *Console*).

| What you see | Most likely cause | Fix |
|---|---|---|
| The whole page is empty | a syntax error in `content.js` (a missing comma, quote or brace) | the console shows the file and line, e.g. `content.js:412`. Fix what you edited last |
| One section is missing | that renderer crashed | the console says which: `[portfolio] renderProjects failed: ...` |
| I changed a text and nothing happens | `content-ai.js` replaces that value, or the browser cache | search the key in `content-ai.js`; reload with Ctrl+F5 |
| The 3D loop shows a plain list | three.js did not load (offline, CDN blocked) or the visitor has "reduce motion" on | expected: it is the fallback. Check the Network tab for `three.min.js` |
| An image does not show | wrong path or wrong letter case | GitHub Pages is case sensitive: `Foto.jpg` ≠ `foto.jpg` |
| The live site shows the old version | GitHub Pages takes about a minute to rebuild, plus browser cache | check the Actions tab, then Ctrl+F5 |

Handy console commands:

```js
CONTENT                    // everything the page is showing
CONTENT.projects.items     // the projects list
```

To test without animations: DevTools → ⋮ → *More tools* → *Rendering* → *Emulate CSS prefers-reduced-motion: reduce*.

---

## Deploy

Every push to `main` publishes the site. GitHub Pages is set to **Deploy from a branch → `main` → `/ (root)`**
(Settings → Pages).

```bash
git add .
git commit -m "Update projects"
git push
```

### Using your own domain later

1. Buy the domain (for example `fabianrosales.com`).
2. Settings → Pages → *Custom domain* → type it → Save. GitHub adds a `CNAME` file to the repo.
3. At your domain registrar, add these DNS records:
   - `A` records for the root domain: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www`: `fabian7593.github.io`
4. When the certificate is ready, tick *Enforce HTTPS*.
5. Change the three `fabian7593.github.io` addresses in the `<head>` of `index.html`
   (`canonical`, `og:url`, `og:image`) to the new domain.

---

## Rules for the content

Every number, date, client and link on this site must be one I can back up in an interview.
Private repositories are not linked.

## Rights

© Fabián Rosales. You are welcome to read the code and learn from it. Please don't republish
the site or its personal content (texts, photos, resumes, videos) as your own.

---

## En español (resumen)

- **Abrirlo:** doble clic en `index.html`, o `python -m http.server 8000` y abrir `http://localhost:8000`.
- **Cambiar textos:** casi todo está en `js/content.js` (`{ es: "...", en: "..." }`). Lo del recorrido 3D y la sección de IA está en `js/content-ai.js`, donde `L()` recibe **inglés primero**. Si cambiás algo en `content.js` y no se ve, buscá la misma clave en `content-ai.js`.
- **Colores y fuentes:** variables de `:root` al inicio de `css/styles.css`.
- **Si algo falla:** F12 → Console. Página vacía = error de sintaxis en `content.js` (la consola da la línea). Sección faltante = `[portfolio] renderX failed`.
- **Publicar:** `git add . && git commit -m "..." && git push`. En un minuto está en línea.
- **Dominio propio:** ver la sección *Using your own domain later*.
