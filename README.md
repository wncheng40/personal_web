# Weilin Cheng — Portfolio

Single-page portfolio (white ground, data-viz accents) rebuilt from the Google Sites version.

## Preview locally

```bash
cd ~/portfolio
python3 -m http.server 4173
# open http://127.0.0.1:4173/
```

## Structure

```
portfolio/
├── index.html
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/project-1.png … project-8.png
```

## Sections

- Hero — name, positioning line, quick facts, animated chart card
- About — story, facts, 100+ clients stat
- Skills — analysis, BI, data engineering, applied AI
- Projects — 8 work samples with links where available
- Experience — 4 roles / education entries
- Contact — email, LinkedIn, GitHub, Tableau, Kaggle

## Deploy to GitHub Pages

1. Create a new repo (e.g. `wncheng40/portfolio`).
2. Push the contents of this folder to `main`.
3. Repo Settings → Pages → Source: `Deploy from a branch` → `main` / `/ (root)`.
4. The site appears at `https://wncheng40.github.io/portfolio/`.
5. To use `wlc.gd.edu.kg`, add a `CNAME` file containing `wlc.gd.edu.kg`, then point the domain's DNS to GitHub Pages.

## To confirm / replace

Project titles and descriptions were inferred from the current site's thumbnails and GitHub repos.
Replace with the exact titles, one-line descriptions, and direct links (Tableau viz URLs, repo URLs)
where available. Project images are 266×266 screenshots of the current embeds — higher-resolution
originals will look sharper.
