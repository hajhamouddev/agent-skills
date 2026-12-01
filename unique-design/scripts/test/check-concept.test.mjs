import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { checkConcept } from '../check-concept.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const FIX = join(here, 'fixtures', 'valid');
const concept = readFileSync(join(FIX, 'concept.md'), 'utf8');
const specimen = readFileSync(join(FIX, 'specimen.html'), 'utf8');
const mockup = readFileSync(join(FIX, 'mockup-home.html'), 'utf8');
const problemsOf = (c, s = specimen, m = mockup) => checkConcept(c, s, m).problems;
const has = (problems, fragment) => assert.ok(problems.some((p) => p.includes(fragment)), `expected "${fragment}" in:\n${problems.join('\n')}`);

test('the valid fixture passes with stats', () => {
  const r = checkConcept(concept, specimen, mockup);
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.stats, { marks: 4, loud: 2, plain: 5, sections: 3 });
});

test('CRLF and backticked row ids parse the same', () => {
  const crlf = concept.replace(/\n/g, '\r\n').replace('| text-link |', '| `text-link` |');
  assert.deepEqual(problemsOf(crlf), []);
});

test('a missing section is reported', () => {
  has(problemsOf(concept.replace('## 6. Restraint', '## Restraint')), '§6 missing');
});

test('competitors must be exactly three', () => {
  has(problemsOf(concept.replace('- Bosun Supply\n', '')), 'Competitors');
});

test('roles need at least six', () => {
  has(problemsOf(concept.replace('- harbour master\n', '')), 'Roles');
});

test('an empty region is reported', () => {
  has(problemsOf(concept.replace('3. The culture around it: sea shanties, fathom marks on lead lines, rigging plans', '3. The culture around it: <what this covers>')), 'region 3');
});

test('fewer than four marks is reported', () => {
  has(problemsOf(concept.replace(/\| Tally \| a knot mark.*\n/, '')), '4–7 marks');
});

test('a mark with an empty meaning is reported', () => {
  has(problemsOf(concept.replace('| one strand = one stage of making |', '|  |')), 'Meaning empty');
});

test('a missing component row is reported', () => {
  has(problemsOf(concept.replace(/\| quote \|.*\n/, '')), 'row quote missing');
});

test('an unknown component row is reported', () => {
  has(problemsOf(concept.replace('| quote |', '| pullquote |')), 'unknown row "pullquote"');
});

test('a component naming a mark not in §4 is reported, case-insensitively accepted otherwise', () => {
  has(problemsOf(concept.replace('| quote | Whipping |', '| quote | Bowline |')), 'mark "Bowline" is not in §4');
  assert.deepEqual(problemsOf(concept.replace('| quote | Whipping |', '| quote | whipping |')), []);
});

test('never-plain rows cannot be plain', () => {
  has(problemsOf(concept.replace('| numbers | Tally | figures with fathom tally marks to scale |', '| numbers | — | plain because figures are plain |')), 'numbers: can never be plain');
});

test('plain without a reason is reported', () => {
  has(problemsOf(concept.replace('plain because the site uses no icons', 'plain because')), 'needs a reason');
});

test('more than three loud rows is reported', () => {
  const loud = concept
    .replace('| nav | Tally | tally knots under items, current one doubled | where you are | rest / current doubled / focus band | quiet |', '| nav | Tally | tally knots under items, current one doubled | where you are | rest / current doubled / focus band | loud |')
    .replace('| heading | Strand | a short laid strand before h2 | a new stage | static | quiet |', '| heading | Strand | a short laid strand before h2 | a new stage | static | loud |');
  has(problemsOf(loud), '4 loud rows');
});

test('a row with a shifted column count is reported', () => {
  has(problemsOf(concept.replace('| one strand under the words, twists to three on hover |', '| one strand | under the words |')), 'wrong number of cells');
});

test('a missing specimen or data-row is reported', () => {
  has(problemsOf(concept, null), 'specimen.html missing');
  has(problemsOf(concept, specimen.replace('data-row="footer"', '')), 'data-row="footer"');
});

