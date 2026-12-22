import { writeFileSync } from 'node:fs';

const repos = [];
for (let page = 1; ; page++) {
  const response = await fetch(
    `https://api.github.com/users/pupontech/repos?type=owner&sort=created&direction=desc&per_page=100&page=${page}`,
    { signal: AbortSignal.timeout(30000), headers: { 'User-Agent': 'ay-projects-sync' } },
  );
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  const batch = await response.json();
  if (!Array.isArray(batch)) throw new Error('Invalid repository list');
  for (const repo of batch) {
    if (repo.private !== false || repo.owner?.login !== 'pupontech' ||
        !/^[a-zA-Z0-9_.-]+$/.test(repo.name) || typeof repo.archived !== 'boolean') {
      throw new Error('Unexpected repository metadata');
    }
    repos.push(repo);
  }
  if (batch.length < 100) break;
}

// Use README summaries where the repository description is just a name or keyword.
const summaries = new Map([
  ['Blocker-recoveryattempter_twitter', 'Repairs Windows Secure Boot databases after a BIOS reset for BitLocker boot recovery.'],
  ['Script-Gui-Architecture', 'Adds a Windows GUI to existing PowerShell technician tools.'],
  ['last-used-tracker', 'Checks installed programs against Windows registry and file timestamps to estimate when each was last used.'],
  ['outlook-copy-link', 'Outlook add-in for copying a link to a message.'],
  ['UsbSpeedWatch', 'Shows USB drive connection speeds in the Windows tray and warns when a drive connects below its expected speed.'],
  ['BOOTFIXPREMIUM_GITHUB', 'BootFix diagnoses and repairs common Windows startup problems, including damaged boot files and stuck Safe Mode settings.'],
]);

const projects = repos.filter(p => !p.archived && p.name !== 'ay-projects').map(p => ({
  name: p.name,
  description: (!p.description?.trim() || ['UsbSpeedWatch', 'BOOTFIXPREMIUM_GITHUB'].includes(p.name))
    ? summaries.get(p.name) ?? 'View the project on GitHub.'
    : p.description.trim(),
  topics: [...(p.topics ?? [])].sort(),
  url: `https://github.com/pupontech/${p.name}`,
  language: p.language ?? 'Other',
  fork: p.fork,
}));
if (!projects.length || new Set(projects.map(p => p.name)).size !== projects.length) {
  throw new Error('Empty or duplicate project list');
}
const json = JSON.stringify(projects, null, 2) + '\n';
if (process.argv.includes('--stdout')) process.stdout.write(json);
else writeFileSync(new URL('../src/data/projects.json', import.meta.url), json);
