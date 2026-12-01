import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkConcept } from '../check-concept.mjs';
import { ROWS, REGIONS } from '../lib/concept.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'templates');
const read = (f) => readFileSync(join(root, f), 'utf8');

test('the concept.md template has every section and row, but fails until filled', () => {
  const { problems } = checkConcept(read('concept.md'), read('specimen.html'));
  assert.ok(problems.length > 0);
  assert.ok(!problems.some((p) => /§\d missing|row .* missing|unknown row|headers/.test(p)), problems.join('\n'));
});

test('the home mockup template has data-section slots and the dark toggle', () => {
  const html = read('mockup-home.html');
  assert.ok((html.match(/data-section=/g) ?? []).length >= 3);
  assert.match(html, /theme=dark|theme'\) === 'dark'/);
});

test('the specimen template has a data-row for every row and both toggles', () => {
  const html = read('specimen.html');
  for (const id of ROWS) assert.ok(html.includes(`data-row="${id}"`), id);
  assert.match(html, /theme=dark|data-theme/);
  assert.match(html, /motion=reduce|data-motion/);
});

test('the concept card has the five slots in order', () => {
  const full = read('concept-card.html');
  const html = full.slice(full.indexOf('<body')); // slot names also appear in the <style> block
  const order = ['hero', 'link', 'button', 'figure', 'caption'].map((s) => html.indexOf(`data-slot="${s}"`));
  assert.ok(order.every((i) => i > 0), String(order));
  assert.deepEqual([...order].sort((a, b) => a - b), order);
});

test('the board has one article pattern per letter: newest card, a link to the original, its verdicts', () => {
  const html = read('board.html');
  assert.match(html, /data-letter=/);
  assert.match(html, /newest version/i);
  assert.match(html, /Original/);
  assert.match(html, /one <article> per letter/i);
});

test('the research brief names the three regions', () => {
  const md = read('research-brief.md');
  for (const r of REGIONS) assert.ok(md.includes(r), r);
});

test('the section brief names neighbours, visitor questions and past sites', () => {
  const md = read('section-brief.md');
  for (const h of ['## The owner said', '## Where it sits', '## What it must do', "## Don't drift toward", '## Deliverable']) assert.ok(md.includes(h), h);
});

test('the concept.md template carries an empty §9 Corrections table', () => {
  assert.match(read('concept.md'), /## 9\. Corrections\n[\s\S]*\| # \| Date \| Axis \| Element \| Shown \| Owner said \| Changed to \| Rule \|/);
});
