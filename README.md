# AY Gross / builds

An Astro portfolio of public projects from [pupontech](https://github.com/pupontech), hosted on GitHub Pages.

## Local development

```sh
npm ci
npm run dev
```

## Update projects

With GitHub CLI installed and authenticated, run `npm run sync`. This reads public repository metadata only, saves it to `src/data/projects.json`, and never exposes a token to visitors. Commit the updated file to deploy.

Projects are grouped by purpose in `src/data/categories.json`. Every public project must appear in exactly one category there, in the order it should be listed. `npm run build` fails with a clear message if a project is missing or duplicated, and `npm run sync` prints a reminder for new repositories that still need a category. Featured projects and their headlines are curated in `src/pages/index.astro`.

`npm run build` produces `dist/`. Pushes to `main` deploy via `.github/workflows/pages.yml`. GitHub Pages must use the GitHub Actions source. Change `site` and `base` in `astro.config.mjs` if moving the repository or using a custom domain.

## Styling and components

Styling is utility-first with Tailwind CSS v4 through `@tailwindcss/vite`. The CSS-first `@theme` in `src/styles/global.css` owns the palette, font, fluid type ramp, corner radii, named breakpoints, toolbox shadow, and unpack animation. Astro components compose Tailwind utilities from those tokens (`bg-primary`, `text-feature-foreground`, `rounded-feature`, `tablet:grid-cols-2`, `aria-pressed:bg-primary`, and so on). `global.css` keeps only a small base layer for document defaults, focus outlines, selection, and reduced motion, plus the keyframes. The `.project` and `.category-count` hooks stay as plain class names for the directory script.

The theme and utility imports intentionally omit Preflight to preserve browser defaults. Source scanning is limited to `src/pages` and `src/components`; repository data and installed agent skills do not contribute utilities.

`FeaturedProject.astro` accepts a project, title, label, category, and one of three explicit tones: `primary`, `sage`, or `lime`. `ProjectRow.astro` renders repository metadata and search text. `CategoryFilters.astro` renders the accessible category buttons with counts. `Icon.astro` holds the shared inline SVG icons. The page owns the shared filter and search state; `src/lib/projects.ts` joins the repository data with the curated category list.