test('CLI exits 0 on the fixture and 1 on a broken copy, from a path with spaces', () => {
  const dir = join(mkdtempSync(join(tmpdir(), 'check concept ')), 'my project');
  cpSync(FIX, dir, { recursive: true });
  const script = join(here, '..', 'check-concept.mjs');
  const ok = spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });
  assert.equal(ok.status, 0, ok.stderr + ok.stdout);
  assert.match(ok.stdout, /concept\.md OK: 4 marks, 21 rows \(2 loud, 5 plain\)/);
  writeFileSync(join(dir, 'concept.md'), concept.replace('## 7. Decisions', ''));
  const bad = spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
  assert.match(bad.stdout, /✗ §7 missing/);
});

test('backticked plain-because, marks and loudness are read like bare ones', () => {
  const c = concept
    .replace('plain because the site uses no icons', '`plain because` the site uses no icons')
    .replace('| quote | Whipping |', '| quote | `Whipping` |');
  assert.deepEqual(problemsOf(c), []);
});

test('§8 Page is required, with at least three sections', () => {
  has(problemsOf(concept.replace('## 8. Page', '## Page')), '§8 missing');
  has(problemsOf(concept.replace(/\| 3 \| figures \|.*\n/, '')), 'at least 3 sections');
});

test('§8 rows need an order in sequence, a kind, an answer, and marks from §4', () => {
  has(problemsOf(concept.replace('| 2 | how it', '| 5 | how it')), 'Order must be 2');
  has(problemsOf(concept.replace('| three numbered steps |', '|  |')), 'Kind empty');
  has(problemsOf(concept.replace('| what happens after I order |', '| <visitor question or job> |')), 'Answers empty');
  has(problemsOf(concept.replace('| Tally | how long', '| Knot | how long')), 'mark "Knot" is not in §4');
});

test('a missing home mockup is reported', () => {
  has(problemsOf(concept, specimen, null), 'mockup-home.html missing');
});

test('the mockup sections must match §8 in order', () => {
  const swapped = mockup.replace('data-section="figures"', 'data-section="TMP"')
    .replace(`data-section="how it's made"`, 'data-section="figures"').replace('data-section="TMP"', `data-section="how it's made"`);
  has(problemsOf(concept, specimen, swapped), 'must match §8 in order');
  has(problemsOf(concept, specimen, mockup.replace(/<section data-section="figures">.*\n/, '')), 'must match §8 in order');
});

test('§6 must name a signature mark from §4', () => {
  has(problemsOf(concept.replace('Signature mark: Whipping\n', '')), 'Signature mark');
  has(problemsOf(concept.replace('Signature mark: Whipping', 'Signature mark: Anchor')), 'Signature mark "Anchor" is not in §4');
  assert.deepEqual(problemsOf(concept.replace('Signature mark: Whipping', '**Signature mark:** whipping')), []);
});

test('the signature mark may appear in one §8 section only', () => {
  const twice = concept.replace('| three numbered steps | Strand, Splice |', '| three numbered steps | Strand, Whipping |');
  has(problemsOf(twice), 'appears in 2 sections');
});

test('neighbouring §8 sections must differ in kind', () => {
  const same = concept.replace('| three numbered steps |', '| One rope laid across the screen with the order button (again) |');
  has(problemsOf(same), 'same Kind as the section before it');
  assert.deepEqual(problemsOf(concept.replace('| large figures and prose |', '| one rope laid across the screen with the order button |')), []);
});

test('every mark needs a Limit', () => {
  has(problemsOf(concept.replace('| section breaks and steps only |', '|  |')), 'Limit empty');
  has(problemsOf(concept.replace('| Mark | Form | Meaning | Source | Limit |', '| Mark | Form | Meaning | Source | Where |')), 'Mark | Form | Meaning | Source | Limit');
});

test('§6 must state the signature contrast, 3:1 or more in both themes', () => {
  has(problemsOf(concept.replace(/Signature contrast:.*\n/, '')), 'Signature contrast: light <n>:1');
  has(problemsOf(concept.replace('dark 5.1:1', 'dark 1.4:1')), 'dark 1.4:1 is under 3:1');
  has(problemsOf(concept.replace('light 7.2:1, ', '')), 'no light ratio');
  assert.deepEqual(problemsOf(concept.replace('light 7.2:1', 'light 3:1')), []);
});

