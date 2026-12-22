#!/bin/bash
set -euo pipefail
cd /opt/ay-projects-sync
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
tar xf site.tar -C "$work"
cd "$work"
docker run --rm --read-only --user node --cap-drop ALL \
  -v "$work/scripts:/scripts:ro" node:22-alpine node /scripts/sync-projects.mjs --stdout > src/data/projects.json
digest=$(sha256sum /opt/ay-projects-sync/site.tar src/data/projects.json | sha256sum | cut -d' ' -f1)
current=$(docker inspect -f '{{.Image}}' ep-managed-tools)
if [[ $(docker inspect -f '{{index .Config.Labels "catalog.digest"}}' "$current") == "$digest" ]]; then
  echo "No catalog changes"
  exit 0
fi

image=local/ay-projects
docker build --pull=false --label "catalog.digest=$digest" -t "$image:candidate" .
docker run --rm --entrypoint cat "$image:candidate" /usr/share/nginx/html/index.html > expected.html
python3 - <<'PY'
import json
html = open('expected.html').read()
projects = json.load(open('src/data/projects.json'))
for project in projects:
    if f'href="{project["url"]}"' not in html:
        raise RuntimeError(project['name'])
print(f'Checked {len(projects)} links')
PY
compose=(docker compose -p aygross_tools -f /etc/easypanel/projects/aygross/tools/code/docker-compose.yml up -d --no-deps app)
docker tag "$current" "$image:previous"
docker tag "$image:candidate" "$image:latest"
if "${compose[@]}" && curl -fsS --max-time 10 --retry 5 --retry-all-errors https://tools.aygross.xyz/ -o live.html && cmp expected.html live.html; then
  echo "Published and verified catalog"
else
  echo "Restoring previous catalog" >&2
  docker tag "$current" "$image:latest"
  "${compose[@]}"
  exit 1
fi
