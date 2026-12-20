# AY Gross / builds

An Astro portfolio of public projects from [pupontech](https://github.com/pupontech), hosted at [tools.aygross.xyz](https://tools.aygross.xyz) on the aygross VPS via Easypanel.

## Local development

```sh
npm ci
npm run dev
```

## Update projects

With GitHub CLI installed and authenticated, run `npm run sync`. This reads public repository metadata only, saves it to `src/data/projects.json`, and never exposes a token to visitors. Commit the updated file to deploy.

Projects are grouped by purpose in `src/data/categories.json`. Every public project must appear in exactly one category there, in the order it should be listed. `npm run build` fails with a clear message if a project is missing or duplicated, and `npm run sync` prints a reminder for new repositories that still need a category. Featured projects and their headlines are curated in `src/pages/index.astro`.

## Styling and components

Styling is utility-first with Tailwind CSS v4 through `@tailwindcss/vite`. The CSS-first `@theme` in `src/styles/global.css` owns the palette, font, fluid type ramp, corner radii, named breakpoints, toolbox shadow, and unpack animation. Astro components compose Tailwind utilities from those tokens (`bg-primary`, `text-feature-foreground`, `rounded-feature`, `tablet:grid-cols-2`, `aria-pressed:bg-primary`, and so on). `global.css` keeps only a small base layer for document defaults, focus outlines, selection, and reduced motion, plus the keyframes. The `.project` and `.category-count` hooks stay as plain class names for the directory script.

The theme and utility imports intentionally omit Preflight to preserve browser defaults. Source scanning is limited to `src/pages` and `src/components`; repository data and installed agent skills do not contribute utilities.

`FeaturedProject.astro` accepts a project, title, label, category, and one of three explicit tones: `primary`, `sage`, or `lime`. `ProjectRow.astro` renders repository metadata and search text. `CategoryFilters.astro` renders the accessible category buttons with counts. `Icon.astro` holds the shared inline SVG icons. The page owns the shared filter and search state; `src/lib/projects.ts` joins the repository data with the curated category list.

## Deployment

Production runs at `https://tools.aygross.xyz` on the aygross VPS (`159.195.23.224`) through Docker Compose and Traefik alongside Easypanel. `astro.config.mjs` sets `site` and `base` for the root domain.

- `Dockerfile` builds the static site with Node 24 and serves `dist/` with nginx on port 80.
- `nginx.conf` serves long-lived caching for `/_astro/`, no-cache HTML, security headers, and a `/healthz` endpoint.
- `public/` is copied into the image and served from the site root (favicon and `robots.txt`).
- On the VPS, the app is defined at `/etc/easypanel/projects/aygross/tools/code/docker-compose.yml` (Compose project `aygross_tools`, container `ep-managed-tools`, image `local/ay-projects:latest`, network `easypanel`).
- Traefik routers `http-tools` and `https-tools` live in `/etc/easypanel/traefik/config/aygross-apps.yaml`; HTTPS uses Let's Encrypt and proxies to `ep-managed-tools:80`.

Deploy updates from the VPS checklist:

```sh
ssh aygross-vps
cd ~/ay-projects
git pull
sudo docker build -t local/ay-projects:latest .
sudo docker compose -p aygross_tools -f /etc/easypanel/projects/aygross/tools/code/docker-compose.yml up -d
curl -fsS https://tools.aygross.xyz/healthz
```

The service currently runs via this Compose + Traefik setup and is not registered in the Easypanel dashboard. The old GitHub Pages workflow has been removed; `https://pupontech.github.io/ay-projects/` stays on its last Pages deployment and is no longer updated by pushes to `main`.
