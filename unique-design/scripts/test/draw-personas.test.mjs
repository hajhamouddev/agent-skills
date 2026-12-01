import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { readRoles, draw, seeded, recordDraw } from '../draw-personas.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const concept = readFileSync(join(here, 'fixtures', 'valid', 'concept.md'), 'utf8');

test('readRoles returns distinct roles and drops duplicates case-insensitively', () => {
  const text = concept.replace('- harbour master', '- harbour master\n- Rigger');
  assert.equal(readRoles(text).length, 6);
});

test('draw returns three distinct personas paired with the regions in order', () => {
  const result = draw(readRoles(concept), seeded(7));
  assert.deepEqual(result.map((r) => r.region), [1, 2, 3]);
  assert.deepEqual(result.map((r) => r.regionName), ["The client's own", 'The work itself', 'The culture around it']);
  assert.equal(new Set(result.map((r) => r.persona)).size, 3);
});

test('the same seed gives the same draw; different seeds can differ', () => {
  const roles = readRoles(concept);
  assert.deepEqual(draw(roles, seeded(7)), draw(roles, seeded(7)));
  const outcomes = new Set([1, 2, 3, 4, 5, 6, 7, 8].map((s) => draw(roles, seeded(s)).map((r) => r.persona).join()));
  assert.ok(outcomes.size > 1);
});

test('draw refuses fewer than six distinct roles', () => {
  assert.throws(() => draw(['a', 'b', 'c', 'd', 'e'], seeded(1)), /need at least 6 distinct roles in §1 Roles, found 5/);
});

test('recordDraw writes the line under the §2 heading', () => {
  const result = draw(readRoles(concept), seeded(3));
  const out = recordDraw(concept, result, '2026-10-01, seed 3');
  const after = out.split('## 2. Concepts considered')[1];
  assert.match(after, /^\s*\nPersona draw \(2026-10-01, seed 3\): 1 The client's own → .+; 2 The work itself → .+; 3 The culture around it → .+\n/);
});

test('recordDraw throws when §2 is missing', () => {
  assert.throws(() => recordDraw('# x\n## 1. Facts\n', [], 'l'), /§2/);
});

test('CLI prints JSON and --write records the draw, in a path with spaces', () => {
  const dir = mkdtempSync(join(tmpdir(), 'draw personas '));
  const file = join(dir, 'concept.md');
  writeFileSync(file, concept.replace(/Persona draw \(.*\n/, ''));
  const script = join(here, '..', 'draw-personas.mjs');
  const r = spawnSync(process.execPath, [script, file, '--seed', '11', '--write'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(JSON.parse(r.stdout).length, 3);
  assert.match(readFileSync(file, 'utf8'), /Persona draw \(round 1, \d{4}-\d{2}-\d{2}, seed 11\)/);
});

test('CLI exits 1 with the message when roles are too few', () => {
  const dir = mkdtempSync(join(tmpdir(), 'draw-few-'));
  const file = join(dir, 'concept.md');
  writeFileSync(file, '## 1. Facts\n### Roles\n- a\n- b\n## 2. Concepts considered\n');
  const r = spawnSync(process.execPath, [join(here, '..', 'draw-personas.mjs'), file], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /need at least 6 distinct roles/);
});

test('drawnRoles reads every persona from earlier draw lines', async () => {
  const { drawnRoles } = await import('../draw-personas.mjs');
  assert.deepEqual([...drawnRoles(concept)].sort(), ['harbour master', 'rigger', 'splicer']);
});

test('draw with an exclusion list never repeats an earlier persona, and refuses when fewer than 3 remain', () => {
  const roles = readRoles(concept);
  const result = draw(roles, seeded(5), new Set(['splicer', 'rigger', 'harbour master']));
  assert.ok(result.every((r) => !['splicer', 'rigger', 'harbour master'].includes(r.persona)));
  assert.throws(() => draw(roles, seeded(5), new Set(roles.slice(0, 4))), /only 2 roles not yet drawn/);
});

test('CLI --exclude-drawn labels the second draw round 2 and shares no persona with the first', () => {
  const dir = mkdtempSync(join(tmpdir(), 'draw rounds '));
  const file = join(dir, 'concept.md');
  writeFileSync(file, concept.replace(/Persona draw \(.*\n/, ''));
  const script = join(here, '..', 'draw-personas.mjs');
  const first = JSON.parse(spawnSync(process.execPath, [script, file, '--seed', '1', '--write'], { encoding: 'utf8' }).stdout);
  const r = spawnSync(process.execPath, [script, file, '--seed', '2', '--write', '--exclude-drawn'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  const second = JSON.parse(r.stdout);
  assert.ok(second.every((s) => !first.some((f) => f.persona === s.persona)));
  const text = readFileSync(file, 'utf8');
  assert.match(text, /Persona draw \(round 1, /);
  assert.match(text, /Persona draw \(round 2, /);
});
