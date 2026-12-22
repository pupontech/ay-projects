# AY Gross / builds

An Astro portfolio of public projects from [pupontech](https://github.com/pupontech), hosted at [tools.aygross.xyz](https://tools.aygross.xyz) on the aygross VPS via Easypanel.

## Local development

```sh
npm ci
npm run dev
```

## Update projects

The VPS checks public repositories owned by pupontech every 15 minutes using the GitHub API without credentials. It includes forks and repositories without descriptions, skips archived repositories and ay-projects, and automatically groups new projects by GitHub topics, repository name, description, then language. Unclear matches go to Apps & experiments. Manual assignments always win. Run `node --experimental-strip-types --test scripts/categories.test.mjs` to test the rules. A successful refresh removes entries that are no longer public. Run `npm run sync` to refresh the local snapshot. Production refreshes a temporary copy and never pushes data to GitHub.

Edit src/data/categories.json to curate groups and src/pages/index.astro to feature tools. Missing repositories are skipped. Duplicate assignments fail the build.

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

The systemd timer runs scripts/refresh.sh against a root-owned source snapshot. A digest of the snapshot and fetched data avoids unnecessary builds. The script checks project links before deployment and restores the previous image if deployment or live HTML verification fails.

To install a reviewed site or category change on the VPS, run these commands from the Linux checkout. The timer refreshes metadata only and does not pull source code. Docker must have node:22-alpine available for the fetch step.

```sh
git pull --ff-only
sudo install -d /opt/ay-projects-sync
git archive HEAD | sudo tee /opt/ay-projects-sync/site.tar.new >/dev/null
sudo mv /opt/ay-projects-sync/site.tar.new /opt/ay-projects-sync/site.tar
sudo install -m 644 scripts/refresh.sh /opt/ay-projects-sync/
sudo install -m 644 scripts/ay-projects-sync.{service,timer} /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl start ay-projects-sync.service
sudo systemctl enable --now ay-projects-sync.timer
systemctl list-timers ay-projects-sync.timer
sudo journalctl -u ay-projects-sync.service -n 20
```

The service currently runs via this Compose + Traefik setup and is not registered in the Easypanel dashboard. The old GitHub Pages workflow has been removed; `https://pupontech.github.io/ay-projects/` stays on its last Pages deployment and is no longer updated by pushes to `main`.