test('§1 needs at least three sampled colours with sources', () => {
  has(problemsOf(concept.replace(/### Colours taken[\s\S]*?(?=\n### Roles)/, '')), 'Colours taken: needs a table');
  has(problemsOf(concept.replace(/\| Bosun Supply \| #c62828.*\n/, '')), 'need at least 3 sampled colours');
  has(problemsOf(concept.replace('| #2e7d32 |', '| greenish |')), '"greenish" is not a colour');
});

test('§6 Palette must be stated and clear of every sampled brand colour', () => {
  has(problemsOf(concept.replace(/Palette:.*\n/, '')), 'Palette: accent');
  has(problemsOf(concept.replace('accent #6b4a2b', 'accent #c42a2a')), "from Bosun Supply's #c62828: the same colour");
  const close = concept.replace('accent #6b4a2b', 'accent #b53a2e');
  has(problemsOf(close), 'name Bosun Supply in a §7 decision');
  const explained = close.replace('| 2026-10-01 | Laid rope |', '| 2026-10-01 | Accent stays near Bosun Supply red: darker and browner, never beside rope imagery |\n| 2026-10-01 | Laid rope |');
  assert.ok(!problemsOf(explained).some((p) => p.includes('Bosun Supply')), problemsOf(explained).join('\n'));
});

test('neutral palette colours never collide (white and black are nobody\'s)', () => {
  const white = concept.replace('| #1d4f91 |', '| #ffffff |');
  assert.ok(!problemsOf(white).some((p) => p.includes('the same colour')));
});

test('§1 Visitors needs who, reading sizes and three first-screen answers', () => {
  has(problemsOf(concept.replace(/### Visitors[\s\S]*?(?=### Own marks)/, '')), '§1 Visitors: missing');
  has(problemsOf(concept.replace('Reading: body 18px', 'Reading: body 14px')), 'body 14px is under 16px');
  has(problemsOf(concept.replace('targets 44px', 'targets 20px')), 'under WCAG 2.2');
  has(problemsOf(concept.replace('3. What do I do next? Order a rope.\n', '')), 'need at least 3 first-screen questions');
  has(problemsOf(concept.replace(/^Who: .*$/m, 'Who: <who visits>')), '"Who:" empty');
});

// Round-1 site studies (2026-10-11): the states owners never see designed, the two signature models, one-theme sites.

test('the not-found, page-loading and page-transition rows are required', () => {
  for (const id of ['not-found', 'page-loading', 'page-transition']) {
    has(problemsOf(concept.replace(new RegExp(`\\| ${id} \\|.*\\n`), '')), `row ${id} missing`);
  }
});

test('not-found can never be plain; page-loading and page-transition may be, with a reason', () => {
  has(problemsOf(concept.replace(/\| not-found \|.*\n/, '| not-found | — | plain because the host serves one | — | — | quiet | public/404.html |\n')), '§5 not-found: can never be plain');
  assert.deepEqual(problemsOf(concept), []);
});

test('the CLI reports the real row count', () => {
  const dir = mkdtempSync(join(tmpdir(), 'cc-'));
  cpSync(FIX, dir, { recursive: true });
  const r = spawnSync(process.execPath, [join(here, '..', 'check-concept.mjs'), dir], { encoding: 'utf8' });
  assert.match(r.stdout, /21 rows/);
});

test('Signature model: medium lets the signature appear in sections of different kinds', () => {
  const medium = concept.replace('Signature mark: Whipping', 'Signature mark: Whipping\nSignature model: medium (the rope is the page\'s ground and frame)')
    .replace('| three numbered steps | Strand, Splice |', '| three numbered steps | Strand, Whipping |');
  assert.deepEqual(problemsOf(medium), []);
});

test('Signature model: medium still fails when two signature sections are the same kind', () => {
  const medium = concept.replace('Signature mark: Whipping', 'Signature mark: Whipping\nSignature model: medium (the rope is the page\'s ground and frame)')
    .replace('| large figures and prose | Tally |', '| One rope laid across the screen with the order button (again) | Tally, Whipping |');
  has(problemsOf(medium), 'same kind of thing');
});

test('Signature model: stage (or no line) keeps the one-section rule; other values are reported', () => {
  const twice = concept.replace('| three numbered steps | Strand, Splice |', '| three numbered steps | Strand, Whipping |');
  has(problemsOf(twice.replace('Signature mark: Whipping', 'Signature mark: Whipping\nSignature model: stage')), 'appears in 2 sections');
  has(problemsOf(concept.replace('Signature mark: Whipping', 'Signature mark: Whipping\nSignature model: everywhere')), 'Signature model must be stage or medium');
});

test('Themes: one needs a §7 decision that names the theme', () => {
  const one = concept.replace('Signature mark: Whipping', 'Signature mark: Whipping\nThemes: one (the ground is the tarred deck, the concept\'s medium)');
  has(problemsOf(one), 'one theme needs a §7 decision');
  const decided = one.replace('| 2026-10-01 | Laid rope |', '| 2026-10-01 | One theme: the deck is the ground, a dark copy would be a different ship |\n| 2026-10-01 | Laid rope |');
  assert.deepEqual(problemsOf(decided), []);
});

test('§9 Corrections is optional; when present, every row quotes the owner and states a rule', () => {
  const table = '\n## 9. Corrections\n\n| # | Date | Axis | Element | Shown | Owner said | Changed to | Rule |\n|---|---|---|---|---|---|---|---|\n';
  const good = '| 1 | 2026-10-12 | edges | story cards | a: hairline card, b: no card, c: ruled label | "the cards feel a bit cheap" | b: captions on the ground with a stencil value | a panel must hold 3:1 at its edge or not exist |\n';
  assert.deepEqual(problemsOf(concept + table + good), []);
  has(problemsOf(concept + table + good.replace('"the cards feel a bit cheap"', 'cards cheap')), 'Owner said must quote the owner');
  has(problemsOf(concept + table + good.replace('| a panel must hold 3:1 at its edge or not exist |', '|  |')), 'Rule empty');
});

// §10 Assets (step 4 of the quality plan, 2026-10-12): every picture the concept needs has a real source.
test('§10 Assets is required, with known sources and every column filled', () => {
  has(problemsOf(concept.replace(/## 10\. Assets[\s\S]*$/, '')), '§10 missing');
  has(problemsOf(concept.replace('| drawn in code |', '| vibes |')), 'Source "vibes"');
  has(problemsOf(concept.replace('| two hours of SVG |', '|  |')), 'Cost empty');
});

test('a signature or hero asset drawn in code needs a §7 decision saying why code is enough', () => {
  const sig = concept.replace('| rope diagram | how it\'s made | drawn in code |', '| laid rope | hero | drawn in code |');
  has(problemsOf(sig), 'needs a §7 decision');
  const decided = sig.replace('| 2026-10-01 | Laid rope |', '| 2026-10-01 | The laid rope is drawn in code: its strands are geometry, a photograph would add nothing |\n| 2026-10-01 | Laid rope |');
  assert.deepEqual(problemsOf(decided), []);
});

test('a generated asset names its model and licence, and says no exclusive copyright can be held', () => {
  const gen = concept.replace("| rope diagram | how it's made | drawn in code | the three stages are geometry | two hours of SVG | ours | yes |",
    "| rope diagram | how it's made | generated | a painterly plate per stage | an afternoon | FLUX.2-klein-4B, Apache-2.0 | yes |");
  has(problemsOf(gen), 'no exclusive rights');
  assert.deepEqual(problemsOf(gen.replace('FLUX.2-klein-4B, Apache-2.0', 'FLUX.2-klein-4B, Apache-2.0; not copyrightable, no exclusive rights')), []);
});

test('in the stage signature section only the signature itself needs the §7 decision; a small mark drawn in code there does not', () => {
  // Move the signature to the figures section (stage model: one section), then put two code-drawn assets there.
  const moved = concept.replace('| one rope laid across the screen with the order button | Strand, Whipping |', '| one rope laid across the screen with the order button | Strand |')
    .replace('| large figures and prose | Tally |', '| large figures and prose | Tally, Whipping |')
    .replace("| workshop photos | figures | client's own |", "| tally marks | figures | drawn in code |");
  assert.deepEqual(problemsOf(moved), []);
  has(problemsOf(moved.replace('| tally marks | figures | drawn in code |', '| whipping band | figures | drawn in code |')), '§10 whipping band: drawn in code');
});
