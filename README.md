# AI Project Portfolio

A responsive static website built for **Experiment 1** of **Intelligent Web Designing (01AL0501)** at Marwadi University.

**Student:** Kashyap Agravat  
**Enrollment / Student No.:** 92400193036

This repository is a Git-hosted “AI Project Portfolio.” It presents sample, course-aligned AI project ideas (sentiment analysis, image classification, a Chart.js dashboard, and a voice-to-text app). These cards are generic examples from the practical syllabus, not a record of completed professional work.

## Features

- Semantic HTML5 layout (`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 Flexbox and Grid, with media queries for a responsive layout
- Mobile navigation toggle
- Dark / light colour theme, remembered with `localStorage` (and a first-visit fallback to `prefers-color-scheme`)
- Project cards that can be filtered by category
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

The following commands were run in this repository. The user name and a placeholder email are set **locally for this repo only** (they do not change your global Git identity):

```bash
git init -b main
git config user.name "Kashyap Agravat"
git config user.email "kashyap.agravat@example.com"
git add index.html css/style.css js/main.js README.md
git commit -m "Initial commit: responsive AI Project Portfolio site"
git checkout -b feature/dark-mode
# dark/light theme with localStorage was added on this branch
git add index.html css/style.css js/main.js README.md
git commit -m "Add dark/light theme toggle with localStorage"
git checkout main
git merge feature/dark-mode
```

Inspect the history with:

```bash
git log --oneline --graph --all
```

## Publish on GitHub and enable GitHub Pages

These steps are written here so the site can be published later. Replace `<your-username>` and `<repository-name>` with your actual GitHub username and repository name.

1. Sign in to [GitHub](https://github.com) and create a new **empty** repository (do not add a README, licence, or `.gitignore`, so the local history stays easy to push).
2. In this project folder, add the remote and push the `main` branch:

```bash
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

   If GitHub shows an SSH remote instead, the equivalent is:

```bash
git remote add origin git@github.com:<your-username>/<repository-name>.git
git push -u origin main
```

3. On GitHub, open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set the branch to `main` and the folder to `/ (root)`, then click **Save**.
6. After a short wait, the site is available at:

```
https://<your-username>.github.io/<repository-name>/
```

If the repository is named `<your-username>.github.io`, the site is served from `https://<your-username>.github.io/`.

Optional: after the first push you can also publish later updates with `git push`.

## Technologies

- HTML5, CSS3, JavaScript (ES6+)
- Google Fonts (Sora, IBM Plex Mono) loaded from a CDN
- Git and GitHub Pages

## Course

Intelligent Web Designing (01AL0501), Marwadi University.
