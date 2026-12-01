import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseColour, deltaE, findColours, formatOklch } from '../lib/colour.mjs';
import { rankColours, stylesheetUrls, compare } from '../colours.mjs';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const fixture = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'valid', 'concept.md'), 'utf8');

const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('reproduces the Global Hand findings: research red = Expeditors red, plum clear of FedEx', () => {
  // DECISIONS.md 2026-10-01: #9E1020 vs Expeditors #9E001B is ΔE(OK) 0.009.
  near(deltaE(parseColour('#9E1020'), parseColour('#9E001B')), 0.009, 0.004);
  // The plum #6C2962 matches its stated oklch(0.40 0.12 334).
  near(deltaE(parseColour('#6C2962'), parseColour('oklch(0.40 0.12 334)')), 0, 0.01);
});

test('parses hex shorthand, rgb() and oklch() in percent or number form', () => {
  assert.deepEqual(parseColour('#fff').map((v) => +v.toFixed(3)), parseColour('#ffffff').map((v) => +v.toFixed(3)));
  near(deltaE(parseColour('rgb(158, 0, 27)'), parseColour('#9E001B')), 0, 1e-9);
  near(deltaE(parseColour('oklch(40% 0.12 334)'), parseColour('oklch(0.4 0.12 334)')), 0, 1e-9);
  assert.equal(parseColour('papayawhip'), null);
});

test('finds colour literals in CSS', () => {
  assert.deepEqual(findColours('a{color:#9E001B}b{background:rgb(1,2,3)}c{color:oklch(50% .1 200)}'), ['#9E001B', 'rgb(1,2,3)', 'oklch(50% .1 200)']);
});

test('formats OKLCH for the colours table', () => {
  assert.match(formatOklch(parseColour('#6C2962')), /^oklch\((39|40)\.\d% 0\.1\d\d 33\d\)$/);
});

test('rankColours merges near-identical colours and splits brand from neutral', () => {
  const { chromatic, neutral } = rankColours(['a{color:#9E001B}b{color:#9e001c}c{color:#fff}d{color:#2e7d32}', 'e{color:#9E001B}']);
  assert.equal(chromatic[0].count, 3);
  assert.equal(chromatic.length, 2);
  assert.equal(neutral.length, 1);
});

test('stylesheetUrls resolves relative stylesheet links only', () => {
  const html = '<link rel="stylesheet" href="/a.css"><link rel="icon" href="/f.ico"><link href="b.css" rel=stylesheet>';
  assert.deepEqual(stylesheetUrls(html, 'https://x.test/p/'), ['https://x.test/a.css', 'https://x.test/p/b.css']);
});

test('compare ranks the nearest sampled brand colours and ignores neutrals', () => {
  const [red, white] = compare(['#c42a2a', '#ffffff'], fixture);
  assert.equal(red.nearest[0].company, 'Bosun Supply');
  assert.ok(red.nearest[0].d < 0.03);
  assert.equal(white.neutral, true);
});
