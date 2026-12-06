import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const repos = JSON.parse(execFileSync('gh', ['repo','list','pupontech','--visibility=public','--limit','200','--json','name,description,url,primaryLanguage,isFork,isArchived'], { encoding:'utf8' }));
const projects = repos.filter(p => !p.isArchived && p.description && p.name !== 'ay-projects').map(p => ({ name:p.name, description:p.description, url:p.url, language:p.primaryLanguage?.name ?? 'Other', fork:p.isFork }));
writeFileSync(new URL('../src/data/projects.json', import.meta.url), JSON.stringify(projects,null,2) + '\n');
console.log(`Saved ${projects.length} public projects.`);
