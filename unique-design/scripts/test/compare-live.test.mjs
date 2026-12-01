// Runs compare.mjs in real Chrome on two fixtures. Skipped when Chrome isn't found.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { findChrome } from '../shoot.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const FIX = join(here, 'fixtures', 'motion');
const skip = findChrome(process.env) ? false : 'Chrome not found';

test('each order gets its own folder with overview and true-scale detail boards; the key stays outside both', { skip }, () => {
  const out = mkdtempSync(join(tmpdir(), 'compare-live-'));
  const r = spawnSync(process.execPath, [join(here, '..', 'compare.mjs'), join(FIX, 'good.html'), join(FIX, 'deep.html'), out, '--axes', 'type,spacing', '--seed', '5'], { encoding: 'utf8', timeout: 150000 });
  assert.equal(r.status, 0, r.stderr);
  assert.ok(existsSync(join(out, '.key.json')));
  for (const order of ['first', 'swapped']) {
    const files = readdirSync(join(out, order));
    assert.ok(files.includes('board-01.png') && files.includes('detail-01.png'), `${order}: ${files.join(', ')}`);
    assert.ok(!files.some((f) => f.includes('key')), `${order} must not hold the key`);
  }
});

test('a long reference with dark screens: frames capped to ours, spread over its whole page, blanks skipped and reported', { skip }, () => {
  const out = mkdtempSync(join(tmpdir(), 'compare-live-'));
  const r = spawnSync(process.execPath, [join(here, '..', 'compare.mjs'), join(FIX, 'deep.html'), join(FIX, 'long-dark.html'), out, '--axes', 'type', '--seed', '5', '--max-frames', '4'], { encoding: 'utf8', timeout: 200000 });
  assert.equal(r.status, 0, r.stderr);
  const boards = readdirSync(join(out, 'first')).filter((f) => f.startsWith('board-'));
  assert.ok(boards.length > 1 && boards.length <= 4, boards.join(', '));
  assert.match(r.stderr, /reference: \d+ blank frames? skipped/);
  const key = JSON.parse(readFileSync(join(out, '.key.json'), 'utf8'));
  assert.ok(Array.isArray(key.frames?.ref) && key.frames.ref.length === boards.length, 'the key records which frames were used');
  assert.equal(key.frames.ours.length, boards.length, 'as many reference frames as ours: no end-of-page boards');
});

test('an unreachable reference fails at once with the network error, not after a timeout', { skip }, () => {
  const out = mkdtempSync(join(tmpdir(), 'compare-live-'));
  const t = Date.now();
  const r = spawnSync(process.execPath, [join(here, '..', 'compare.mjs'), join(FIX, 'still.html'), 'http://127.0.0.1:9/', out, '--axes', 'type'], { encoding: 'utf8', timeout: 120000 });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /could not load http:\/\/127\.0\.0\.1:9\/: net::ERR_/);
  assert.ok(Date.now() - t < 30000, `took ${Date.now() - t} ms`);
});
