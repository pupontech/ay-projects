import type { Category, Project, ProjectGroup } from '../types/project';

// Prefer explicit platform and purpose signals over generic language hints.
const rules: [string, RegExp][] = [
  ['extensions', /\b(webextensions?|manifest v3|mv3|(?:chrome|chromium|browser|edge|firefox|safari) (?:extensions?|add ons?|addons?)|userscripts?)\b/],
  ['security', /\b(security|antivirus|malware|ransomware|phishing|scams?|bitlocker|diagnostics?|repair|recovery|bootfix|threats?|remote access tool blocker)\b/],
  ['admin', /\b(installers?|installed programs|deployment|deploy|sysadmin|system administration|it admin|technician|printer|drivers?|rmm|active directory|group policy|intune|google workspace|windows registry)\b/],
  ['web', /\b(website|portfolio|blog|wordpress|ghost cms|publishing|landing page|static site|astro|hugo|jekyll|github pages)\b/],
  ['automation', /\b(self hosted|self hosting|automation|automate[sd]?|webhooks?|docker|homelab|cron|sync|backup|bots?|freshrss|immich|n8n|github actions?)\b/],
  ['apps', /\b(android|ios|desktop|mobile|apps?|apk|electron|widget|add in)\b/],
];

function inferCategory(project: Project): string {
  const normalize = (value: string) => value.replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ');
  const topics = (project.topics ?? []).map(normalize);
  const text = normalize(project.name + ' ' + project.description);
  return rules.find(([, pattern]) => topics.some(topic => pattern.test(topic)))?.[0]
    ?? rules.find(([, pattern]) => pattern.test(text))?.[0]
    ?? ({ Astro: 'web', PowerShell: 'admin', Batchfile: 'admin' } as Record<string, string>)[project.language]
    ?? 'apps';
}

export function buildProjectGroups(projects: Project[], categories: Category[]): ProjectGroup[] {
  const byName = new Map(projects.map(project => [project.name, project]));
  const assigned = new Set<string>();
  const groups = categories.map(({ projects: names, ...category }) => {
    const items: Project[] = [];
    for (const name of names) {
      const project = byName.get(name);
      if (!project) continue;
      if (assigned.has(name)) throw new Error(`Duplicate category assignment for ${name}`);
      assigned.add(name);
      items.push(project);
    }
    return { ...category, items };
  });

  for (const project of projects) {
    if (assigned.has(project.name)) continue;
    const id = inferCategory(project);
    const group = groups.find(group => group.id === id);
    if (!group) throw new Error(`Missing category ${id}`);
    group.items.push(project);
  }
  return groups.filter(group => group.items.length);
}
