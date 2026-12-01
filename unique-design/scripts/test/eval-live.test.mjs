// Runs eval-pairs.mjs in real Chrome on fixture pages, then scores simulated votes. Skipped without Chrome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { findChrome } from '../shoot.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const FIX = join(here, 'fixtures', 'motion');
const skip = findChrome(process.env) ? false : 'Chrome not found';
const cli = join(here, '..', 'eval-pairs.mjs');

test('pairs → blinded boards, a vote page and a key; votes → arms, ties and a sign test', { skip }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'eval-live-'));
  writeFileSync(join(dir, 'pairs.json'), JSON.stringify([
    { name: 'calm-vs-deep', A: join(FIX, 'good.html'), B: join(FIX, 'deep.html') },
    { name: 'plain-vs-bad', A: join(FIX, 'still.html'), B: join(FIX, 'bad.html') },
  ]));
  const out = join(dir, 'out');
  const r = spawnSync(process.execPath, [cli, join(dir, 'pairs.json'), out, '--seed', '2'], { encoding: 'utf8', timeout: 200000 });
  assert.equal(r.status, 0, r.stderr);
  for (const f of ['vote.html', '.key.json', 'calm-vs-deep/board-01.png', 'calm-vs-deep/detail-01.png', 'plain-vs-bad/board-01.png']) assert.ok(existsSync(join(out, f)), f);
  const html = readFileSync(join(out, 'vote.html'), 'utf8');
  assert.ok(!html.includes('"A"') && !/good\.html|deep\.html/.test(html), 'the vote page must not reveal arms or sources');
  assert.match(html, /data-note="X\.strong"/);
  assert.match(html, /name="calm-vs-deep::type"/);
  const before = readFileSync(join(out, '.key.json'), 'utf8');
  const v = spawnSync(process.execPath, [cli, '--vote-page', out], { encoding: 'utf8' });
  assert.equal(v.status, 0, v.stderr);
  assert.equal(readFileSync(join(out, '.key.json'), 'utf8'), before, '--vote-page must not reshuffle');
  assert.equal(readFileSync(join(out, 'vote.html'), 'utf8'), html, '--vote-page rewrites the same page from the boards on disk');
  const key = JSON.parse(readFileSync(join(out, '.key.json'), 'utf8'));
  const pickArm = (pair, arm) => (key[pair].X === arm ? 'X' : 'Y');
  writeFileSync(join(dir, 'votes.json'), JSON.stringify([{ pair: 'calm-vs-deep', pick: pickArm('calm-vs-deep', 'A'), why: 'calmer', axes: { type: pickArm('calm-vs-deep', 'B') }, notes: { [pickArm('calm-vs-deep', 'B')]: { strong: 'big type', weak: '' } } }, { pair: 'plain-vs-bad', pick: 'tie' }]));
  const s = spawnSync(process.execPath, [cli, '--score', out, join(dir, 'votes.json')], { encoding: 'utf8' });
  assert.equal(s.status, 0, s.stderr);
  assert.match(s.stdout, /owner: A 1 · B 0 · ties 1/);
  assert.match(s.stdout, /calm-vs-deep: A — "calmer"/);
  assert.match(s.stdout, /type: A 0 · B 1/);
  assert.match(s.stdout, /calm-vs-deep B strong: "big type"/);
});
