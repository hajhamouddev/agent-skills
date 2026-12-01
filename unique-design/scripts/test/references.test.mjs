import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'references');
const read = (f) => readFileSync(join(root, f), 'utf8');

test('generator brief carries every placeholder and none of the forbidden inputs', () => {
  const g = read('generator-brief.md');
  for (const p of ['CLIENT_FACTS', 'REGION_NUMBER', 'REGION_NAME', 'REGION_NOTE', 'PERSONA', 'LETTER', 'OUT_DIR', 'CARD_TEMPLATE', 'RESEARCH_EXTRA']) {
    assert.ok(g.includes(`{{${p}}}`), p);
  }
  assert.ok(g.includes('\n## Prompt\n'), 'the brief needs a ## Prompt section');
  assert.ok(!/method-traces|past-concepts/.test(g.split('\n## Prompt\n')[1] ?? ''), 'the prompt body must not reference traces or the log');
});

test('critic brief has the five tests, the verdict format and the no-ranking rule', () => {
  const c = read('critic-brief.md');
  for (const t of ['meaning', 'region', 'swap', 'reach', 'fit', 'distinct', 'past-work']) assert.match(c, new RegExp(`- ${t}: PASS`));
  assert.match(c, /never rank/i);
  for (const p of ['CONCEPT_MD', 'CONCEPTS_DIR', 'LOG', 'TRACES', 'LETTERS']) assert.ok(c.includes(`{{${p}}}`), p);
});

test('method traces warn that generators never see them', () => {
  assert.match(read('method-traces.md').split('\n').slice(0, 6).join('\n'), /never.*generator/i);
});

test('any reference over 100 lines opens with a contents list', () => {
  for (const f of ['facts-and-regions.md', 'generator-brief.md', 'critic-brief.md', 'vocabulary.md', 'method-traces.md']) {
    const text = read(f);
    if (text.split('\n').length > 100) assert.match(text.split('\n').slice(0, 15).join('\n'), /^## Contents/m, f);
  }
});

test('critic past-work compares main family against past main families only', () => {
  const c = read('critic-brief.md');
  assert.match(c, /FAIL only if the main family equals the main family/);
  assert.match(c, /WARN if the main family appears only as a past secondary family/);
});

test('generator brief keeps retries in new files and flags brief-detail ideas as likely', () => {
  const g = read('generator-brief.md');
  assert.match(g, /concept-\{\{LETTER\}\}-r2/);
  assert.match(g, /spelled out in the brief/);
  assert.match(g, /central motif must come from your region/i);
});

test('critic reach fails generic link or button forms', () => {
  assert.match(read('critic-brief.md'), /FAIL if the link's or the button's form is generic/);
});

test('critic distinct is scoped to one round; generator letters cover round 2 and own-file reading', () => {
  assert.match(read('critic-brief.md'), /only against concepts of the same round/);
  const g = read('generator-brief.md');
  assert.match(g, /D, E or F/);
  assert.match(g, /except your own/);
});

test('vocabulary hand-off writes the log in the skill and commits it', () => {
  const v = read('vocabulary.md');
  assert.match(v, /<skill>\/log\/past-concepts\.md/);
  assert.match(v, /commit/i);
});

test('section redesign: migrate first, shared brief, three contexts, critic with past-work, numbered ruling', () => {
  const r = read('section-redesign.md');
  assert.match(r, /## 1\. Migrate first/);
  assert.match(r, /check-concept\.mjs \. ` until it exits 0|check-concept\.mjs \.` until it exits 0/);
  assert.match(r, /section-brief\.md/);
  assert.match(r, /three subagents in one message/i);
  assert.match(r, /past-work/);
  assert.match(r, /past-concepts\.md/);
  assert.match(r, /numbered Ruling/);
});

test('regions: the client\'s own covers the product, the owner\'s origin and the name', () => {
  const f = read('facts-and-regions.md');
  assert.match(f, /product's own (interface|UI)/i);
  assert.match(f, /origin/i);
  assert.match(f, /name/i);
});

test('vocabulary covers the new state rows, both signature models, one-theme sites and numbers against the alternative', () => {
  const v = read('vocabulary.md');
  for (const id of ['not-found', 'page-loading', 'page-transition']) assert.ok(v.includes('`' + id + '`'), id);
  assert.match(v, /Signature model: medium/);
  assert.match(v, /same framed component/);
  assert.match(v, /Themes: one/);
  assert.match(v, /alternative the visitor uses/);
  assert.match(v, /gallery of other people's work/i);
});

test('the critic gets the calibration gallery; the generator prompt never does', () => {
  assert.match(read('critic-brief.md'), /critic-calibration\.md/);
  assert.match(read('critic-calibration.md').split('\n').slice(0, 8).join('\n'), /never.*generator/i);
  assert.doesNotMatch(read('generator-brief.md').split('\n## Prompt\n')[1] ?? '', /critic-calibration/);
});

test('polish: a light path after the build, one axis per round, variants in the real page, verbatim log, rules generalised', () => {
  const p = read('polish.md');
  assert.match(p, /## Round 0/);
  assert.match(p, /one axis per round/i);
  assert.match(p, /\?v=a/);
  assert.match(p, /verbatim/i);
  assert.match(p, /§9/);
  assert.match(p, /owner-corrections\.md/);
  assert.match(p, /section-redesign\.md/); // the route between the two paths
  assert.match(p, /fix the rule, not the last complaint/i);
});

test('polish judges motion by watching it: motion.mjs stops and strips, never stills or source alone', () => {
  const p = read('polish.md');
  assert.match(p, /motion\.mjs/);
  assert.match(p, /--hover/);
  assert.match(p, /never (passed|judged) from stills or (the )?source alone/i);
});

test('quality bar: blinded pairs in both orders, fresh critics, reconcile, and a firewall between the reference and the builder', () => {
  const q = read('quality-bar.md');
  assert.match(q, /compare\.mjs/);
  assert.match(q, /swapped/);
  assert.match(q, /--reconcile/);
  assert.match(q, /deliver to a client/);
  assert.match(q, /\| Axis \| Pick \| Weaker side lacks \|/);
  for (const axis of ['type', 'spacing', 'hierarchy', 'assets', 'colour', 'motion', 'copy']) assert.ok(q.includes(axis), axis);
  assert.match(q, /never (see|sees) the boards/i);
  assert.match(q, /\.key\.json/);
  assert.match(read('polish.md'), /quality-bar\.md/);
  assert.doesNotMatch(read('generator-brief.md').split('\n## Prompt\n')[1] ?? '', /quality-bar/);
});

test('quality bar: each reference names the axes it sets the bar for, and compare is run with them', () => {
  const q = read('quality-bar.md');
  assert.match(q, /Sets the bar for/);
  assert.match(q, /--axes/);
  assert.match(q, /not judged/);
});

test('concepts state their assets; the critic fails a concept whose picture has no realistic source', () => {
  const g = read('generator-brief.md').split('\n## Prompt\n')[1];
  assert.match(g, /## Assets/);
  assert.match(read('critic-brief.md'), /no realistic source/);
  assert.match(read('vocabulary.md'), /§10 Assets/);
});

test('the blind quality eval: owner votes are the result, AI judges are reported for agreement only, exact stats', () => {
  const q = readFileSync(join(root, '..', 'evals', 'QUALITY.md'), 'utf8');
  assert.match(q, /owner is the judge/i);
  assert.match(q, /eval-pairs\.mjs/);
  assert.match(q, /--score/);
  assert.match(q, /sign test/);
  assert.match(q, /never substituted/);
});
