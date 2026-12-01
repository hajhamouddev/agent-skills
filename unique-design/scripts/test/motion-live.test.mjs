// Runs motion.mjs in real Chrome against the fixtures in fixtures/motion. Skipped when Chrome isn't found.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { findChrome } from '../shoot.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const FIX = join(here, 'fixtures', 'motion');
const skip = findChrome(process.env) ? false : 'Chrome not found';
const run = (page, ...args) => {
  const out = mkdtempSync(join(tmpdir(), 'motion-live-'));
  const r = spawnSync(process.execPath, [join(here, '..', 'motion.mjs'), join(FIX, page), out, ...args], { encoding: 'utf8', timeout: 150000 });
  return { ...r, out, findings: (r.stdout.match(/✗ .*/g) ?? []) };
};

test('planted faults: every one is reported', { skip }, () => {
  const r = run('bad.html', '--hover', '#card');
  assert.equal(r.status, 1, r.stderr);
  for (const re of [/div\.spin .*loops forever/, /p\.drift .*loops forever/, /layout property "width"/, /takes 600 ms/, /eases in/, /transition: all/, /frames a second while nothing happens/, /reduced motion, div\.spin still moves/, /reduced motion, p\.drift still moves/]) {
    assert.ok(r.findings.some((f) => re.test(f)), `${re} not in:\n${r.findings.join('\n')}`);
  }
});

test('calm page: no findings, a hover strip is written', { skip }, () => {
  const r = run('good.html', '--hover', '#card');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.ok(existsSync(join(r.out, 'good-hover-1-1440.png')));
});

test('deep, smooth-scrolling, hover-gated target: no hang, filmed, and its hover is seen', { skip }, () => {
  const r = run('deep.html', '--hover', '.cta');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.ok(existsSync(join(r.out, 'deep-hover-1-1440.png')));
});

test('a link with no visible hover state is reported', { skip }, () => {
  const r = run('still.html', '--hover', '#plain');
  assert.equal(r.status, 1);
  assert.ok(r.findings.some((f) => /nothing on screen changes on hover/.test(f)), r.findings.join('\n'));
});

test('phone width: hover strips are skipped with a note, not failed (phones have no hover)', { skip }, () => {
  const r = run('deep.html', '--width', '390', '--hover', '.cta');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stderr, /hover strips skipped at 390 px/);
});

test('a loop with a written reason and a pause control passes; without the control it is reported', { skip }, () => {
  assert.equal(run('reasoned.html').status, 0);
  const noPause = run('bad.html');
  assert.ok(noPause.findings.some((f) => /WCAG 2\.2\.2/.test(f)), noPause.findings.join('\n'));
});

test('a WebGL page: the stop sheet shows it drawn, and the renderer is named (software rendering is flagged)', { skip }, async () => {
  const { readPng, inkShare } = await import('../lib/compare.mjs');
  const { readdirSync, readFileSync } = await import('node:fs');
  const r = run('webgl.html');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const line = (r.stdout + r.stderr).match(/WebGL renderer: (.*)/);
  assert.ok(line, r.stdout + r.stderr);
  const gpu = spawnSync('nvidia-smi', ['-L'], { encoding: 'utf8' }).status === 0;
  if (gpu) assert.doesNotMatch(line[1], /SwiftShader/, 'this machine has a GPU: WebGL must not run in software');
  else assert.match(line[1], /software/);
  const sheet = readdirSync(r.out).find((f) => /stops-1440\.png$/.test(f));
  assert.ok(sheet && inkShare(readPng(readFileSync(join(r.out, sheet))), { x: 6, y: 6, w: 420, h: 262 }) > 0.1, 'the triangle is drawn in the first frame of the stop sheet');
});
