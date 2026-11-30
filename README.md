# Kashyap Agravat — AI Project Portfolio

A responsive static portfolio website built for **Experiment 1** of **Intelligent Web Designing (01AL0501)** at Marwadi University.

**Student:** Kashyap Agravat  
**Enrollment / Student No.:** 92400193036

The page contains personal information, experience and education, AI projects, a research and patent highlight, grouped skills, certifications, and contact details. The content is taken from Kashyap Agravat’s own resume and LinkedIn profile. No project, metric or fact is invented.

Live preview (GitHub Pages): https://kashyapagravat133374-collab.github.io/ai-project-portfolio/

## Features

- Semantic HTML5 layout (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Dark-first “AI lab” theme with a restrained cyan–violet accent, a subtle grain/grid, and glass-style cards (`backdrop-filter`)
- CSS custom properties for theming; a polished light theme is also available
- Dark / light colour theme, remembered with `localStorage` (and a first-visit fallback to `prefers-color-scheme`, defaulting to dark)
- Lightweight canvas neural-network background in the hero, paused when off-screen and disabled when `prefers-reduced-motion` is set
- Animated typed role line (static list of real roles if reduced motion is preferred)
- Scroll-reveal and sticky-navigation scroll-spy via `IntersectionObserver`
- CSS3 Flexbox and Grid, with media queries for desktop (1280 px), tablet (768 px) and mobile (390 px)
- Mobile navigation toggle
- Project, research and patent cards that can be filtered by category (ML, Computer Vision, Research)
- Grouped skill chips only — no invented proficiency percentages
- Initials avatar (KA); no photograph
- Contact by email (`mailto:`), a copy-email button, and LinkedIn only — no phone number
- Vanilla JavaScript (ES6+ only; no build tools or frameworks)
- Ready for GitHub Pages (static files only)

## Folder structure

```
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```

## Run the site locally

Because this is a static site, you can open `index.html` in a browser. A local server is also fine:

```bash
# from this folder
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Git workflow used in this practical

The following commands were run in this repository. The user name and a placeholder Git author email are set **locally for this repo only** (they do not change a global Git identity):

```bash
git init -b main
git config user.name "Kashyap Agravat"
git config user.email "kashyap.agravat@example.com"
git add index.html css/style.css js/main.js README.md
git commit -m "Initial commit: responsive AI Project Portfolio site"
git checkout -b feature/dark-mode
git add index.html css/style.css js/main.js README.md
git commit -m "Add dark/light theme toggle with localStorage"
git checkout main
git merge --no-ff feature/dark-mode -m "Merge branch 'feature/dark-mode'"
# later layout fixes were committed on main
git checkout -b feature/real-content
git add index.html css/style.css js/main.js README.md
git commit -m "Replace sample content with Kashyap Agravat's real portfolio details"
git checkout main
git merge --no-ff feature/real-content -m "Merge branch 'feature/real-content'"
git checkout -b feature/futuristic-redesign
git add index.html css/style.css js/main.js README.md
git commit -m "Redesign portfolio with a dark-first AI lab aesthetic"
git checkout main
git merge --no-ff feature/futuristic-redesign -m "Merge branch 'feature/futuristic-redesign'"
```

Inspect the history with:

```bash
git log --oneline --graph --all
```

## Publish on GitHub and enable GitHub Pages

These steps are written here so the site can be published later. The current live URL, once the new design is pushed, is intended to remain:

```
https://kashyapagravat133374-collab.github.io/ai-project-portfolio/
```

1. Sign in to [GitHub](https://github.com) and open the repository (or create a new empty one).
2. In this project folder, add the remote if needed and push the `main` branch:

```bash
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

3. On GitHub, open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set the branch to `main` and the folder to `/ (root)`, then click **Save**.

This repository is published on GitHub and hosted with GitHub Pages at https://kashyapagravat133374-collab.github.io/ai-project-portfolio/

## Technologies

- HTML5, CSS3, JavaScript (ES6+)
- Google Fonts (Inter, Space Grotesk, JetBrains Mono) loaded from a CDN
- Canvas 2D, IntersectionObserver, localStorage, Clipboard API
- Git and GitHub Pages

## Course

Intelligent Web Designing (01AL0501), Marwadi University.
