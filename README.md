# OJH Design Pipeline

3D environment art, AI-assisted production, and content automation portfolio.

**Live site:** https://jay13751.github.io/

## Development

```bash
npm install
npm run dev
npm run check
npm run build
```

## Content editing

Site copy and entries live in `content/` and are edited with [Pages CMS](https://app.pagescms.org/), configured by `.pages.yml`. Each save commits to `main` and triggers the deployment.

## Deployment

Pushing to `main` runs the GitHub Actions workflow and deploys the static site to GitHub Pages.
