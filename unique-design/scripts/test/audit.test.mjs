import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditLinks, auditBands } from '../lib/audit.mjs';

// Records are what the in-page collector returns for each link and each visible content box.
const link = (o) => ({ text: 'see the ropes', where: 'text-link', inText: true, decoration: 'none', borderBottom: 0, backgroundLine: false, weight: 700, contrastWithText: 1.2, ...o });

test('a link with a line at rest is reported, wherever the line comes from', () => {
  assert.match(auditLinks([link({ decoration: 'underline' })])[0], /line under it at rest/);
  assert.match(auditLinks([link({ borderBottom: 2 })])[0], /line under it at rest/);
  assert.match(auditLinks([link({ backgroundLine: true })])[0], /line under it at rest/);
});

test('a link inside text needs bold or 3:1 against the text', () => {
  assert.deepEqual(auditLinks([link({})]), []);
  assert.deepEqual(auditLinks([link({ weight: 400, contrastWithText: 3.2 })]), []);
  assert.match(auditLinks([link({ weight: 400, contrastWithText: 1.4 })])[0], /told from the text by colour alone/);
});

test('a standalone link needs neither bold nor contrast with text', () => {
  assert.deepEqual(auditLinks([link({ inText: false, weight: 400, contrastWithText: 1 })]), []);
});

test('a gap between content as tall as the viewport is reported: some scroll position shows nothing', () => {
  const boxes = [{ top: 0, bottom: 700 }, { top: 2300, bottom: 2600 }];
  const r = auditBands(boxes, 2700, 900);
  assert.equal(r.length, 1);
  assert.match(r[0], /700–2300 px: nothing visible for 1600 px/);
});

test('gaps shorter than the viewport pass, wherever they fall; an empty page is one finding', () => {
  assert.deepEqual(auditBands([{ top: 40, bottom: 130 }, { top: 740, bottom: 770 }], 1560, 900), []);
  assert.deepEqual(auditBands([{ top: 0, bottom: 1000 }], 1100, 900), []);
  assert.equal(auditBands([], 1800, 900).length, 1);
});
