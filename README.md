# Kashyap Agravat — AI Project Portfolio

A responsive static portfolio website built for **Experiment 1** of **Intelligent Web Designing (01AL0501)** at Marwadi University.

**Student:** Kashyap Agravat  
**Enrollment / Student No.:** 92400193036

The page contains personal information, experience and education, AI projects (including research and a patent), grouped skills, certifications, and contact details. The content is taken from Kashyap Agravat’s own resume and LinkedIn profile. It is not a set of generic sample projects.

## Features

- Semantic HTML5 layout (`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 Flexbox and Grid, with media queries for a responsive layout
- Mobile navigation toggle
- Dark / light colour theme, remembered with `localStorage` (and a first-visit fallback to `prefers-color-scheme`)
- Project, research and patent cards that can be filtered by category (ML, Computer Vision, Research)
- Initials avatar (KA); no photograph
- Contact by email (`mailto:`) and LinkedIn only — no phone number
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
```

Inspect the history with:

```bash
git log --oneline --graph --all
```

## Publish on GitHub and enable GitHub Pages

These steps are written here so the site can be published later. Replace `<your-username>` and `<repository-name>` with the actual GitHub username and repository name.

1. Sign in to [GitHub](https://github.com) and create a new **empty** repository (do not add a README, licence, or `.gitignore`, so the local history stays easy to push).
2. In this project folder, add the remote and push the `main` branch:

```bash
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

3. On GitHub, open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set the branch to `main` and the folder to `/ (root)`, then click **Save**.
6. After a short wait, the site is available at:

```
https://<your-username>.github.io/<repository-name>/
```

## Technologies

- HTML5, CSS3, JavaScript (ES6+)
- Google Fonts (Sora, IBM Plex Mono) loaded from a CDN
- Git and GitHub Pages

## Course

Intelligent Web Designing (01AL0501), Marwadi University.
