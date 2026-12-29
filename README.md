# INNO ROCKS

Jekyll source for the INNO ROCKS one-page site (inno-rocks.github.io).

## Local development

```bash
bundle install
bundle exec jekyll serve   # or ./run.sh
```

## Where to edit

| What | File |
| --- | --- |
| Section copy (hero, services, FAQ…) | `_data/content.yml` |
| Company, emails, Instagram | `_data/site.yml` |
| Header menu | `_data/navigation.yml` |
| Insights articles (Markdown) | `_data/insights.yml` |
| Layout | `index.html`, `_layouts/default.html` |
| Styles / inquiry-form script | `assets/style.css`, `assets/main.js` |
| Hero photo | `assets/hero-development.webp` |

## Deployment

Pushing to `main` deploys automatically to GitHub Pages through
`.github/workflows/jekyll.yml` (build with `actions/jekyll-build-pages`, publish `_site/`).
In the repo settings, set **Pages → Source** to **GitHub Actions** once.
