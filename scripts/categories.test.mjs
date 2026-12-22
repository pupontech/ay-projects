import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProjectGroups } from '../src/lib/projects.ts';
import categories from '../src/data/categories.json' with { type: 'json' };
import projects from '../src/data/projects.json' with { type: 'json' };

test('manual assignments win and every project appears once', () => {
  const groups = buildProjectGroups(projects, categories);
  assert.deepEqual(groups.flatMap(g => g.items.map(p => p.name)).sort(), projects.map(p => p.name).sort());
  for (const category of categories) {
    const expected = category.projects.filter(name => projects.some(p => p.name === name));
    const actual = groups.find(g => g.id === category.id)?.items ?? [];
    assert.deepEqual(actual.slice(0, expected.length).map(p => p.name), expected);
  }
});

for (const [name, description, topics, language, expected] of [
  ['Widget', 'security dashboard', ['chrome-extension'], 'JavaScript', 'extensions'],
  ['BootRepair', '', [], 'PowerShell', 'security'],
  ['PrinterSetup', '', [], 'Go', 'admin'],
  ['new-tool', 'Self-hosted calendar', [], 'Rust', 'automation'],
  ['photo', '', [], 'Astro', 'web'],
  ['unknown', '', [], 'Other', 'apps'],
  ['printer-installer', 'Android app', ['firefox-extension'], 'JavaScript', 'admin'],
]) {
  test(name, () => {
    const groups = buildProjectGroups([{ name, description, topics, language }], categories);
    assert.deepEqual(groups.map(group => group.id), [expected]);
  });
}
