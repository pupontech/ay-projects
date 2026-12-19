import type { Category, Project, ProjectGroup } from '../types/project';

export function buildProjectGroups(projects: Project[], categories: Category[]): ProjectGroup[] {
  const byName = new Map(projects.map((project) => [project.name, project]));
  const seen = new Set<string>();
  const groups: ProjectGroup[] = [];

  for (const category of categories) {
    const items = category.projects.map((name) => {
      const project = byName.get(name);
      if (!project) {
        throw new Error(`Category "${category.id}" references unknown project "${name}".`);
      }
      if (seen.has(name)) {
        throw new Error(`Project "${name}" is listed in more than one category.`);
      }
      seen.add(name);
      return project;
    });
    groups.push({
      id: category.id,
      label: category.label,
      blurb: category.blurb,
      items,
    });
  }

  const missing = projects.filter((project) => !seen.has(project.name)).map((project) => project.name);
  if (missing.length > 0) {
    throw new Error(`Projects missing from src/data/categories.json: ${missing.join(', ')}`);
  }

  return groups;
}
