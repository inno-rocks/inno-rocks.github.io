# CLAUDE.md

## Working directory

Always work in `./.tmp/` (relative to the repo root) for scratch files, downloads and
intermediate results. `.tmp/` is git-ignored and excluded from the Jekyll build.

## Editing the site

- Page copy: `_data/content.yml` (sections), `_data/site.yml` (company, emails, Instagram),
  `_data/navigation.yml` (header menu), `_data/insights.yml` (articles, Markdown body).
- Layout: `index.html`, `_layouts/default.html`, `_includes/`. Styles: `assets/style.css`.
- Only add a menu entry when the section really exists. Don't put internal prices or
  unapproved client names on the site.
- Images must be WebP.
