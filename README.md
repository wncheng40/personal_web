# Weilin Cheng — Portfolio

Single-page portfolio (white ground, data-viz accents) rebuilt from the Google Sites version.
Live at **https://wlc.gd.edu.kg** (custom domain) — also served at https://wnceng40.github.io.

## Repo & deploy

This is the GitHub Pages **user site** repo `wncheng40/wncheng40.github.io`.

- Deploy: GitHub Pages, Source = `Deploy from a branch`, branch `main`, `/ (root)`
- Custom domain: `wlc.gd.edu.kg` via the `CNAME` file at repo root
  - DNS: `wlc.gd.edu.kg` → `CNAME wnceng40.github.io`
  - Enable **Enforce HTTPS** in Settings → Pages once the certificate is issued

## Preview locally

```bash
cd ~/portfolio
python3 -m http.server 4173
# open http://127.0.0.1:4173/
```

## Structure

```
portfolio/
├── index.html                      # single-page site (About / Skills / Projects / Experience / Contact)
├── CNAME                           # wlc.gd.edu.kg
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── img/
│       ├── portrait.jpg            # arch-vignetted portrait
│       ├── project-1..8.jpg        # project card thumbnails
│       ├── co2-dashboard.jpg       # CO2 Power BI dashboard screenshot
│       └── hub-2..4.jpg            # Applicant Hub UI screenshots
└── projects/
    ├── co2-emissions/index.html    # U.S. CO2 Emissions Analysis (Power BI case study)
    └── applicant-hub/index.html    # Applicant Management Hub (Zoho Sheet)
```

## Notes for editing

- **Project cards** live in the `#projects` grid in `index.html`; two cards link to the internal
  pages under `projects/`, the rest link out (Tableau, GitHub, Kaggle, external demos).
- **CSS / image caching**: when you change `style.css` or an image, bump the `?v=` query string in
  the `<link>` / `src` references (e.g. `style.css?v=12` → `?v=13`), then hard-refresh
  (`Cmd + Shift + R`).
- **CO2 page**: opens with the project goal → why → data (Kaggle dataset link) → dashboard →
  findings → process. The `.pbix` download links to the Google Drive file.
- **Applicant Hub page**: problem → solution → zigzag how-to (alternating text/image rows,
  stacks vertically on mobile). The live demo is linked via a button to the Zoho Sheet
  published URL, not embedded.
