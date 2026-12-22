import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const repos = JSON.parse(execFileSync('gh', ['repo','list','pupontech','--visibility=public','--limit','200','--json','name,description,url,primaryLanguage,isFork,isArchived'], { encoding:'utf8' }));
// Use README summaries where the repository description is just a name or keyword.
const summaries = new Map([
  ['UsbSpeedWatch', 'Shows USB drive connection speeds in the Windows tray and warns when a drive connects below its expected speed.'],
  ['BOOTFIXPREMIUM_GITHUB', 'BootFix diagnoses and repairs common Windows startup problems, including damaged boot files and stuck Safe Mode settings.'],
]);
const projects = repos.filter(p => !p.isArchived && p.description && p.name !== 'ay-projects').map(p => ({ name:p.name, description:summaries.get(p.name) ?? p.description, url:p.url, language:p.primaryLanguage?.name ?? 'Other', fork:p.isFork }));
writeFileSync(new URL('../src/data/projects.json', import.meta.url), JSON.stringify(projects,null,2) + '\n');
console.log(`Saved ${projects.length} public projects.`);

const categories = JSON.parse(readFileSync(new URL('../src/data/categories.json', import.meta.url), 'utf8'));
const categorized = new Set(categories.flatMap(category => category.projects));
const names = new Set(projects.map(project => project.name));
const uncategorized = projects.filter(project => !categorized.has(project.name)).map(project => project.name);
const stale = [...categorized].filter(name => !names.has(name));
if (uncategorized.length) {
  console.warn(`Add these projects to src/data/categories.json before building: ${uncategorized.join(', ')}`);
}
if (stale.length) {
  console.warn(`Remove stale entries from src/data/categories.json: ${stale.join(', ')}`);
}
