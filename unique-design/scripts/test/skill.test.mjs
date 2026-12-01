import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const skill = readFileSync(join(root, 'SKILL.md'), 'utf8');

test('frontmatter: name, and a "Use when" description that states triggers only', () => {
  const fm = /^---\n([\s\S]*?)\n---/.exec(skill)[1];
  assert.match(fm, /^name: unique-design$/m);
  const desc = /^description: (.*)$/m.exec(fm)[1];
  assert.ok(desc.startsWith('Use when '), desc);
  assert.ok(desc.length <= 500, String(desc.length));
  // A workflow summary in the description becomes a shortcut agents follow instead of the body.
  assert.doesNotMatch(desc, /generator|critic|persona|marks|sheet|hands off/i);
});

test('every file SKILL.md links to exists', () => {
  for (const [, path] of skill.matchAll(/\]\(((?:references|templates|scripts|log)\/[^)]+)\)/g)) {
    assert.ok(existsSync(join(root, path)), path);
  }
});

test('SKILL.md names both stops and stays short', () => {
  assert.match(skill, /STOP 1/);
  assert.match(skill, /STOP 2/);
  assert.ok(skill.split('\n').length <= 200, String(skill.split('\n').length));
});

test('the log has the family list and the four seeded projects', () => {
  const log = readFileSync(join(root, 'log', 'past-concepts.md'), 'utf8');
  for (const name of ['itqaan-sgi', 'sgi-charity', 'Vastlink', 'Global Hand']) assert.ok(log.includes(name), name);
  assert.match(log, /technical drawing/);
});

test('SKILL.md specifies the stop 1 message: forms first, process in one line', () => {
  assert.match(skill, /Stop 1 message/);
  assert.match(skill, /link at rest and on hover/);
});

test('SKILL.md defines rounds and revisions in one place', () => {
  assert.match(skill, /## Rounds and revisions/);
  assert.match(skill, /D, E, F/);
  assert.match(skill, /--exclude-drawn/);
  assert.match(skill, /earlier passes stand/i);
  assert.match(skill, /WARN counts as a pass/);
  assert.match(skill, /SendMessage/);
});

test('SKILL.md resume covers the states before stop 1', () => {
  assert.match(skill, /no cards in `concepts\/`/);
  assert.match(skill, /no `concepts\/verdicts\.md`/);
});

test('SKILL.md says which paths live in the skill', () => {
  assert.match(skill, /`<skill>\/log\/past-concepts\.md`/);
  assert.doesNotMatch(skill, /every other path is relative to the project/);
});

test('SKILL.md counts twenty-one rows and states both signature models', () => {
  assert.match(skill, /twenty-one component rows/);
  assert.doesNotMatch(skill, /eighteen/);
  assert.match(skill, /Signature model/);
});

test('SKILL.md routes post-build owner reactions to polish and keeps the cross-project corrections log', () => {
  assert.match(skill, /references\/polish\.md/);
  assert.match(skill, /log\/owner-corrections\.md/);
  assert.ok(existsSync(join(root, 'log', 'owner-corrections.md')));
});

test('SKILL.md keeps the quality bar away from generators', () => {
  assert.match(skill, /references\/quality-bar\.md/);
});
