import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deflateSync } from 'node:zlib';
import { pairs, assign, reconcile, readPng, inkShare, spread, choose, BLANK_INK } from '../lib/compare.mjs';

// A minimal PNG writer for the tests: 8-bit RGB, filter 0 (or Sub/Up/Average/Paeth to exercise the reader).
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcTable[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, body) => { const len = Buffer.alloc(4); len.writeUInt32BE(body.length); const t = Buffer.from(type, 'latin1'); const c = Buffer.alloc(4); c.writeUInt32BE(crc(Buffer.concat([t, body]))); return Buffer.concat([len, t, body, c]); };
function png(w, h, pixel, filter = 0) {
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const rows = [];
  let prev = Buffer.alloc(w * 3);
  for (let y = 0; y < h; y++) {
    const line = Buffer.alloc(w * 3);
    for (let x = 0; x < w; x++) line.set(pixel(x, y), x * 3);
    const enc = Buffer.alloc(w * 3);
    for (let i = 0; i < line.length; i++) {
      const a = i >= 3 ? line[i - 3] : 0, b = prev[i], c = i >= 3 ? prev[i - 3] : 0;
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      enc[i] = (line[i] - [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][filter]) & 255;
    }
    rows.push(Buffer.from([filter]), enc); prev = line;
  }
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.concat(rows))), chunk('IEND', Buffer.alloc(0))]);
}

test('pairs match viewport frames by position down the page; the longer page keeps its extra frames against a blank', () => {
  assert.deepEqual(pairs(3, 5), [[0, 0], [1, 1], [2, 2], [null, 3], [null, 4]]);
  assert.deepEqual(pairs(2, 2), [[0, 0], [1, 1]]);
});

test('assign hides which side is ours: a fixed seed gives a fixed order, and the swapped board is the mirror', () => {
  const a = assign(7);
  assert.ok(['ours', 'ref'].includes(a.X));
  assert.notEqual(a.X, a.Y);
  assert.deepEqual(assign(7), a);
});

test('reconcile counts a verdict only when both orders agree; otherwise it is a tie', () => {
  // first board: X=ours, Y=ref; swapped board: X=ref, Y=ours
  const key = { X: 'ours', Y: 'ref' };
  assert.equal(reconcile('Y', 'X', key), 'ref');
  assert.equal(reconcile('X', 'Y', key), 'ours');
  assert.equal(reconcile('X', 'X', key), 'tie');
  assert.equal(reconcile('tie', 'Y', key), 'tie');
});

test('an axis the reference is not a bar for is reported as not judged, whatever the critics picked', async () => {
  const { judgedAxes } = await import('../lib/compare.mjs');
  assert.deepEqual(judgedAxes('assets,motion'), ['overall', 'assets', 'motion']);
  assert.deepEqual(judgedAxes(undefined), ['overall', 'type', 'spacing', 'hierarchy', 'assets', 'colour', 'motion', 'copy']);
  assert.throws(() => judgedAxes('assets,vibes'), /unknown axis "vibes"/);
});

test('readPng decodes every filter type to the same pixels', () => {
  const pix = (x, y) => [x * 20 % 256, y * 30 % 256, (x * y) % 256];
  for (const f of [0, 1, 2, 3, 4]) {
    const p = readPng(png(9, 7, pix, f));
    assert.equal(p.width, 9); assert.equal(p.height, 7);
    for (const [x, y] of [[0, 0], [8, 6], [4, 3]]) assert.deepEqual([...p.data.subarray((y * 9 + x) * 4, (y * 9 + x) * 4 + 3)], pix(x, y), `filter ${f} at ${x},${y}`);
  }
});

test('inkShare: a flat or faint screen is blank; text-like marks on it are not', () => {
  const flat = readPng(png(300, 200, () => [12, 12, 10]));
  assert.ok(inkShare(flat) < BLANK_INK);
  const faint = readPng(png(300, 200, (x, y) => (y % 40 < 6 && x < 200 ? [30, 30, 28] : [12, 12, 10]))); // text at ~10% opacity
  assert.ok(inkShare(faint) < BLANK_INK, 'faded text a visitor cannot read counts as blank');
  const text = readPng(png(300, 200, (x, y) => (y % 24 < 8 && x > 30 && x < 250 && x % 5 < 3 ? [235, 235, 230] : [12, 12, 10])));
  assert.ok(inkShare(text) > 0.05);
  const light = readPng(png(300, 200, (x, y) => (y >= 90 && y < 104 && x < 120 ? [20, 20, 20] : [244, 240, 230])));
  assert.ok(inkShare(light) > BLANK_INK, 'one dark line of text (14 px, 40% of the width) on a light ground is not blank');
});

test('spread picks n items evenly, first and last included', () => {
  assert.deepEqual(spread([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 4), [0, 3, 6, 9]);
  assert.deepEqual(spread([2, 5], 4), [2, 5]);
  assert.deepEqual(spread([7, 8, 9], 1), [7]);
});

test('choose: both pages get the same number of frames, spread over each whole page; blank reference frames are skipped', () => {
  const refBlank = Array.from({ length: 30 }, (_, i) => i > 0 && i < 12); // a long reference with dark opening screens
  const c = choose(7, refBlank, 12);
  assert.deepEqual(c.ours, [0, 1, 2, 3, 4, 5, 6]);
  assert.equal(c.ref.length, 7);
  assert.ok(c.ref.every((i) => !refBlank[i]));
  assert.equal(c.ref[0], 0); assert.equal(c.ref.at(-1), 29);
  assert.equal(c.blank, 11);
  const long = choose(40, Array(40).fill(false), 12);
  assert.equal(long.ours.length, 12); assert.equal(long.ref.length, 12);
  assert.equal(long.ours.at(-1), 39);
});
