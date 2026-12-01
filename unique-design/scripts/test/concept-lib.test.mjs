import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, symlinkSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import {
  ROWS, NEVER_PLAIN, REGIONS, splitSections, subsection, bullets, numbered, parseTable, isBlank,
} from '../lib/concept.mjs';

test('constants match the spec', () => {
  assert.equal(ROWS.length, 21);
  assert.deepEqual(NEVER_PLAIN, ['text-link', 'button-primary', 'steps', 'numbers', 'not-found']);
  assert.deepEqual(REGIONS, ["The client's own", 'The work itself', 'The culture around it']);
});

test('splitSections keys sections by number and keeps their lines', () => {
  const s = splitSections('# T\n## 1. Facts\na\n## 4. Marks\nb\nc\n');
  assert.deepEqual([...s.keys()], [1, 4]);
  assert.equal(s.get(4).title, 'Marks');
  assert.deepEqual(s.get(4).lines.filter(Boolean), ['b', 'c']);
});

test('splitSections tolerates CRLF line endings', () => {
  const s = splitSections('## 1. Facts\r\n### Roles\r\n- clerk\r\n');
  assert.deepEqual(bullets(subsection(s.get(1).lines, 'Roles')), ['clerk']);
});

test('subsection is case-insensitive and stops at the next ###', () => {
  const lines = ['### Competitors', '- a', '- b', '### Roles', '- c'];
  assert.deepEqual(bullets(subsection(lines, 'competitors')), ['a', 'b']);
});

test('numbered reads ordered list items', () => {
  assert.deepEqual(numbered(['1. One: x', '2. Two: y']), [{ n: 1, text: 'One: x' }, { n: 2, text: 'Two: y' }]);
});

test('parseTable maps rows to headers and skips the separator', () => {
  const t = parseTable(['| Mark | Form |', '|---|:---:|', '| Seal | plum dot |']);
  assert.deepEqual(t.headers, ['Mark', 'Form']);
  assert.deepEqual(t.rows, [{ Mark: 'Seal', Form: 'plum dot' }]);
  assert.deepEqual(t.badRows, []);
});

test('parseTable keeps an escaped pipe inside one cell', () => {
  const t = parseTable(['| Mark | Form |', '|---|---|', '| Rule | dashed \\| solid |']);
  assert.equal(t.rows[0].Form, 'dashed | solid');
});

test('parseTable reports rows whose cell count is wrong', () => {
  const t = parseTable(['| Mark | Form |', '|---|---|', '| Rule | dashed | solid |']);
  assert.deepEqual(t.badRows, [1]);
});

test('parseTable returns null when there is no table', () => {
  assert.equal(parseTable(['no table here']), null);
});

test('isBlank catches empty, placeholders and TODO', () => {
  for (const v of [undefined, '', '   ', '<mark>', 'TODO later', 'TBD']) assert.equal(isBlank(v), true, String(v));
  for (const v of ['Seal', 'uses <a> element', 'plum']) assert.equal(isBlank(v), false, v);
});

test('isMain is true through a symlinked directory', () => {
  const dir = mkdtempSync(join(tmpdir(), 'is main '));
  const real = join(dir, 'real');
  mkdirSync(real);
  const lib = pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), '..', 'lib', 'concept.mjs')).href;
  writeFileSync(join(real, 'probe.mjs'), `import { isMain } from ${JSON.stringify(lib)};\nconsole.log(isMain(import.meta.url));\n`);
  symlinkSync(real, join(dir, 'link'));
  const r = spawnSync(process.execPath, [join(dir, 'link', 'probe.mjs')], { encoding: 'utf8' });
  assert.equal(r.stdout.trim(), 'true', r.stderr);
});

test('parseTable strips backticks from every cell', () => {
  const t = parseTable(['| Mark | Form |', '|---|---|', '| `Strand` | `plain because` none |']);
  assert.deepEqual(t.rows[0], { Mark: 'Strand', Form: 'plain because none' });
});
