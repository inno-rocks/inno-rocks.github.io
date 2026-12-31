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
| Styles, gallery and inquiry form | `assets/style.css`, `assets/main.js` |
| Selected work and gallery photos | `work` in `_data/content.yml`, `assets/work/worlds-2022/` |
| Hero photo | `assets/hero-development.webp` |

## Inquiry delivery

Set `formspree_id` in `_data/site.yml` to the public ID from the Formspree form URL (`https://formspree.io/f/ID`). Set it to `null` to keep the email and Instagram options without posting to Formspree. Keep the `[IRWEB01] INNO ROCKS website inquiry` subject prefix in sync with the Gmail forwarding filter. The addresses in `emails` control direct email links only.

## Deployment

Pushing to `main` deploys automatically to GitHub Pages through
`.github/workflows/jekyll.yml` (build with `actions/jekyll-build-pages`, publish `_site/`).
In the repo settings, set **Pages → Source** to **GitHub Actions** once.
