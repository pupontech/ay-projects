# AY Gross / builds

An Astro portfolio of public projects from [pupontech](https://github.com/pupontech), hosted on GitHub Pages.

## Local development

```sh
npm ci
npm run dev
```

## Update projects

With GitHub CLI installed and authenticated, run `npm run sync`. This reads public repository metadata only, saves it to `src/data/projects.json`, and never exposes a token to visitors. Commit the updated file to deploy. Featured projects and their headlines are curated in `src/pages/index.astro`.

`npm run build` produces `dist/`. Pushes to `main` deploy via `.github/workflows/pages.yml`. GitHub Pages must use the GitHub Actions source. Change `site` and `base` in `astro.config.mjs` if moving the repository or using a custom domain.
