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

## Styling and components

Tailwind CSS v4 runs through `@tailwindcss/vite`. The CSS-first theme in `src/styles/global.css` owns the palette, font, type sizes, corner radii, and named breakpoints. Use semantic utilities such as `bg-primary`, `text-foreground`, and `rounded-feature` when adding components. Existing component styles live in the `components` cascade layer, so utility classes can override them.

The theme and utility imports intentionally omit Preflight to preserve the existing browser defaults during migration. Source scanning is limited to `src/pages` and `src/components`; repository data and installed agent skills do not contribute utilities.

`FeaturedProject.astro` accepts a project, title, label, and one of three explicit tones: `primary`, `sage`, or `lime`. `ProjectRow.astro` renders repository metadata. `LanguageFilters.astro` renders accessible filter buttons; the page owns their shared search state. Keep tone classes as complete static strings so Tailwind can discover them.
