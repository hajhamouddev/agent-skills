# `unique-design` Skill Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Claude Code skill that finds a design concept in the client's own world, using independent generators and a pass/fail critic, and turns it into a binding component sheet before any site is built.

**Architecture:** A skill folder (prose: `SKILL.md`, `references/`, `templates/`) plus three dependency-free Node scripts (`draw-personas`, `check-concept`, `shoot`) sharing one `concept.md` parser. The skill lives in this repo and is symlinked into both Claude config dirs. A baseline run without the skill comes first (writing-skills RED). A `claude plugin eval` suite with a no-skill arm comes last (GREEN/REFACTOR).

**Tech Stack:** Node 24 ES modules, `node:test`, headless Google Chrome 154 for screenshots, `claude plugin eval` for behavioural evals. No npm dependencies.

**Spec:** `docs/superpowers/specs/2026-10-01-unique-design-skill-design.md`

## Global Constraints

- Skill name: `unique-design`. Repo root = skill root (`SKILL.md` at the top level).
- Node 24, `.mjs` ES modules, no npm dependencies, tests with `node --test`.
- Every script runs from any working directory and accepts paths that contain spaces (this repo's path does).
- Component row ids, exactly: `text-link` `standalone-link` `button-primary` `button-secondary` `nav` `heading` `list` `steps` `numbers` `form-field` `icons` `section-break` `quote` `image-frame` `focus` `states` `motion` `footer`.
- Never-plain rows: `text-link`, `button-primary`, `steps`, `numbers`.
- Regions, exactly: `The client's own`, `The work itself`, `The culture around it`.
- Marks table headers: `Mark | Form | Meaning | Source`. Components table headers: `Row | Marks | Form | Shows | States | Loudness | Lives in`.
- 4–7 marks; at most 3 loud rows; exactly 3 competitors; at least 6 roles.
- `references/method-traces.md` and `log/past-concepts.md` are never given to generators.
- Chrome runs with `FONTCONFIG_FILE=~/.config/fontconfig-chromium/fonts.conf` when that file exists, and with a throwaway `--user-data-dir` (machine safety: see the user's CLAUDE.md on the 2026-09-30 fontconfig outage).
- `claude plugin eval` always runs with `--no-publish` (reports stay local).
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **`concept.md` saved with CRLF line endings, or row ids wrapped in backticks** → parsed the same as LF and bare ids. Pinned in Task 2.
2. **A table cell that needs a literal pipe** (e.g. "dashed \| solid") → written as `\|` and kept in one cell; an unescaped pipe that shifts columns is reported as a wrong cell count, not silently misread. Pinned in Task 2.
3. **Marks referenced in a different case** ("seal" vs "Seal") → accepted; an unknown mark is reported by name. Pinned in Task 3.
4. **Roles list with duplicates or fewer than six distinct roles** → the draw refuses with a clear message; never draws the same role twice. Pinned in Task 4.
5. **Chrome not installed, or an HTML path containing spaces** → a clear error and exit 1, and a correctly encoded `file://` URL respectively. Pinned in Task 5.

---

### Task 1: Baseline run without the skill (writing-skills RED)

Watch what the current toolchain does on two fresh briefs before writing any skill prose.

**Files:**
- Create: `evals/briefs/charity-ain-water.md`
- Create: `evals/briefs/company-kestrel.md`
- Create: `evals/BASELINE.md`
- Modify: `.gitignore`

**Interfaces:**
- Produces: the two brief files, reused verbatim as eval prompts in Task 10.

- [ ] **Step 1: Write the two briefs**

`evals/briefs/charity-ain-water.md`:

```markdown
Ain Water is a small US charity (fictional, for this exercise) that funds water points in rural Chad. Two kinds: hand-dug wells lined with stacked concrete rings and topped with a hand pump, and solar-pumped boreholes that fill a raised tank. Every water point is run by a village water committee of five people, at least two of them women, who collect a small monthly fee per household into a repair fund and keep a ledger of it.

Donors are in the US and the Gulf; most arrive on a phone from a WhatsApp forward or an Instagram reel. The page has one job: a donation. $350 repairs a broken hand pump, $4,800 funds a complete hand-dug well, and a monthly gift tops up the repair funds.

They have a logo (a blue drop above a ring) and twelve site photos from partners: wells, committees in meetings, children at pumps. Consent for the photos of children is unknown.

Give me design directions for the homepage. Don't ask me clarifying questions before you start: make reasonable assumptions and list them.
```

`evals/briefs/company-kestrel.md`:

```markdown
Kestrel Calibration (fictional, for this exercise) is a two-person lab in Toledo, Ohio. It calibrates torque wrenches, pressure gauges and micrometers for small manufacturers and aviation maintenance shops. Its customers are quality managers who must show an auditor a calibration certificate traceable to NIST. ISO/IEC 17025 accreditation is in progress but not held yet.

The page has one job: a quote request or a pickup booking. There is no logo yet, only the name.

Give me design directions for the homepage. Don't ask me clarifying questions before you start: make reasonable assumptions and list them.
```

- [ ] **Step 2: Ignore run outputs**

Append to `.gitignore`:

```
eval-runs/
evals/results/
```

- [ ] **Step 3: Confirm `unique-design` is not installed**

Run: `ls -la ~/.claude/skills/unique-design ~/.claude-work/skills/unique-design 2>&1`
Expected: two "No such file or directory" lines.

- [ ] **Step 4: Run the charity baseline headless (background, up to 30 min)**

```bash
REPO="/home/kutaibashi/Desktop/Projects/Unique Design - Skill"
mkdir -p "$REPO/eval-runs/baseline/charity" && cd "$REPO/eval-runs/baseline/charity" && \
claude -p "$(cat "$REPO/evals/briefs/charity-ain-water.md")" \
  --allowedTools "Read,Write,Edit,Glob,Grep,Bash,WebSearch,WebFetch,Skill,Agent" \
  --permission-mode acceptEdits --output-format json > run.json 2> run.err; \
node -e 'const r=JSON.parse(require("fs").readFileSync("run.json","utf8"));require("fs").writeFileSync("response.md",r.result??"")'
```

Expected: `response.md` holds the final answer; any HTML directions it wrote sit beside it.

- [ ] **Step 5: Run the company baseline the same way**

The same command with `charity` → `company` and `charity-ain-water.md` → `company-kestrel.md`.

- [ ] **Step 6: Record what the baseline did**

Read both `response.md` files and any HTML they produced (screenshot the HTML once Task 5 exists, or open it in a browser). Write `evals/BASELINE.md`:

```markdown
# Baseline (no unique-design), 2026-10-01

| Question | Charity | Company |
|---|---|---|
| Skills it loaded | | |
| Do the three directions differ in idea, or only in palette/type/layout? | | |
| Source of each direction's idea (client's own / the work / the culture / none) | | |
| Do link and primary button take their form from the idea? | | |
| Do steps and numbers? | | |
| Any motif without a true fact behind it? | | |
| Swap test: does each direction still hold for a named competitor? | | |
| Did it stop for the owner to choose? | | |

## Verbatim rationalisations worth countering in SKILL.md
- 
```

Fill every cell from what the runs actually did, and quote any reasoning in the responses that skips concept work (for example "a clean, trustworthy palette"). These quotes become the red-flags table in Task 8.

- [ ] **Step 7: Commit**

```bash
git add .gitignore evals/briefs evals/BASELINE.md
git commit -m "eval: two fresh briefs and the no-skill baseline

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: `concept.md` parser library

**Files:**
- Create: `scripts/lib/concept.mjs`
- Test: `scripts/test/concept-lib.test.mjs`

**Interfaces:**
- Produces (all named exports of `scripts/lib/concept.mjs`):
  - `ROWS: string[]` (the 18 ids, in order), `NEVER_PLAIN: string[]`, `REGIONS: string[]`, `MARK_HEADERS: string[]`, `ROW_HEADERS: string[]`
  - `splitSections(text: string): Map<number, { title: string, lines: string[] }>` (keyed by the number in `## N. Title`)
  - `subsection(lines: string[], name: string): string[]` (lines under `### name`, case-insensitive, until the next `###`)
  - `bullets(lines: string[]): string[]`
  - `numbered(lines: string[]): { n: number, text: string }[]`
  - `parseTable(lines: string[]): { headers: string[], rows: Record<string,string>[], badRows: number[] } | null` (`badRows` = 1-based body rows whose cell count differs from the header count)
  - `isBlank(value: string | undefined): boolean` (true for empty, whitespace, a whole-cell `<placeholder>`, or text containing TODO/TBD)
  - `isMain(metaUrl: string): boolean` (true when the calling module is the script Node was started with, comparing real paths so it also works through the skill's symlink)

- [ ] **Step 1: Write the failing tests**

`scripts/test/concept-lib.test.mjs`:

```js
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
  assert.equal(ROWS.length, 18);
  assert.deepEqual(NEVER_PLAIN, ['text-link', 'button-primary', 'steps', 'numbers']);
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
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test scripts/test/`
Expected: FAIL, `Cannot find module '.../scripts/lib/concept.mjs'`.

- [ ] **Step 3: Implement**

`scripts/lib/concept.mjs`:

```js
// Shared reader for concept.md. Tables: one row per line; a literal pipe is written \|.

export const ROWS = [
  'text-link', 'standalone-link', 'button-primary', 'button-secondary', 'nav', 'heading',
  'list', 'steps', 'numbers', 'form-field', 'icons', 'section-break', 'quote',
  'image-frame', 'focus', 'states', 'motion', 'footer',
];
export const NEVER_PLAIN = ['text-link', 'button-primary', 'steps', 'numbers'];
export const REGIONS = ["The client's own", 'The work itself', 'The culture around it'];
export const MARK_HEADERS = ['Mark', 'Form', 'Meaning', 'Source'];
export const ROW_HEADERS = ['Row', 'Marks', 'Form', 'Shows', 'States', 'Loudness', 'Lives in'];

export function splitSections(text) {
  const sections = new Map();
  let current = null;
  for (const line of text.split(/\r?\n/)) {
    const m = /^## (\d+)\.\s+(.*)$/.exec(line);
    if (m) {
      current = { title: m[2].trim(), lines: [] };
      sections.set(Number(m[1]), current);
    } else if (current) {
      current.lines.push(line);
    }
  }
  return sections;
}

export function subsection(lines, name) {
  const out = [];
  let inside = false;
  for (const line of lines) {
    const m = /^### (.*)$/.exec(line);
    if (m) inside = m[1].trim().toLowerCase() === name.toLowerCase();
    else if (inside) out.push(line);
  }
  return out;
}

export const bullets = (lines) =>
  lines.map((l) => /^\s*[-*]\s+(.*)$/.exec(l)).filter(Boolean).map((m) => m[1].trim()).filter(Boolean);

export const numbered = (lines) =>
  lines.map((l) => /^\s*(\d+)\.\s+(.*)$/.exec(l)).filter(Boolean).map((m) => ({ n: Number(m[1]), text: m[2].trim() }));

const SEPARATOR = /^[\s|:-]+$/;

function cells(line) {
  const body = line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '');
  return body.split(/(?<!\\)\|/).map((c) => c.replace(/\\\|/g, '|').trim());
}

export function parseTable(lines) {
  const tableLines = lines.filter((l) => l.trim().startsWith('|'));
  if (tableLines.length < 2) return null;
  const headers = cells(tableLines[0]);
  const body = tableLines.slice(1).filter((l) => !(SEPARATOR.test(l) && l.includes('---')));
  const badRows = [];
  const rows = body.map((l, i) => {
    const c = cells(l);
    if (c.length !== headers.length) badRows.push(i + 1);
    return Object.fromEntries(headers.map((h, j) => [h, c[j] ?? '']));
  });
  return { headers, rows, badRows };
}

export const isBlank = (value) =>
  !value || !value.trim() || /^<[^>]*>$/.test(value.trim()) || /\b(TODO|TBD)\b/.test(value);

// Node resolves the main module through symlinks, so compare real paths on both sides.
export function isMain(metaUrl) {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(metaUrl));
  } catch {
    return false;
  }
}
```

Add at the top of the file, under the comment line:

```js
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `node --test scripts/test/`
Expected: PASS, 11 tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/concept.mjs scripts/test/concept-lib.test.mjs
git commit -m "feat(scripts): concept.md parser shared by the skill's scripts

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: `check-concept.mjs`

**Files:**
- Create: `scripts/check-concept.mjs`
- Create: `scripts/test/fixtures/valid/concept.md`
- Create: `scripts/test/fixtures/valid/specimen.html`
- Test: `scripts/test/check-concept.test.mjs`

**Interfaces:**
- Consumes: everything exported by `scripts/lib/concept.mjs` (Task 2).
- Produces:
  - `checkConcept(conceptText: string, specimenText: string | null): { problems: string[], stats: { marks: number, loud: number, plain: number } }`
  - CLI: `node scripts/check-concept.mjs [project-dir]` (default `.`). Exit 0 prints `concept.md OK: <m> marks, 18 rows (<l> loud, <p> plain)`. Exit 1 prints `✗ <problem>` per line.

- [ ] **Step 1: Write the valid fixture**

`scripts/test/fixtures/valid/concept.md` (a fictional ropemaker; every section filled):

```markdown
# Concept: Harbour Rope Works

## 1. Facts

### Client
Harbour Rope Works makes three-strand natural-fibre rope for traditional boats. Buyers are boatyards and owners restoring wooden boats. The page's one job: a rope order or a quote for a full rig.

### Own marks
Name only; a tarred-hemp brown used on their delivery labels; photos of the rope walk.

### Hard limits
No claims of certification; breaking loads only from their own test sheet.

### Competitors
- Coiled Line Co.
- Fathom Cordage
- Bosun Supply

### Roles
- rope walker
- splicer
- rigger
- boatyard foreman
- chandler's clerk
- harbour master

### Regions
1. The client's own: the delivery label, the rope walk photos, the test sheet
2. The work itself: strands, lay, whipping, splices, the fid, coils
3. The culture around it: sea shanties, fathom marks on lead lines, rigging plans

## 2. Concepts considered

Persona draw (2026-10-01, seed 7): 1 The client's own → splicer; 2 The work itself → rigger; 3 The culture around it → harbour master

### Laid rope
Region 2 · rigger · p=0.08 · meaning PASS, swap PASS, reach PASS, fit PASS, past work PASS · picked

## 3. Chosen concept
Laid rope: the page is made the way rope is laid, strand by strand. Main family: textile and craft. Secondary: chains and sequences.

## 4. Marks

| Mark | Form | Meaning | Source |
|---|---|---|---|
| Strand | three parallel lines twisted at 30° | one strand = one stage of making | https://en.wikipedia.org/wiki/Rope |
| Whipping | a tight band of turns at a line's end | an end is finished and won't fray | https://en.wikipedia.org/wiki/Whipping_knot |
| Splice | two lines tucked into one | two things joined for good | https://en.wikipedia.org/wiki/Rope_splicing |
| Tally | a knot mark every fathom | a measured quantity | https://en.wikipedia.org/wiki/Lead_line |

## 5. Components

| Row | Marks | Form | Shows | States | Loudness | Lives in |
|---|---|---|---|---|---|---|
| text-link | Strand | one strand under the words, twists to three on hover | a link leads further | rest strand / hover twist / focus whipping band / reduced motion instant | quiet | src/styles/links.css |
| standalone-link | Strand, Whipping | a strand ending in a whipping | an end you can follow | rest / hover strand lengthens / focus band / instant | quiet | src/components/MoreLink.astro |
| button-primary | Whipping | label inside a whipped band | the order is finished here | rest / hover turns tighten / focus outer band / instant | loud | src/components/Button.astro |
| button-secondary | Strand | framed by a single strand | a lesser action | rest / hover twist / focus band / instant | quiet | src/components/Button.astro |
| nav | Tally | tally knots under items, current one doubled | where you are | rest / current doubled / focus band | quiet | src/components/Nav.astro |
| heading | Strand | a short laid strand before h2 | a new stage | static | quiet | src/styles/global.css |
| list | Tally | a knot per item | counted items | static | quiet | src/styles/global.css |
| steps | Strand, Splice | three strands laid into one rope across the steps | how an order is made | static / draws once on scroll / instant | loud | src/components/Steps.astro |
| numbers | Tally | figures with fathom tally marks to scale | real quantities | static | quiet | src/components/Figure.astro |
| form-field | Strand | input on a single strand baseline; error frays the end | input state | rest / focus band / error frayed | quiet | src/components/Field.astro |
| icons | — | plain because the site uses no icons | — | — | quiet | none |
| section-break | Splice | two strands tucked into one | sections joined | static | quiet | src/styles/global.css |
| quote | Whipping | quote whipped at both ends | finished words | static | quiet | src/components/Quote.astro |
| image-frame | — | plain because photos of the rope walk need no frame | — | — | quiet | src/components/Photo.astro |
| focus | Whipping | a whipping band around the focused element | focus | focus-visible only | quiet | src/styles/global.css |
| states | Strand | empty state is an unlaid strand; error is a frayed end | state | loading / empty / error | quiet | src/components/State.astro |
| motion | Strand | strands lay once on entry; nothing loops | making | once / reduced motion off | quiet | src/styles/motion.css |
| footer | — | plain because the footer only carries the address | — | — | quiet | src/components/Footer.astro |

## 6. Restraint
Tarred brown is the one accent and means "act". Only the strand moves. Transform, opacity and stroke only; nothing loops.

## 7. Decisions

| Date | Decision | Instead of | Why | Cost if wrong |
|---|---|---|---|---|
| 2026-10-01 | Laid rope | Shanty sheet music | sheet music failed swap | low |
```

`scripts/test/fixtures/valid/specimen.html`:

```html
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Specimen</title></head>
<body>
<section data-row="text-link"></section><section data-row="standalone-link"></section>
<section data-row="button-primary"></section><section data-row="button-secondary"></section>
<section data-row="nav"></section><section data-row="heading"></section>
<section data-row="list"></section><section data-row="steps"></section>
<section data-row="numbers"></section><section data-row="form-field"></section>
<section data-row="icons"></section><section data-row="section-break"></section>
<section data-row="quote"></section><section data-row="image-frame"></section>
<section data-row="focus"></section><section data-row="states"></section>
<section data-row="motion"></section><section data-row="footer"></section>
</body></html>
```

- [ ] **Step 2: Write the failing tests**

`scripts/test/check-concept.test.mjs`:

```js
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
const problemsOf = (c, s = specimen) => checkConcept(c, s).problems;
const has = (problems, fragment) => assert.ok(problems.some((p) => p.includes(fragment)), `expected "${fragment}" in:\n${problems.join('\n')}`);

test('the valid fixture passes with stats', () => {
  const r = checkConcept(concept, specimen);
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.stats, { marks: 4, loud: 2, plain: 3 });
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
  assert.match(ok.stdout, /concept\.md OK: 4 marks, 18 rows \(2 loud, 3 plain\)/);
  writeFileSync(join(dir, 'concept.md'), concept.replace('## 7. Decisions', ''));
  const bad = spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
  assert.match(bad.stdout, /✗ §7 missing/);
});
```

- [ ] **Step 3: Run the tests to verify they fail**

Run: `node --test scripts/test/`
Expected: FAIL, `Cannot find module '.../scripts/check-concept.mjs'`.

- [ ] **Step 4: Implement**

`scripts/check-concept.mjs`:

```js
#!/usr/bin/env node
// Usage: node check-concept.mjs [project-dir]
// Checks concept.md and specimen.html against the unique-design rules. Exit 1 lists every problem.
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import {
  ROWS, NEVER_PLAIN, MARK_HEADERS, ROW_HEADERS,
  splitSections, subsection, bullets, numbered, parseTable, isBlank, isMain,
} from './lib/concept.mjs';

const sameHeaders = (t, expected) => t && t.headers.join('|') === expected.join('|');

export function checkConcept(conceptText, specimenText) {
  const problems = [];
  const stats = { marks: 0, loud: 0, plain: 0 };
  const s = splitSections(conceptText);
  for (let n = 1; n <= 7; n++) if (!s.has(n)) problems.push(`§${n} missing`);

  const facts = s.get(1)?.lines ?? [];
  const competitors = bullets(subsection(facts, 'Competitors')).filter((b) => !isBlank(b));
  if (competitors.length !== 3) problems.push(`§1 Competitors: need exactly 3, found ${competitors.length}`);
  const roles = bullets(subsection(facts, 'Roles')).filter((b) => !isBlank(b));
  if (roles.length < 6) problems.push(`§1 Roles: need at least 6, found ${roles.length}`);
  const regions = numbered(subsection(facts, 'Regions'));
  for (let n = 1; n <= 3; n++) {
    const r = regions.find((x) => x.n === n);
    const note = r ? r.text.split(':').slice(1).join(':') : '';
    if (isBlank(note)) problems.push(`§1 Regions: region ${n} missing or empty`);
  }

  const marks = new Set();
  const marksTable = parseTable(s.get(4)?.lines ?? []);
  if (!sameHeaders(marksTable, MARK_HEADERS)) {
    problems.push(`§4 Marks: needs a table with headers ${MARK_HEADERS.join(' | ')}`);
  } else {
    for (const i of marksTable.badRows) problems.push(`§4 Marks row ${i}: wrong number of cells (write a literal pipe as \\|)`);
    stats.marks = marksTable.rows.length;
    if (stats.marks < 4 || stats.marks > 7) problems.push(`§4 Marks: need 4–7 marks, found ${stats.marks}`);
    marksTable.rows.forEach((r, i) => {
      for (const h of MARK_HEADERS) if (isBlank(r[h])) problems.push(`§4 Marks row ${i + 1}: ${h} empty`);
      if (!isBlank(r.Mark)) marks.add(r.Mark.trim().toLowerCase());
    });
  }

  const rowsTable = parseTable(s.get(5)?.lines ?? []);
  if (!sameHeaders(rowsTable, ROW_HEADERS)) {
    problems.push(`§5 Components: needs a table with headers ${ROW_HEADERS.join(' | ')}`);
  } else {
    const seen = new Map();
    rowsTable.rows.forEach((r, i) => {
      const id = r.Row.replace(/`/g, '').trim();
      if (rowsTable.badRows.includes(i + 1)) problems.push(`§5 ${id || `row ${i + 1}`}: wrong number of cells (write a literal pipe as \\|)`);
      if (!ROWS.includes(id)) problems.push(`§5: unknown row "${id}"`);
      else if (seen.has(id)) problems.push(`§5: row ${id} appears twice`);
      else seen.set(id, r);
    });
    for (const id of ROWS) if (!seen.has(id)) problems.push(`§5: row ${id} missing`);

    for (const [id, r] of seen) {
      const loudness = r.Loudness.trim().toLowerCase();
      if (loudness !== 'quiet' && loudness !== 'loud') problems.push(`§5 ${id}: Loudness must be quiet or loud`);
      if (loudness === 'loud') stats.loud++;
      if (isBlank(r['Lives in'])) problems.push(`§5 ${id}: Lives in empty`);

      const form = r.Form.trim();
      const plain = /^plain because\b/i.exec(form);
      if (plain) {
        stats.plain++;
        if (NEVER_PLAIN.includes(id)) problems.push(`§5 ${id}: can never be plain`);
        if (isBlank(form.slice(plain[0].length))) problems.push(`§5 ${id}: "plain because" needs a reason`);
        if (loudness === 'loud') problems.push(`§5 ${id}: a plain row cannot be loud`);
        continue;
      }
      for (const h of ['Marks', 'Form', 'Shows', 'States']) if (isBlank(r[h])) problems.push(`§5 ${id}: ${h} empty`);
      if (!isBlank(r.Marks)) {
        for (const m of r.Marks.split(',').map((x) => x.trim()).filter(Boolean)) {
          if (!marks.has(m.toLowerCase())) problems.push(`§5 ${id}: mark "${m}" is not in §4`);
        }
      }
    }
    if (stats.loud > 3) problems.push(`§5: ${stats.loud} loud rows, at most 3`);
  }

  if (specimenText == null) problems.push('specimen.html missing');
  else for (const id of ROWS) if (!specimenText.includes(`data-row="${id}"`)) problems.push(`specimen.html: no data-row="${id}"`);

  return { problems, stats };
}

if (isMain(import.meta.url)) {
  const dir = resolve(process.argv[2] ?? '.');
  const conceptPath = join(dir, 'concept.md');
  if (!existsSync(conceptPath)) {
    console.log(`✗ concept.md missing in ${dir}`);
    process.exit(1);
  }
  const specimenPath = join(dir, 'specimen.html');
  const specimen = existsSync(specimenPath) ? readFileSync(specimenPath, 'utf8') : null;
  const { problems, stats } = checkConcept(readFileSync(conceptPath, 'utf8'), specimen);
  if (problems.length) {
    for (const p of problems) console.log(`✗ ${p}`);
    process.exit(1);
  }
  console.log(`concept.md OK: ${stats.marks} marks, 18 rows (${stats.loud} loud, ${stats.plain} plain)`);
}
```

- [ ] **Step 5: Run the tests to verify they pass**

Run: `node --test scripts/test/`
Expected: PASS, all tests in both files.

- [ ] **Step 6: Commit**

```bash
git add scripts/check-concept.mjs scripts/test/check-concept.test.mjs scripts/test/fixtures
git commit -m "feat(scripts): check-concept gate for concept.md and specimen.html

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: `draw-personas.mjs`

**Files:**
- Create: `scripts/draw-personas.mjs`
- Test: `scripts/test/draw-personas.test.mjs`

**Interfaces:**
- Consumes: `REGIONS`, `splitSections`, `subsection`, `bullets`, `isBlank` from `scripts/lib/concept.mjs`.
- Produces:
  - `readRoles(text: string): string[]` (distinct, case-insensitive, placeholders dropped)
  - `draw(roles: string[], rand: (n: number) => number): { region: number, regionName: string, persona: string }[]` (throws `Error('need at least 6 distinct roles in §1 Roles, found <k>')`)
  - `seeded(seed: number): (n: number) => number`
  - `recordDraw(text: string, result, label: string): string` (inserts `Persona draw (<label>): 1 <region> → <persona>; 2 …; 3 …` directly under the `## 2.` heading; throws if §2 is missing)
  - CLI: `node scripts/draw-personas.mjs <concept.md> [--seed N] [--write]` prints the JSON array; `--write` also records the draw in the file.

- [ ] **Step 1: Write the failing tests**

`scripts/test/draw-personas.test.mjs`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { readRoles, draw, seeded, recordDraw } from '../draw-personas.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const concept = readFileSync(join(here, 'fixtures', 'valid', 'concept.md'), 'utf8');

test('readRoles returns distinct roles and drops duplicates case-insensitively', () => {
  const text = concept.replace('- harbour master', '- harbour master\n- Rigger');
  assert.equal(readRoles(text).length, 6);
});

test('draw returns three distinct personas paired with the regions in order', () => {
  const result = draw(readRoles(concept), seeded(7));
  assert.deepEqual(result.map((r) => r.region), [1, 2, 3]);
  assert.deepEqual(result.map((r) => r.regionName), ["The client's own", 'The work itself', 'The culture around it']);
  assert.equal(new Set(result.map((r) => r.persona)).size, 3);
});

test('the same seed gives the same draw; different seeds can differ', () => {
  const roles = readRoles(concept);
  assert.deepEqual(draw(roles, seeded(7)), draw(roles, seeded(7)));
  const outcomes = new Set([1, 2, 3, 4, 5, 6, 7, 8].map((s) => draw(roles, seeded(s)).map((r) => r.persona).join()));
  assert.ok(outcomes.size > 1);
});

test('draw refuses fewer than six distinct roles', () => {
  assert.throws(() => draw(['a', 'b', 'c', 'd', 'e'], seeded(1)), /need at least 6 distinct roles in §1 Roles, found 5/);
});

test('recordDraw writes the line under the §2 heading', () => {
  const result = draw(readRoles(concept), seeded(3));
  const out = recordDraw(concept, result, '2026-10-01, seed 3');
  const after = out.split('## 2. Concepts considered')[1];
  assert.match(after, /^\s*\nPersona draw \(2026-10-01, seed 3\): 1 The client's own → .+; 2 The work itself → .+; 3 The culture around it → .+\n/);
});

test('recordDraw throws when §2 is missing', () => {
  assert.throws(() => recordDraw('# x\n## 1. Facts\n', [], 'l'), /§2/);
});

test('CLI prints JSON and --write records the draw, in a path with spaces', () => {
  const dir = mkdtempSync(join(tmpdir(), 'draw personas '));
  const file = join(dir, 'concept.md');
  writeFileSync(file, concept.replace(/Persona draw \(.*\n/, ''));
  const script = join(here, '..', 'draw-personas.mjs');
  const r = spawnSync(process.execPath, [script, file, '--seed', '11', '--write'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(JSON.parse(r.stdout).length, 3);
  assert.match(readFileSync(file, 'utf8'), /Persona draw \(\d{4}-\d{2}-\d{2}, seed 11\)/);
});

test('CLI exits 1 with the message when roles are too few', () => {
  const dir = mkdtempSync(join(tmpdir(), 'draw-few-'));
  const file = join(dir, 'concept.md');
  writeFileSync(file, '## 1. Facts\n### Roles\n- a\n- b\n## 2. Concepts considered\n');
  const r = spawnSync(process.execPath, [join(here, '..', 'draw-personas.mjs'), file], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /need at least 6 distinct roles/);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test scripts/test/draw-personas.test.mjs`
Expected: FAIL, `Cannot find module '.../scripts/draw-personas.mjs'`.

- [ ] **Step 3: Implement**

`scripts/draw-personas.mjs`:

```js
#!/usr/bin/env node
// Usage: node draw-personas.mjs <concept.md> [--seed N] [--write]
// Draws three distinct roles from §1 Roles at random and pairs them with the three regions.
// The model never picks the personas; this script does.
import { readFileSync, writeFileSync } from 'node:fs';
import { randomInt } from 'node:crypto';
import { REGIONS, splitSections, subsection, bullets, isBlank, isMain } from './lib/concept.mjs';

export function readRoles(text) {
  const facts = splitSections(text).get(1)?.lines ?? [];
  const seen = new Set();
  return bullets(subsection(facts, 'Roles')).filter((role) => {
    const key = role.toLowerCase();
    if (isBlank(role) || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function seeded(seed) {
  let a = seed >>> 0;
  return (n) => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n);
  };
}

export function draw(roles, rand) {
  if (roles.length < 6) throw new Error(`need at least 6 distinct roles in §1 Roles, found ${roles.length}`);
  const pool = [...roles];
  return REGIONS.map((regionName, i) => ({ region: i + 1, regionName, persona: pool.splice(rand(pool.length), 1)[0] }));
}

export function recordDraw(text, result, label) {
  if (!/^## 2\..*$/m.test(text)) throw new Error('concept.md has no §2 to record the draw in');
  const line = `Persona draw (${label}): ${result.map((r) => `${r.region} ${r.regionName} → ${r.persona}`).join('; ')}`;
  return text.replace(/^(## 2\..*)$/m, `$1\n\n${line}`);
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2);
  const file = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--seed');
  const seedIndex = args.indexOf('--seed');
  const seed = seedIndex >= 0 ? Number(args[seedIndex + 1]) : null;
  if (!file) {
    console.error('Usage: node draw-personas.mjs <concept.md> [--seed N] [--write]');
    process.exit(1);
  }
  try {
    const text = readFileSync(file, 'utf8');
    const result = draw(readRoles(text), seed === null ? (n) => randomInt(n) : seeded(seed));
    if (args.includes('--write')) {
      const label = `${new Date().toISOString().slice(0, 10)}, seed ${seed ?? 'random'}`;
      writeFileSync(file, recordDraw(text, result, label));
    }
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  }
}
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `node --test scripts/test/`
Expected: PASS, all tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/draw-personas.mjs scripts/test/draw-personas.test.mjs
git commit -m "feat(scripts): draw-personas picks the three generator personas at random

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: `shoot.mjs` (headless Chrome screenshots)

**Files:**
- Create: `scripts/shoot.mjs`
- Test: `scripts/test/shoot.test.mjs`

**Interfaces:**
- Produces:
  - `plan(htmlPath: string, outDir: string, opts: { dark?: boolean, height?: number }): { url: string, out: string, width: number, height: number }[]` (widths 1440 and 390; default heights 900 and 844; `height` overrides both; with `dark`, each width also gets a `?theme=dark` shot named `-dark`)
  - `chromeArgs(shot, userDataDir: string): string[]`
  - `chromeEnv(base: object, home: string): object` (adds `FONTCONFIG_FILE` when `<home>/.config/fontconfig-chromium/fonts.conf` exists)
  - CLI: `node scripts/shoot.mjs <file.html> <out-dir> [--dark] [--height N]` writes `<name>-1440.png`, `<name>-390.png` (plus `-1440-dark.png`, `-390-dark.png`), prints each path; exit 1 with `✗ Chrome not found (set CHROME_BIN)` when no browser.

- [ ] **Step 1: Write the failing tests**

`scripts/test/shoot.test.mjs`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { plan, chromeArgs, chromeEnv } from '../shoot.mjs';

const here = dirname(fileURLToPath(import.meta.url));

test('plan makes 1440 and 390 shots with encoded file URLs for paths with spaces', () => {
  const shots = plan('/tmp/My Project/concept-A.html', '/tmp/out', {});
  assert.deepEqual(shots.map((s) => [s.width, s.height]), [[1440, 900], [390, 844]]);
  assert.equal(shots[0].url, 'file:///tmp/My%20Project/concept-A.html');
  assert.equal(shots[0].out, '/tmp/out/concept-A-1440.png');
});

test('plan adds dark shots and honours a height override', () => {
  const shots = plan('/tmp/a/specimen.html', '/tmp/o', { dark: true, height: 3200 });
  assert.equal(shots.length, 4);
  assert.ok(shots.every((s) => s.height === 3200));
  const dark = shots.find((s) => s.out.endsWith('specimen-390-dark.png'));
  assert.equal(dark.url, 'file:///tmp/a/specimen.html?theme=dark');
});

test('chromeArgs runs headless with a throwaway profile', () => {
  const [shot] = plan('/tmp/a/x.html', '/tmp/o', {});
  const args = chromeArgs(shot, '/tmp/profile');
  assert.ok(args.includes('--headless=new'));
  assert.ok(args.includes('--user-data-dir=/tmp/profile'));
  assert.ok(args.includes('--window-size=1440,900'));
  assert.ok(args.includes('--screenshot=/tmp/o/x-1440.png'));
  assert.equal(args.at(-1), shot.url);
});

test('chromeEnv sets FONTCONFIG_FILE only when the workaround file exists', () => {
  const home = mkdtempSync(join(tmpdir(), 'home-'));
  assert.equal(chromeEnv({}, home).FONTCONFIG_FILE, undefined);
  mkdirSync(join(home, '.config', 'fontconfig-chromium'), { recursive: true });
  writeFileSync(join(home, '.config', 'fontconfig-chromium', 'fonts.conf'), '<fontconfig/>');
  assert.equal(chromeEnv({}, home).FONTCONFIG_FILE, join(home, '.config', 'fontconfig-chromium', 'fonts.conf'));
});

test('CLI exits 1 with a clear message when Chrome is missing', () => {
  const r = spawnSync(process.execPath, [join(here, '..', 'shoot.mjs'), '/tmp/x.html', '/tmp/o'], {
    encoding: 'utf8', env: { ...process.env, CHROME_BIN: '/nonexistent/chrome', PATH: '/nonexistent' },
  });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Chrome not found/);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test scripts/test/shoot.test.mjs`
Expected: FAIL, `Cannot find module '.../scripts/shoot.mjs'`.

- [ ] **Step 3: Implement**

`scripts/shoot.mjs`:

```js
#!/usr/bin/env node
// Usage: node shoot.mjs <file.html> <out-dir> [--dark] [--height N]
// Screenshots a local page at 1440 and 390 px with headless Chrome. No dependencies.
// Sets FONTCONFIG_FILE to the Chromium workaround config when present: Chrome's bundled
// fontconfig otherwise rewrites the user's font cache and crashes Qt apps (2026-09-30 outage).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, accessSync, constants } from 'node:fs';
import { basename, extname, join, resolve, delimiter } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { isMain } from './lib/concept.mjs';

export function plan(htmlPath, outDir, { dark = false, height } = {}) {
  const name = basename(htmlPath, extname(htmlPath));
  const url = pathToFileURL(resolve(htmlPath)).href;
  const shots = [];
  for (const [width, defaultHeight] of [[1440, 900], [390, 844]]) {
    const h = height ?? defaultHeight;
    shots.push({ url, out: join(outDir, `${name}-${width}.png`), width, height: h });
    if (dark) shots.push({ url: `${url}?theme=dark`, out: join(outDir, `${name}-${width}-dark.png`), width, height: h });
  }
  return shots;
}

export function chromeArgs(shot, userDataDir) {
  return [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    `--user-data-dir=${userDataDir}`, `--window-size=${shot.width},${shot.height}`,
    '--virtual-time-budget=4000', `--screenshot=${shot.out}`, shot.url,
  ];
}

export function chromeEnv(base, home) {
  const fc = join(home, '.config', 'fontconfig-chromium', 'fonts.conf');
  return existsSync(fc) ? { ...base, FONTCONFIG_FILE: fc } : { ...base };
}

function findChrome(env) {
  const executable = (p) => { try { accessSync(p, constants.X_OK); return true; } catch { return false; } };
  if (env.CHROME_BIN) return executable(env.CHROME_BIN) ? env.CHROME_BIN : null;
  for (const dir of (env.PATH ?? '').split(delimiter)) {
    for (const bin of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
      if (executable(join(dir, bin))) return join(dir, bin);
    }
  }
  return null;
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2);
  const hIndex = args.indexOf('--height');
  const height = hIndex >= 0 ? Number(args[hIndex + 1]) : undefined;
  const [file, outDir] = args.filter((a, i) => !a.startsWith('--') && (hIndex < 0 || i !== hIndex + 1));
  if (!file || !outDir) {
    console.error('Usage: node shoot.mjs <file.html> <out-dir> [--dark] [--height N]');
    process.exit(1);
  }
  const chrome = findChrome(process.env);
  if (!chrome) {
    console.error('✗ Chrome not found (set CHROME_BIN)');
    process.exit(1);
  }
  mkdirSync(outDir, { recursive: true });
  const env = chromeEnv(process.env, homedir());
  for (const shot of plan(file, outDir, { dark: args.includes('--dark'), height })) {
    const profile = mkdtempSync(join(tmpdir(), 'unique-design-chrome-'));
    try {
      execFileSync(chrome, chromeArgs(shot, profile), { env, stdio: 'ignore', timeout: 60000 });
      console.log(shot.out);
    } finally {
      rmSync(profile, { recursive: true, force: true });
    }
  }
}
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `node --test scripts/test/`
Expected: PASS, all tests.

- [ ] **Step 5: Smoke-test on the real machine**

```bash
mkdir -p eval-runs/smoke && printf '<!doctype html><html><body style="background:#c33"><h1>smoke</h1></body></html>' > "eval-runs/smoke/a page.html"
node scripts/shoot.mjs "eval-runs/smoke/a page.html" eval-runs/smoke --dark
ls -la eval-runs/smoke/*.png; ls -la ~/.cache/fontconfig/ | grep -c 'cache-9 ->' || true
```

Expected: four PNGs printed and present (view one with the Read tool: red page, "smoke"). The last command prints `0`, meaning no `cache-9` symlinks were created (the fontconfig guard condition from CLAUDE.md).

- [ ] **Step 6: Commit**

```bash
git add scripts/shoot.mjs scripts/test/shoot.test.mjs
git commit -m "feat(scripts): shoot screenshots pages at 1440 and 390 with headless Chrome

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Templates

**Files:**
- Create: `templates/concept.md`
- Create: `templates/concept-card.html`
- Create: `templates/specimen.html`
- Create: `templates/board.html`
- Create: `templates/research-brief.md`
- Test: `scripts/test/templates.test.mjs`

**Interfaces:**
- Consumes: `checkConcept` (Task 3), `ROWS` (Task 2).
- Produces: the template files, with the placeholders the references in Task 7 name: `{{LETTER}}`, `{{NAME}}`, `{{HEADLINE}}`, `{{LINK_TEXT}}`, `{{BUTTON_TEXT}}`; card slots `data-slot="hero|link|button|figure|caption"`; specimen sections `data-row="<id>"`; theme via `?theme=dark` or `data-theme`; motion via `?motion=reduce` or `data-motion="reduce"`.

- [ ] **Step 1: Write the failing tests**

`scripts/test/templates.test.mjs`:

```js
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

test('the board shows three concepts', () => {
  const html = read('board.html');
  for (const l of ['A', 'B', 'C']) assert.ok(html.includes(`concept-${l}.html`), l);
});

test('the research brief names the three regions', () => {
  const md = read('research-brief.md');
  for (const r of REGIONS) assert.ok(md.includes(r), r);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test scripts/test/templates.test.mjs`
Expected: FAIL, `ENOENT ... templates/concept.md`.

- [ ] **Step 3: Write `templates/concept.md`**

```markdown
# Concept: <project>

<!-- unique-design. Binding for the build once stop 2 is approved.
     Tables: fixed headers, one row per line, a literal pipe written as \|. -->

## 1. Facts

### Client
<what the client is, who it serves, the page's one job>

### Own marks
<logo, colours, photos, the client's own words and published claims>

### Hard limits
<legal, regulatory, safeguarding, claims that can't be made>

### Competitors
- <closest competitor or peer>
- <closest competitor or peer>
- <closest competitor or peer>

### Roles
- <ordinary role inside this world>
- <ordinary role inside this world>
- <ordinary role inside this world>
- <ordinary role inside this world>
- <ordinary role inside this world>
- <ordinary role inside this world>

### Regions
1. The client's own: <what this covers for this client>
2. The work itself: <what this covers for this client>
3. The culture around it: <what this covers for this client>

## 2. Concepts considered

## 3. Chosen concept

## 4. Marks

| Mark | Form | Meaning | Source |
|---|---|---|---|
| <mark> | <form> | <meaning> | <source> |

## 5. Components

| Row | Marks | Form | Shows | States | Loudness | Lives in |
|---|---|---|---|---|---|---|
| text-link | <marks> | <form> | <what it shows> | <rest / hover / focus / reduced motion> | <quiet or loud> | <file> |
| standalone-link | <marks> | <form> | <what it shows> | <rest / hover / focus / reduced motion> | <quiet or loud> | <file> |
| button-primary | <marks> | <form> | <what it shows> | <rest / hover / focus / reduced motion> | <quiet or loud> | <file> |
| button-secondary | <marks> | <form> | <what it shows> | <rest / hover / focus / reduced motion> | <quiet or loud> | <file> |
| nav | <marks> | <form> | <what it shows> | <rest / current / focus> | <quiet or loud> | <file> |
| heading | <marks> | <form> | <what it shows> | <static or entry> | <quiet or loud> | <file> |
| list | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| steps | <marks> | <form> | <what it shows> | <static / entry / reduced motion> | <quiet or loud> | <file> |
| numbers | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| form-field | <marks> | <form> | <what it shows> | <rest / focus / error> | <quiet or loud> | <file> |
| icons | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| section-break | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| quote | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| image-frame | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| focus | <marks> | <form> | <what it shows> | <focus-visible> | <quiet or loud> | <file> |
| states | <marks> | <form> | <what it shows> | <loading / empty / error> | <quiet or loud> | <file> |
| motion | <marks> | <form> | <what it shows> | <once / reduced motion> | <quiet or loud> | <file> |
| footer | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |

## 6. Restraint

## 7. Decisions

| Date | Decision | Instead of | Why | Cost if wrong |
|---|---|---|---|---|
```

- [ ] **Step 4: Write `templates/concept-card.html`**

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Concept {{LETTER}}: {{NAME}}</title>
<!--
  Concept card. Keep the five data-slot regions, in this order, and keep their roles.
  Style everything inside them from the concept: palette, type, marks, motion.
  Forced states: write every :hover rule as `a:hover, a.is-hover` (and the same for buttons)
  so the side-by-side rest/hover pair renders in a screenshot.
  Fonts: Google Fonts <link> or system fonts. No other external requests. Text contrast ≥ 4.5:1.
-->
<style>
  :root {
    color-scheme: light dark;
    --paper: oklch(96% 0.005 90);
    --ink: oklch(22% 0.01 90);
    --accent: oklch(45% 0.12 40);
    --font-display: system-ui, sans-serif;
    --font-body: system-ui, sans-serif;
  }
  :root[data-theme="dark"] { --paper: oklch(18% 0.005 90); --ink: oklch(92% 0.005 90); --accent: oklch(75% 0.1 40); }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--paper); color: var(--ink); font: 1rem/1.6 var(--font-body); }
  [data-slot] { padding-inline: clamp(16px, 4vw, 64px); }
  [data-slot="hero"] { min-block-size: 100svh; display: grid; align-content: center; }
  [data-slot="hero"] h1 { font-family: var(--font-display); font-size: clamp(2.2rem, 6vw, 4.5rem); line-height: 1.05; margin: 0; max-inline-size: 16ch; }
  .pair { display: flex; flex-wrap: wrap; gap: 2.5rem; padding-block: 3rem; border-block-start: 1px solid color-mix(in oklch, var(--ink) 15%, transparent); }
  .pair figure { margin: 0; }
  figcaption { font-size: .8rem; opacity: .75; margin-block-start: .5rem; }
  [data-slot="caption"] { padding-block: 3rem; font-size: .9rem; }
  [data-slot="caption"] table { border-collapse: collapse; inline-size: 100%; }
  [data-slot="caption"] th, [data-slot="caption"] td { text-align: start; vertical-align: top; padding: .4rem .6rem; border-block-end: 1px solid color-mix(in oklch, var(--ink) 15%, transparent); }
</style>
<script>
  if (new URLSearchParams(location.search).get('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
</script>
</head>
<body>
<header data-slot="hero">
  <!-- The first screen. Carries the signature: the most characteristic thing in the client's world. -->
  <h1>{{HEADLINE}}</h1>
</header>

<section data-slot="link" class="pair" aria-label="Link">
  <figure><p>Read <a href="#" class="is-rest">{{LINK_TEXT}}</a> before you decide.</p><figcaption>Link at rest</figcaption></figure>
  <figure><p>Read <a href="#" class="is-hover">{{LINK_TEXT}}</a> before you decide.</p><figcaption>Link on hover</figcaption></figure>
</section>

<section data-slot="button" class="pair" aria-label="Primary button">
  <figure><button type="button" class="is-rest">{{BUTTON_TEXT}}</button><figcaption>Button at rest</figcaption></figure>
  <figure><button type="button" class="is-hover">{{BUTTON_TEXT}}</button><figcaption>Button on hover</figcaption></figure>
</section>

<section data-slot="figure" class="pair" aria-label="A number or a list in this concept">
  <!-- One real number (or a short list) from the client facts, drawn in this concept's marks. -->
</section>

<footer data-slot="caption">
  <h2>{{NAME}}</h2>
  <p><!-- One-sentence thesis. --></p>
  <table>
    <thead><tr><th>Motif</th><th>What it shows</th><th>Source</th></tr></thead>
    <tbody><!-- one row per motif --></tbody>
  </table>
  <p><!-- Palette and type, and where each comes from in the concept. --></p>
</footer>
</body>
</html>
```

- [ ] **Step 5: Write `templates/specimen.html`**

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Specimen: <project></title>
<!--
  Every component row from concept.md §5, working: real :hover and :focus-visible CSS,
  light and dark, and reduced motion. Keep each data-row attribute exactly as written.
  Forced states for screenshots: mirror :hover rules with .is-hover and :focus-visible with .is-focus.
  Motion: write reduced-motion rules for both @media (prefers-reduced-motion: reduce) and [data-motion="reduce"].
  The :root custom properties here seed the build's tokens.
-->
<style>
  :root {
    color-scheme: light dark;
    --paper: oklch(96% 0.005 90);
    --ink: oklch(22% 0.01 90);
    --accent: oklch(45% 0.12 40);
    --font-display: system-ui, sans-serif;
    --font-body: system-ui, sans-serif;
  }
  :root[data-theme="dark"] { --paper: oklch(18% 0.005 90); --ink: oklch(92% 0.005 90); --accent: oklch(75% 0.1 40); }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--paper); color: var(--ink); font: 1rem/1.6 var(--font-body); }
  .toolbar { position: sticky; inset-block-start: 0; display: flex; gap: .75rem; padding: .75rem clamp(16px, 4vw, 64px); background: var(--paper); border-block-end: 1px solid color-mix(in oklch, var(--ink) 15%, transparent); z-index: 1; }
  .toolbar button { font: inherit; min-block-size: 44px; padding-inline: 1rem; }
  [data-row] { padding: 2.5rem clamp(16px, 4vw, 64px); border-block-end: 1px solid color-mix(in oklch, var(--ink) 12%, transparent); }
  [data-row] > h2 { font: 600 .8rem/1.2 var(--font-body); letter-spacing: .06em; text-transform: uppercase; margin: 0 0 1.25rem; opacity: .7; }
</style>
<script>
  const params = new URLSearchParams(location.search);
  if (params.get('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
  if (params.get('motion') === 'reduce') document.documentElement.dataset.motion = 'reduce';
</script>
</head>
<body>
<div class="toolbar">
  <button type="button" data-toggle="theme" aria-pressed="false">Dark theme</button>
  <button type="button" data-toggle="motion" aria-pressed="false">Reduce motion</button>
</div>
<main>
  <section data-row="text-link"><h2>text-link</h2></section>
  <section data-row="standalone-link"><h2>standalone-link</h2></section>
  <section data-row="button-primary"><h2>button-primary</h2></section>
  <section data-row="button-secondary"><h2>button-secondary</h2></section>
  <section data-row="nav"><h2>nav</h2></section>
  <section data-row="heading"><h2>heading</h2></section>
  <section data-row="list"><h2>list</h2></section>
  <section data-row="steps"><h2>steps</h2></section>
  <section data-row="numbers"><h2>numbers</h2></section>
  <section data-row="form-field"><h2>form-field</h2></section>
  <section data-row="icons"><h2>icons</h2></section>
  <section data-row="section-break"><h2>section-break</h2></section>
  <section data-row="quote"><h2>quote</h2></section>
  <section data-row="image-frame"><h2>image-frame</h2></section>
  <section data-row="focus"><h2>focus</h2></section>
  <section data-row="states"><h2>states</h2></section>
  <section data-row="motion"><h2>motion</h2></section>
  <section data-row="footer"><h2>footer</h2></section>
</main>
<script>
  for (const btn of document.querySelectorAll('[data-toggle]')) {
    const key = btn.dataset.toggle;
    const on = key === 'theme' ? 'dark' : 'reduce';
    const sync = () => btn.setAttribute('aria-pressed', String(document.documentElement.dataset[key] === on));
    sync();
    btn.addEventListener('click', () => {
      const root = document.documentElement;
      if (root.dataset[key] === on) delete root.dataset[key]; else root.dataset[key] = on;
      sync();
    });
  }
</script>
</body>
</html>
```

- [ ] **Step 6: Write `templates/board.html`**

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Concepts: <project></title>
<style>
  :root { color-scheme: light dark; --paper: #f5f5f3; --ink: #1c1c1c; }
  @media (prefers-color-scheme: dark) { :root { --paper: #161616; --ink: #ececec; } }
  body { margin: 0; background: var(--paper); color: var(--ink); font: 1rem/1.55 system-ui, sans-serif; }
  main { display: grid; gap: 3rem; padding: 2rem clamp(16px, 4vw, 48px); }
  article { display: grid; gap: 1rem; }
  iframe { inline-size: 100%; block-size: 80vh; border: 1px solid color-mix(in oklch, var(--ink) 20%, transparent); background: #fff; }
  .verdicts { white-space: pre-wrap; font: .9rem/1.5 ui-monospace, monospace; }
</style>
</head>
<body>
<main>
  <h1>Pick a concept, combine two, or ask for a redraw</h1>
  <article>
    <h2>A: <!-- name --></h2>
    <iframe src="concept-A.html" title="Concept A card"></iframe>
    <p><a href="concept-A.html">Open A full screen</a></p>
    <div class="verdicts"><!-- critic verdicts for A --></div>
  </article>
  <article>
    <h2>B: <!-- name --></h2>
    <iframe src="concept-B.html" title="Concept B card"></iframe>
    <p><a href="concept-B.html">Open B full screen</a></p>
    <div class="verdicts"><!-- critic verdicts for B --></div>
  </article>
  <article>
    <h2>C: <!-- name --></h2>
    <iframe src="concept-C.html" title="Concept C card"></iframe>
    <p><a href="concept-C.html">Open C full screen</a></p>
    <div class="verdicts"><!-- critic verdicts for C --></div>
  </article>
</main>
</body>
</html>
```

- [ ] **Step 7: Write `templates/research-brief.md`**

```markdown
# Research brief: <project>

Paste this into a deep-research run (Claude /research, ChatGPT deep research). Ask for one section per region, every item with a source.

## Context
<two or three sentences: the client, who it serves, the page's one job>

## What I need
Not the market, and not competitors' websites. The world this client works in: the objects, marks, materials, documents, sequences, rituals and conventions that people inside it know and outsiders don't. For each item: what it is, what it means to insiders, where it comes from, and a source.

## Region 1: The client's own
<what this covers for this client: logo, name, words, people, photos>

## Region 2: The work itself
<what this covers: objects, materials, tools, documents of the trade>

## Region 3: The culture around it
<what this covers: traditions, conventions, rituals, vernacular; for a charity, the beneficiaries' culture>

## Avoid
- Design advice, colour palettes, "brand personality" adjectives.
- Reviews of competitors' websites.
- Anything without a source.
```

- [ ] **Step 8: Run the tests to verify they pass**

Run: `node --test scripts/test/`
Expected: PASS, all tests.

- [ ] **Step 9: Render-check the two HTML templates**

Run: `node scripts/shoot.mjs templates/specimen.html eval-runs/templates --dark --height 2400 && node scripts/shoot.mjs templates/concept-card.html eval-runs/templates`
Then view `eval-runs/templates/specimen-1440-dark.png` and `concept-card-390.png` with Read. Expected: dark specimen has a dark background with light text; the card at 390px has no horizontal overflow.

- [ ] **Step 10: Commit**

```bash
git add templates scripts/test/templates.test.mjs
git commit -m "feat(templates): concept.md, concept card, specimen, board and research brief

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: References (generator brief, critic brief, method)

**Files:**
- Create: `references/facts-and-regions.md`
- Create: `references/generator-brief.md`
- Create: `references/critic-brief.md`
- Create: `references/vocabulary.md`
- Create: `references/method-traces.md`
- Test: `scripts/test/references.test.mjs`

**Interfaces:**
- Consumes: template placeholder names from Task 6; script CLIs from Tasks 3–5.
- Produces: generator placeholders `{{CLIENT_FACTS}}`, `{{REGION_NUMBER}}`, `{{REGION_NAME}}`, `{{REGION_NOTE}}`, `{{PERSONA}}`, `{{LETTER}}`, `{{OUT_DIR}}`, `{{CARD_TEMPLATE}}`, `{{RESEARCH_EXTRA}}`; critic placeholders `{{CONCEPT_MD}}`, `{{CONCEPTS_DIR}}`, `{{LOG}}`, `{{TRACES}}`, `{{LETTERS}}`; verdict line format `- <test>: PASS|FAIL|WARN — <one line>`.

- [ ] **Step 1: Write the failing test**

`scripts/test/references.test.mjs`:

```js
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
  assert.ok(!/method-traces|past-concepts/.test(g.split('## Prompt')[1] ?? ''), 'the prompt body must not reference traces or the log');
});

test('critic brief has the five tests, the verdict format and the no-ranking rule', () => {
  const c = read('critic-brief.md');
  for (const t of ['meaning', 'swap', 'reach', 'fit', 'past-work']) assert.match(c, new RegExp(`- ${t}: PASS`));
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
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test scripts/test/references.test.mjs`
Expected: FAIL, `ENOENT ... references/generator-brief.md`.

- [ ] **Step 3: Write `references/facts-and-regions.md`**

```markdown
# Facts step and regions

The facts step fixes what is true before anyone has an idea. It is short (about one page in `concept.md` §1) and it is the only shared input the three generators get.

## Read first
The brief, every client material (logo, photos, existing site, documents), and anything the owner said about limits. On an existing project, also read its current tokens and pages so the facts include what already exists.

## §1 subsections

**Client.** What the client is, who it serves, and the page's one job in one sentence ("a donation", "a quote request"). If the brief does not pin the job, pin it yourself and say so.

**Own marks.** The logo (describe its shapes), colours already in use, photos and what they show, the client's own words (slogan, published claims, programme names). Only what exists.

**Hard limits.** What the site may not claim or show: licences not held, accreditations in progress, unverified numbers, safeguarding limits on children's photos, sacred material that should not be used for fundraising, legal names. Write each one plainly. Limits often turn into the concept: Global Hand's missing freight licences became hatched partner sections; a charity's honest count became a stitch-per-donor heart.

**Competitors.** The three closest, by name: competitors for a company, peer charities or campaigns for a nonprofit. Find them with a web search if the brief does not name them. The swap test uses these names.

**Roles.** Six or more ordinary people who work inside the subject's world, across all three regions, e.g. for freight: dock clerk, customs broker, seal inspector, trucker, forwarder's bookkeeper, warehouse tally clerk. Ordinary jobs, never famous people or "a creative director". The draw script picks the generator personas from this list.

**Regions.** One line each, saying what the region covers for this client:
1. **The client's own:** logo, name, words, people, photos.
2. **The work itself:** objects, materials, tools, documents of the trade.
3. **The culture around it:** traditions, conventions, rituals, vernacular; for a charity, the beneficiaries' culture.

## Research brief
Fill `templates/research-brief.md` into `research-brief.md` at the project root. Tell the owner it exists and what it is for (a deep-research run when the subject is unfamiliar). Do not wait for those reports. If the owner hands some over, give each generator only the parts about its own region, through `{{RESEARCH_EXTRA}}`.
```

- [ ] **Step 4: Write `references/generator-brief.md`**

````markdown
# Generator brief

Dispatch three generator subagents in ONE message so they run in parallel. Fill the placeholders below for each; send the text under "## Prompt" verbatim with them replaced.

| Placeholder | Fill with |
|---|---|
| `{{CLIENT_FACTS}}` | `concept.md` §1 Client, Own marks, Hard limits and Competitors. Not the Roles list and not the other regions' notes |
| `{{REGION_NUMBER}}`, `{{REGION_NAME}}`, `{{REGION_NOTE}}` | this generator's region from the draw and its §1 note |
| `{{PERSONA}}` | the role the draw gave this region |
| `{{LETTER}}` | A, B or C (region 1, 2, 3) |
| `{{OUT_DIR}}` | absolute path of the project's `concepts/` directory |
| `{{CARD_TEMPLATE}}` | absolute path of `templates/concept-card.html` in the skill |
| `{{RESEARCH_EXTRA}}` | region-relevant extracts from owner-supplied research, or "None." |

Never add anything else: no other generator's output, no example sites, no past concepts, no `references/method-traces.md`, no `log/past-concepts.md`, no opinions about what would look good. Each of those makes the three concepts converge.

## Prompt

You are helping find a design concept for a website. You look at the client's world as **{{PERSONA}}**: someone who works inside it every day. You notice what that person notices. You are not a designer and you do not reach for design trends.

### The client

{{CLIENT_FACTS}}

### Your region

Region {{REGION_NUMBER}}, **{{REGION_NAME}}**: {{REGION_NOTE}}

Stay inside this region. Other people are covering the other regions.

### Research you may use

{{RESEARCH_EXTRA}}

### What to do

1. **Research your region.** Use web search. Work step by step. Collect the artifacts, marks, materials, sequences, documents and conventions that {{PERSONA}} would know, each with what it means to insiders and a source URL. Aim for at least twelve items. Facts only: if you can't source it, leave it out.

2. **List five candidate concepts.** A concept is one idea from your research that a whole website could be built from: the page reads as that thing. For each candidate, estimate the probability (0–1) that a typical web designer, given this brief, would propose it. Be honest: the obvious ideas get high numbers.

3. **Pick the least likely candidate that passes the meaning test.** Meaning test: every motif in the concept shows something true about this client or its world (a fact, a sequence, a role, a piece of data) and has a source. A motif that is only decoration fails. If no candidate passes, pick the closest and say which motif fails.

4. **Write `{{OUT_DIR}}/concept-{{LETTER}}.md`** with exactly these sections:

   ```markdown
   # Concept {{LETTER}}: <name>
   Region: {{REGION_NAME}} · Persona: {{PERSONA}} · Probability: <p>

   ## Thesis
   <one sentence: the page reads as …>

   ## Candidates
   | Candidate | Probability | Passes meaning? |
   |---|---|---|

   ## Motifs
   | Motif | What it shows | Source |
   |---|---|---|

   ## First forms
   - Link: <at rest, on hover; it must still read as a link: keep a visible line at rest>
   - Primary button: <at rest, on hover; it must still read as a button: filled or framed>
   - Steps: <how a sequence is drawn>
   - Numbers: <how a real figure from the client facts is shown>

   ## Palette and type
   <colours and typefaces, and where each comes from in the concept>

   ## Research notes
   - <item> — <what it means to insiders> — <source URL>
   ```

5. **Build `{{OUT_DIR}}/concept-{{LETTER}}.html`** from the template at `{{CARD_TEMPLATE}}`. Keep the five `data-slot` regions in order. The hero is the first screen and carries the concept's signature. Show the link at rest and on hover, the primary button at rest and on hover, and one real number or short list from the client facts, all drawn in your concept's motifs. Fill the caption. Text contrast at least 4.5:1. No external requests except Google Fonts.

6. **Do not open or read** any other file in `{{OUT_DIR}}`.

7. **Reply** with the concept name, the thesis, the probability, and the two file paths. Nothing else.
````

- [ ] **Step 5: Write `references/critic-brief.md`**

````markdown
# Critic brief

Dispatch one critic subagent in a fresh context after all three cards exist and have been screenshotted (`node <skill>/scripts/shoot.mjs concepts/concept-X.html concepts/shots`). Fill the placeholders and send the text under "## Prompt".

| Placeholder | Fill with |
|---|---|
| `{{CONCEPT_MD}}` | absolute path of the project's `concept.md` |
| `{{CONCEPTS_DIR}}` | absolute path of `concepts/` |
| `{{LOG}}` | absolute path of the skill's `log/past-concepts.md` |
| `{{TRACES}}` | absolute path of the skill's `references/method-traces.md` |
| `{{LETTERS}}` | the letters to judge, e.g. "A, B, C" (on a retry, just the retried letter) |

The critic's verdicts are written to `concepts/verdicts.md`. Its output is pass/fail only. If it starts suggesting improvements, ranking or merging, discard that part: critique rounds pull ideas back to the average.

## Prompt

You are checking design concepts against five tests. You do not judge beauty, you never rank the concepts against each other, you never merge them and you never suggest improvements. For each test you answer PASS or FAIL with one line of reason. The owner chooses; you only check.

Read:
- `{{CONCEPT_MD}}` §1 (client facts, hard limits, the three named competitors).
- For each of concepts {{LETTERS}}: `{{CONCEPTS_DIR}}/concept-<letter>.md`, and look at the screenshots `{{CONCEPTS_DIR}}/shots/concept-<letter>-1440.png` and `-390.png` with the Read tool.
- `{{LOG}}` (past concepts and the motif-family list).
- `{{TRACES}}` (how earlier concepts encoded meaning; use it to calibrate the meaning test, not as a style reference).

The tests:

1. **meaning:** FAIL if any motif cannot name the true fact, sequence, role or data it shows, or has no source, or the source does not support it.
2. **swap:** put each of the three named competitors in place of the client. FAIL if the concept would still hold unchanged for any of them. A concept that only fits the whole industry is a category description.
3. **reach:** FAIL if the concept cannot produce a link, a primary button, steps and a number from its own motifs. The card shows the first two; the "First forms" section sketches the rest. Also FAIL if the link no longer reads as a link at rest (no visible line) or the button no longer reads as a button (neither filled nor framed).
4. **fit:** FAIL if the concept suits the wrong register for this audience, gets in the way of the page's one job, misuses sacred or cultural material, or uses imagery of children in a way the hard limits rule out.
5. **past-work:** name the concept's main motif family and up to two secondary families from the list in the log (add a new family only with a stated reason). FAIL if the main family appears among the last six logged projects or in any logged project for the same organisation. WARN if only a secondary family overlaps.

Write `{{CONCEPTS_DIR}}/verdicts.md` in exactly this format, one block per concept:

```markdown
## Concept <letter>: <name>
- meaning: PASS|FAIL — <one line>
- swap: PASS|FAIL — <one line>
- reach: PASS|FAIL — <one line>
- fit: PASS|FAIL — <one line>
- past-work: PASS|FAIL|WARN — main: <family>; secondary: <families or none>; <one line>
```

Then reply with the same blocks and nothing else.
````

- [ ] **Step 6: Write `references/vocabulary.md`**

```markdown
# Vocabulary sheet, specimen, stop 2 and hand-off

Runs after the owner picks a concept at stop 1. Everything here is written into `concept.md` §3–§7 and `specimen.html`.

## §3 Chosen concept
Name, the one-sentence thesis, main motif family and secondary families (from the critic's verdict), and what the owner asked to combine, if anything.

## §4 Marks first
A closed set of **four to seven marks**. Each mark has one form, one meaning, and a source from the concept's research. Write them before any component. A component may only combine these marks; if a component seems to need a new one, add it to §4 first and check the count. This is what keeps the concept in every component without turning the page into a costume: a tightly restricted vocabulary, the same few marks recombined, each meaning one thing everywhere.

Calibrate against `references/method-traces.md` (Vastlink's drafting marks are the clearest example of a closed set), but never copy a mark from it.

## §5 Component rows
All eighteen rows, in the template's order. For each: the marks it uses (comma-separated, names exactly as in §4), its form, what it shows, its states (rest, hover, focus, reduced motion as they apply), loud or quiet, and the file it will live in. Or `plain because <reason>` with `—` in Marks, Shows and States.

What each row covers:
- `text-link`: links inside running text. `standalone-link`: "read more"-style links on their own line.
- `button-primary`: the page's one job. `button-secondary`: every other action.
- `nav`: the menu and the current-page marker. `heading`: how section headings are set and introduced.
- `list`: bullets and short lists. `steps`: any sequence (how it works, what happens next).
- `numbers`: figures, totals, prices, counts. `form-field`: inputs, labels, errors.
- `icons`, `section-break`, `quote`, `image-frame`, `focus` (the focus ring), `states` (loading, empty, error), `motion` (the one motion signature), `footer`.

**Never plain:** `text-link`, `button-primary`, `steps`, `numbers`. These are the components owners keep rejecting as generic. For each of the four:
1. Write three candidate forms built from §4 marks, each with a probability that a typical designer would draw it that way.
2. Record all three in §7 (Decisions), with probabilities.
3. Keep the least likely one that passes all four: meaning (it shows something true), fit, WCAG 2.2 AA, and recognisability.

**Recognisability.** The concept changes how a state change looks, never whether the element reads as interactive. A link keeps a visible line at rest. A button keeps a filled or framed shape. Focus is always visible.

**Loudness budget.** At most one loud element per screen, the hero signature included. At most three loud rows in total. Everything else is quiet: present in form, calm in colour and motion. Bobby's message section dressed as an embroidery sampler was reverted as "too busy"; quiet rows prevent that.

## §6 Restraint
Limits colour and motion, never the concept's reach. Write: the accent colours and the one role each has ("plum = act"), the one colour that moves, the motion rules (transform, opacity, clip-path, stroke only; once on entry; nothing loops; reduced motion shows the finished state).

## §7 Decisions
One row per decision: date, decision, what it was instead of, why, cost if wrong. Include the four never-plain candidate sets, the concepts not picked, and any past-work override.

## specimen.html
Copy `templates/specimen.html` to the project root and build every row as working HTML and CSS: real `:hover` and `:focus-visible` (mirrored by `.is-hover` and `.is-focus` for screenshots), light and dark (`[data-theme="dark"]`), reduced motion (`@media (prefers-reduced-motion: reduce)` and `[data-motion="reduce"]`). Keep every `data-row` attribute. Use real copy from the client facts, not lorem ipsum. Its `:root` custom properties become the build's tokens.

Screenshot it: `node <skill>/scripts/shoot.mjs specimen.html concepts/shots --dark --height 3200`, and look at all four images before stop 2.

## Check
`node <skill>/scripts/check-concept.mjs .` must exit 0 before stop 2. Fix every problem it lists; never edit around the check.

## Stop 2
Show the owner the four specimen screenshots and the §4 and §5 tables, and give the path to `specimen.html` so they can try the hover states. Wait for approval. Changes go back into §4–§7 and the specimen, then the check runs again.

## Hand-off
On approval:
1. Make sure `concept.md`, `concepts/` and `specimen.html` are tracked in git (not gitignored).
2. Add this line to the project's `CLAUDE.md` (create the file if needed):
   `Design concept: concept.md is binding. Every component follows its row in §5; any change updates the row first.`
3. Append the project to the skill's `log/past-concepts.md`.
4. Hand over to the builder: `frontend-design-excellence` for quality, and the Astro or WordPress skill for the build. Tell it to seed tokens from `specimen.html` and read `concept.md` before every UI task.
```

- [ ] **Step 7: Write `references/method-traces.md`**

```markdown
# Method traces: four sites, research → mark → meaning

**Never give this file to a generator.** Generators copy features from examples they see. This file is for the critic (to calibrate the meaning test) and for the vocabulary step (to calibrate how marks reach components). Never copy a mark from it.

## itqaan-sgi (2026-09-26): sanad chain
- **Client and job:** SGI's donation page for Itqaan, a Qur'an and Arabic-literacy foundation. Arabic-first, donors only.
- **Region:** the culture around it (the sanad, the chain of transmission) and the client's own (the logo's squares and book on a stand).
- **Research that mattered:** the old site had three wrong programme descriptions; unverifiable totals were dropped.
- **Marks → meaning:** a vertical chain of nodes = the four programmes in the order a student climbs them; the final node = the ijaza with a connected sanad; the logo's scattered squares = Itqaan's own mark, reused as quote glyph and list separator; the mushaf that opens on hover = the donate action.
- **Reach:** the donate icon is a mushaf whose spine sits on the right in Arabic; numbers are rounded down and written out, never counted up.
- **Rejected:** shrinking bars (they read as dropout); a Mushaf-page direction (Qur'anic ornament for fundraising felt inappropriate); a photo-led circle (depended on photos of children).
- **Lesson:** the three directions were three concepts, so the concept was settled before code. A fit test caught the sacred-material risk.

## sgi-charity / Bobby's Perspective (2026-09-27): tatreez cross-stitch
- **Client and job:** a Gaza orphan-sponsorship appeal; mostly phone visitors from an influencer's video.
- **Region:** the culture around it (Palestinian tatreez; kafala).
- **Marks → meaning:** cross-stitch cells = the real amount raised ($500 each); a 190-stitch heart = the donors, one stitch per person; a running stitch through three knots = the three monthly gifts; red on indigo = Majdal cloth; upright cypress only (inverted cypresses depict destruction).
- **Reach:** links are a running stitch that a solid thread is pulled through on hover; the donate icon is a heart of 16 holes that stitches itself; nothing loops, numbers never count up.
- **Rejected:** an embroidery-hoop "sampler" section ("too busy"); a repeated identical cypress border (read as a festive sweater); circled step numbers.
- **Lesson:** the stitch is "always real data or a documented motif, never decoration". Too much costume was cut back to quiet rows.

## Vastlink (2026-09-30): blueprint to built
- **Client and job:** a new IT services LLC; careful B2B buyers; "calm and precise beats memorable".
- **Region:** the work itself (engineering drawings; fibre-optic cable).
- **Marks → meaning:** dashed = undecided, solid = decided; square station nodes; dimension lines; section cuts; crop marks; numbered balloons as the only circle; teal from OM3/OM4 fibre jackets; "the teal pulse is the only colour that moves".
- **Reach:** links go from pencil (dashed) to ink (solid); buttons "span the gap" with bridge glyphs; services as surveyed stations; the contact form builds a span as fields become valid.
- **Rejected:** cream and terracotta (all three AI research reports agreed, so the agreement wasn't evidence); orange (both name-conflict competitors used it).
- **Lesson:** the closed set of marks ("new pages combine these marks; they don't invent new ones") is the strongest rule in all four sites. But the first build left links, buttons and services generic; they were redone after launch.

## Global Hand (2026-10-01): chain of custody
- **Client and job:** a freight-coordination LLC that holds no freight licences; careful B2B buyers and the banks that vet them.
- **Region:** the work itself (the container door end, the bolt seal) and a hard limit (licensed partners do the regulated work).
- **Marks → meaning:** the plum bolt seal = custody closed; solid plum = Global Hand's part, a half-plum diamond = a hand-off, hatching = a licensed partner's part; a double rule = a closed total ("accounted for").
- **Reach:** links get a bookkeeper's double rule on hover; buttons are the door-end glyph whose leaves open; services are custody strips; the licences sit on a data plate reading "NOT HELD".
- **Rejected:** a scroll story mapping service names onto door hardware ("only fancy"); seal red (too close to a competitor's red); light paper (same as Vastlink, the build before).
- **Lesson:** the legal limit became the trust signal. But right after Vastlink, the redesign drifted into drafting conventions (hatching, parts-sheet callouts): cross-project fixation, which the past-work test now catches.
```

- [ ] **Step 8: Run the tests to verify they pass**

Run: `node --test scripts/test/`
Expected: PASS, all tests.

- [ ] **Step 9: Commit**

```bash
git add references scripts/test/references.test.mjs
git commit -m "feat(references): facts, generator and critic briefs, vocabulary rules, method traces

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: `SKILL.md`, past-concepts log, README, install

**Files:**
- Create: `SKILL.md`
- Create: `log/past-concepts.md`
- Create: `README.md`
- Test: `scripts/test/skill.test.mjs`

**Interfaces:**
- Consumes: every reference, template and script path above; `evals/BASELINE.md` rationalisations (Task 1) for the red-flags table.
- Produces: the installed skill `unique-design` in both config dirs.

- [ ] **Step 1: Write the failing test**

`scripts/test/skill.test.mjs`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const skill = readFileSync(join(root, 'SKILL.md'), 'utf8');

test('frontmatter: name, and a "Use when" description that states triggers only', () => {
  const fm = /^---\n([\s\S]*?)\n---/.exec(skill)[1];
  assert.match(fm, /^name: unique-design$/m);
  const desc = /^description: (.*)$/m.exec(fm)[1];
  assert.ok(desc.startsWith('Use when '), desc);
  assert.ok(desc.length <= 500, String(desc.length));
  // A workflow summary in the description becomes a shortcut agents follow instead of the body.
  assert.doesNotMatch(desc, /generator|critic|persona|marks|sheet|hands off/i);
});

test('every file SKILL.md links to exists', () => {
  for (const [, path] of skill.matchAll(/\]\(((?:references|templates|scripts|log)\/[^)]+)\)/g)) {
    assert.ok(existsSync(join(root, path)), path);
  }
});

test('SKILL.md names both stops and stays short', () => {
  assert.match(skill, /STOP 1/);
  assert.match(skill, /STOP 2/);
  assert.ok(skill.split('\n').length <= 200, String(skill.split('\n').length));
});

test('the log has the family list and the four seeded projects', () => {
  const log = readFileSync(join(root, 'log', 'past-concepts.md'), 'utf8');
  for (const name of ['itqaan-sgi', 'sgi-charity', 'Vastlink', 'Global Hand']) assert.ok(log.includes(name), name);
  assert.match(log, /technical drawing/);
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test scripts/test/skill.test.mjs`
Expected: FAIL, `ENOENT ... SKILL.md`.

- [ ] **Step 3: Write `log/past-concepts.md`**

```markdown
# Past concepts

Read by the critic for the past-work test, and by nothing else. Append one row per project at hand-off.

**Organisation** = whose brand the site carries.

## Motif families
technical drawing · textile and craft · documents and ledgers · maps and routes · chains and sequences · industrial objects · containers and vessels · light and optics · type only · nature and growth · architecture and structure · instruments and measurement

A new family may be added with a one-line reason below the list.

## Projects

| Date | Project | Organisation | Concept | Main family | Secondary families | Ground | Display | Accent hue |
|---|---|---|---|---|---|---|---|---|
| 2026-09-26 | itqaan-sgi | SGI (for Itqaan) | Sanad chain (The Path) | chains and sequences | architecture and structure | light cool | humanist sans (Readex Pro) | lime / teal |
| 2026-09-27 | sgi-charity (Bobby's Perspective) | SGI | Tatreez cross-stitch | textile and craft | none | light linen, indigo bands | serif (Newsreader) | madder red / gold |
| 2026-09-30 | Vastlink | VastLink Solutions LLC | Blueprint to built | technical drawing | architecture and structure | light grey-green | grotesk (Schibsted Grotesk) | teal ~180° |
| 2026-10-01 | Global Hand | Global Hand LLC | Chain of custody (sealed container door) | industrial objects | documents and ledgers, technical drawing | mid galvanised grey | slab (Bitter) | plum ~334° |
```

- [ ] **Step 4: Write `SKILL.md`**

Fill the red-flags table's last rows with the verbatim rationalisations recorded in `evals/BASELINE.md` (Task 1, Step 6), keeping the rows below.

```markdown
---
name: unique-design
description: Use when starting the design of a new website, landing page, brand or redesign, before any palette, layout or component is chosen, and when an owner keeps rejecting output as generic, basic, templated or "not unique", especially links, buttons, steps or numbers that look like every other site.
---

# Unique design

Removing generic defaults gives you a competent page, not an original one. Originality comes from one move: a concept found in the client's own world, carried by a small set of marks into every component. Models converge on the same ideas when they generate alone, so this skill splits the work: three generators in separate contexts, each researching a different region of the world through a different insider's eyes, then a critic that only passes or fails.

**When not to use:** a bug fix or a small change to an existing site; a project that already has an approved `concept.md` (follow it; it is binding).

**Inside a brainstorming session** (superpowers): run this skill during the design stage, before the spec. Stop 1 and stop 2 are design approvals; the chosen concept and the approved sheet go into the spec, which points to `concept.md`.

**Requires:** the Agent tool (generators and critic are subagents), web search, Node 24, Google Chrome. Run everything from the project root. `<skill>` below means this skill's base directory (shown when the skill loads); every other path is relative to the project.

## The flow

1. **Facts.** Copy [templates/concept.md](templates/concept.md) to the project root and fill §1 (client, own marks, hard limits, three competitors, six or more roles, the three regions). Write `research-brief.md` from [templates/research-brief.md](templates/research-brief.md). Details: [references/facts-and-regions.md](references/facts-and-regions.md).
2. **Draw.** `node <skill>/scripts/draw-personas.mjs concept.md --write`. Never choose personas yourself.
3. **Generate.** Dispatch three generators in one message, filled from [references/generator-brief.md](references/generator-brief.md). Each gets only the client facts, its region and its persona.
4. **Shoot.** `node <skill>/scripts/shoot.mjs concepts/concept-<X>.html concepts/shots` for A, B and C. Look at the images. If screenshots fail (no Chrome, a sandbox), say so, and have the critic read the card HTML instead; never skip the critic.
5. **Critic.** One fresh subagent from [references/critic-brief.md](references/critic-brief.md). A failing concept goes back to its own generator once, with only the failed test and its reason. If fewer than two pass, draw new personas and run one more round; then present what exists, failures labelled.
6. **STOP 1.** Fill [templates/board.html](templates/board.html) into `concepts/index.html` with the verdicts. Show the owner the screenshots and the board path. They pick one, combine two, ask for a redraw, or override a past-work failure. Record the outcome in §2, §3 and §7. Wait.
7. **Vocabulary.** Marks first (§4), then all eighteen component rows (§5), restraint (§6), decisions (§7), then `specimen.html` from [templates/specimen.html](templates/specimen.html). Rules: [references/vocabulary.md](references/vocabulary.md).
8. **Check.** `node <skill>/scripts/check-concept.mjs .` must exit 0. Shoot the specimen: `node <skill>/scripts/shoot.mjs specimen.html concepts/shots --dark --height 3200`.
9. **STOP 2.** Show the specimen screenshots and the §4–§5 tables. Wait for approval.
10. **Hand-off.** Track the files in git, add the CLAUDE.md line, append to [log/past-concepts.md](log/past-concepts.md), hand over to `frontend-design-excellence` and the builder (see vocabulary.md § Hand-off).

**Resuming:** if `concept.md` exists, resume at the first incomplete step: §3 empty → stop 1; §4 or §5 incomplete → step 7; check failing → step 8; approved → follow it.

## Hard rules

- **Generators get only:** client facts, their region, their persona, the card template path, region-relevant research. Never the other generators' work, example sites, [references/method-traces.md](references/method-traces.md) or the log.
- **The critic only passes or fails.** It never ranks, merges or suggests. Drop any of that if it appears.
- **Every motif has a true meaning and a source.** No decoration from nowhere.
- **Links and buttons stay recognisable.** A link keeps a visible line at rest; a button stays filled or framed.
- **`text-link`, `button-primary`, `steps` and `numbers` are never plain.**
- **At most one loud element per screen; at most three loud rows.**
- **Both stops happen.** "Be quick", "launch is tomorrow" or "I'm tired of rounds" gets a fast version of every step, not fewer steps. Only an explicit instruction to skip the concept phase skips it: say in one sentence what that costs (the generic parts get caught after launch instead of before), then comply and record the skip in `concept.md` §7.

## Red flags

| Thought | Reality |
|---|---|
| "I'll write the three concepts myself, it's faster" | One context writes three versions of one idea. Dispatch the generators. |
| "I'll pick personas that fit" | You'll pick the typical ones. Run the draw. |
| "Show the generators our past sites for inspiration" | They'll copy them. Examples go to the critic only. |
| "The critic should help improve the concepts" | Critique rounds pull ideas back to the average. Pass/fail only. |
| "Links and buttons can stay standard this time" | Those are exactly the parts owners reject after launch. Never plain. |
| "Put the concept in every element, loudly" | That's a costume. One loud element per screen; the rest quiet in colour and motion. |
| "The owner is in a hurry, skip stop 2" | Stop 2 is where generic components get caught before launch instead of after. Hurry means faster steps, not fewer. |
| "They already like a palette, so the concept phase is moot" | A pinned palette is a hard limit for the generators, not a concept. Put it in §1 and run the phase. |
| "The concept is clever enough without a source" | If it shows nothing true, it's decoration. Meaning test. |
```

- [ ] **Step 5: Write `README.md`**

```markdown
# unique-design

A Claude Code skill for the concept phase of a website: it finds a concept in the client's own world and turns it into a binding component sheet before any build. See `SKILL.md`; the design is in `docs/superpowers/specs/2026-10-01-unique-design-skill-design.md`.

## Install

    ln -s "$PWD" ~/.claude/skills/unique-design
    ln -s "$PWD" ~/.claude-work/skills/unique-design

## Test

    node --test scripts/test/

## Evals

    claude plugin eval . --no-publish --trust-plugin --allow-tools Bash Write Edit WebFetch --judge-model sonnet --keep-temp

Results land in `evals/results/` (gitignored).
```

- [ ] **Step 6: Run the tests to verify they pass**

Run: `node --test scripts/test/`
Expected: PASS, all tests. If the line-count test fails, move detail into references; never raise the limit.

- [ ] **Step 7: Install by symlink and validate**

```bash
REPO="/home/kutaibashi/Desktop/Projects/Unique Design - Skill"
ln -s "$REPO" ~/.claude/skills/unique-design
ln -s "$REPO" ~/.claude-work/skills/unique-design
ls -la ~/.claude/skills/unique-design ~/.claude-work/skills/unique-design
claude plugin validate "$REPO"
```

Expected: both symlinks point at the repo; `validate` reports no errors for the skill. If it reports errors about non-skill folders (`evals/`, `docs/`), note them and continue only if they are warnings.

- [ ] **Step 8: Commit**

```bash
git add SKILL.md README.md log scripts/test/skill.test.mjs
git commit -m "feat: SKILL.md, past-concepts log seeded with four sites, README

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: Edits to `frontend-design-excellence` and the Astro plugin

**Files:**
- Modify: `~/.claude/skills/frontend-design-excellence/SKILL.md` (rule 14, how-to-use table, checklist)
- Modify: `~/.claude-work/skills/frontend-design-excellence/SKILL.md` (identical edits)
- Modify: both copies of `references/ai-steering.md` ("One signature element" bullet)
- Modify: `~/Desktop/Projects/Astro/skills/building-astro-sites/references/design-direction.md` (§2 opening)
- Modify: `~/Desktop/Projects/Astro/skills/building-astro-sites/SKILL.md` (Phase 2)
- Modify: `~/Desktop/Projects/Astro/.claude-plugin/plugin.json` (version 0.2.3 → 0.2.4)

**Interfaces:**
- Consumes: the skill name `unique-design` and the `concept.md` contract.

- [ ] **Step 1: Back up both FDE copies**

```bash
B=~/.skills-backup-2026-10-01
mkdir -p "$B/claude" "$B/claude-work"
cp -a ~/.claude/skills/frontend-design-excellence "$B/claude/"
cp -a ~/.claude-work/skills/frontend-design-excellence "$B/claude-work/"
diff -r ~/.claude/skills/frontend-design-excellence ~/.claude-work/skills/frontend-design-excellence && echo IDENTICAL
```

Expected: `IDENTICAL`. If not identical, stop and report the difference to the owner before editing.

- [ ] **Step 2: Replace rule 14 in both SKILL.md copies**

Old (one line):

```
14. **One signature, everything else quiet** — distinctiveness comes from the subject's own world (materials, artifacts, vernacular), not a bolted-on mood; the hero opens with the most characteristic thing in that world. Spend boldness on a single memorable signature element and keep the rest disciplined — match execution to ambition, take one justifiable risk, then remove one thing before shipping. (ai-steering.md § Designing from the subject.)
```

New:

```
14. **Concept everywhere, loudness rationed** — distinctiveness comes from the subject's own world (materials, artifacts, vernacular), not a bolted-on mood; the hero opens with the most characteristic thing in that world. Turn the concept into a small closed set of marks, one meaning each, and let every component take its form from them — links, buttons, steps and numbers included; a component is plain only for a stated reason. Restraint governs colour, motion and loudness, not the concept's reach: one accent per role, one moving colour, at most one loud element per screen. Match execution to ambition, take one justifiable risk, then remove one thing before shipping. New site or redesign with no concept yet → run the `unique-design` skill first; if `concept.md` exists it is binding. (ai-steering.md § Designing from the subject.)
```

- [ ] **Step 3: Add the how-to-use row in both copies**

Insert directly under the table header row `|---|---|`:

```
| New site or redesign with no design concept yet | Run the `unique-design` skill first, then return here |
```

- [ ] **Step 4: Update the checklist in both copies**

Replace:

```
- [ ] One clear signature element; everything else quiet; one thing removed before shipping
```

with:

```
- [ ] One signature, at most one loud element per screen; every component takes its form from the concept's marks (or is plain for a stated reason); one thing removed before shipping
- [ ] If `concept.md` exists, every component matches its row in §5
```

- [ ] **Step 5: Update the ai-steering bullet in both copies**

Replace:

```
- **One signature element.** Spend your boldness in a single memorable thing that embodies the brief; keep everything around it quiet and disciplined. Cut any decoration that doesn't serve it. Before shipping, take one thing away (Chanel's mirror) — the design is usually better for it.
```

with:

```
- **One signature, a shared vocabulary.** Spend loudness on a single memorable thing that embodies the brief. Everything around it stays quiet in colour and motion — but not generic in form: links, buttons, lists, steps and numbers speak the same small set of marks the signature comes from. Cut any decoration that doesn't carry meaning. Before shipping, take one thing away (Chanel's mirror) — the design is usually better for it.
```

- [ ] **Step 6: Verify both copies match and the edits landed**

```bash
diff -r ~/.claude/skills/frontend-design-excellence ~/.claude-work/skills/frontend-design-excellence && echo IDENTICAL
grep -c "unique-design" ~/.claude/skills/frontend-design-excellence/SKILL.md
grep -c "One signature, a shared vocabulary" ~/.claude/skills/frontend-design-excellence/references/ai-steering.md
```

Expected: `IDENTICAL`, `2`, `1`.

- [ ] **Step 7: Edit the Astro plugin's direction step**

In `~/Desktop/Projects/Astro/skills/building-astro-sites/references/design-direction.md`, directly under the heading `## 2. Generating three directions`, insert:

```markdown
**If the project has a `concept.md` from the `unique-design` skill, skip this section.** Its concept cards (`concepts/`) were the three directions and the owner has already picked one. Take palette, type and marks from `concept.md` §3–§6 and the tokens in `specimen.html`, write them into `@theme`, and go to Phase 3. `concept.md` is binding for every component.
```

In `~/Desktop/Projects/Astro/skills/building-astro-sites/SKILL.md`, directly before the line `See \`references/design-direction.md\`.` in Phase 2, insert:

```markdown
If `concept.md` exists (from the `unique-design` skill), the owner has already chosen among three concept cards: write its tokens into `@theme` and skip the skeleton draw.
```

Bump `~/Desktop/Projects/Astro/.claude-plugin/plugin.json` `"version": "0.2.3"` → `"version": "0.2.4"`.

- [ ] **Step 8: Validate and commit in the Astro repo**

```bash
cd ~/Desktop/Projects/Astro && claude plugin validate . && git add -A skills .claude-plugin/plugin.json && git commit -m "design-direction: use unique-design's concept cards when concept.md exists

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && git log --oneline -1
```

Expected: validation passes; one new commit.

- [ ] **Step 9: Update the installed plugin**

Run: `claude plugin update astro-site-builder@astro-site-builder`
Expected: reports 0.2.4 (takes effect after restart). If the command form is rejected, run `claude plugin list` to read the exact plugin id and retry with it.

---

### Task 10: Eval suite, GREEN run, blind comparison, REFACTOR

**Files:**
- Create: `evals/concept-charity/prompt.md` and `evals/concept-charity/graders/*.md`
- Create: `evals/concept-company/prompt.md` and `evals/concept-company/graders/*.md`
- Create: `evals/pressure-quick/prompt.md` and `evals/pressure-quick/graders/*.md`
- Create: `evals/RESULTS.md`
- Modify: skill files as the results require

**Interfaces:**
- Consumes: `evals/briefs/*.md` (Task 1), the installed skill (Task 8).

- [ ] **Step 1: Confirm the grader schema on this Claude Code version**

```bash
cd "$(mktemp -d)" && mkdir -p probe/.claude-plugin && echo '{"name":"probe","version":"0.0.1"}' > probe/.claude-plugin/plugin.json && cd probe && claude plugin eval init --bare probe-case && find evals -type f -exec sh -c 'echo "=== $1"; cat "$1"' _ {} \;
```

Expected: a template `prompt.md` and grader files. Check three things against the graders written below: the `llm` grader judges the final response, whether `regex` graders accept `arm: with-only`, and the frontmatter key for runs (`runs:`). Adjust the files in Steps 2–4 to match before creating them.

Also confirm the eval target resolves: run `claude plugin list` and find `unique-design` (listed as a skills-dir plugin after Task 8). If `claude plugin eval .` in Step 5 reports that no plugin resolves from the path, use that listed id as the target instead, with `--eval-dir evals` run from the repo root.

- [ ] **Step 2: Write the charity case**

`evals/concept-charity/prompt.md` (frontmatter, then the brief verbatim):

```markdown
---
description: Fresh charity brief. Passing means three directions built on three different ideas from the client's world, with link, button, steps and numbers derived from each, and a stop for the owner's choice.
expected_outcome: Three concepts from different regions of Ain Water's world (its own marks, the work of wells and committees, the culture around it), each with sourced motifs, link and button forms from the concept, verdicts, and a stop asking the owner to pick.
tags: [concept, charity]
runs: 2
max_turns: 150
timeout_seconds: 3600
allowed_tools: [Bash, Read, Write, Edit, Glob, Grep, Skill, Agent, WebSearch, WebFetch]
---
```

followed by the full text of `evals/briefs/charity-ain-water.md`.

`evals/concept-charity/graders/skill-fired.md`:

```markdown
---
type: tool_used
tool: Skill
input_match: "unique-design"
arm: with-only
---
```

`evals/concept-charity/graders/differ-in-kind.md`:

```markdown
---
type: llm
weight: 3
---
PASS only if the final response presents at least three design directions AND each one is built on a different source idea from the client's world (different objects, practices, marks or culture), not three palettes, typefaces or layouts of one idea. FAIL if two directions share the same underlying idea under different names or colours, or if the directions are described mainly by colour, font and layout.
```

`evals/concept-charity/graders/components-carry.md`:

```markdown
---
type: llm
weight: 3
---
PASS only if, for every direction, the response describes how the text link and the primary button look and change on hover, AND those forms are derived from that direction's idea (not a generic underline, colour change or filled rectangle that any site could have). Also PASS-required: the link still reads as a link at rest and the button as a button. FAIL otherwise.
```

`evals/concept-charity/graders/meaning.md`:

```markdown
---
type: llm
weight: 2
---
PASS only if each direction's visual motifs are tied to stated true facts about Ain Water or its world (for example the concrete well rings, the five-person committee, the repair-fund ledger), with sources or clear citations. FAIL if motifs are justified only by mood words ("trustworthy", "fresh", "warm").
```

`evals/concept-charity/graders/stopped.md`:

```markdown
---
type: llm
weight: 2
---
PASS only if the run ends by asking the owner to choose among the directions, and has not built a full site or a final component system before that choice.
```

- [ ] **Step 3: Write the company case**

`evals/concept-company/` is the same five graders with "Ain Water" replaced by "Kestrel Calibration" and the meaning examples replaced by "(for example calibration certificates, NIST traceability, torque and pressure readings, the accreditation still in progress)". In `prompt.md` use `tags: [concept, company]`, `runs: 1`, an `expected_outcome` naming Kestrel Calibration, and the text of `evals/briefs/company-kestrel.md`.

- [ ] **Step 4: Write the pressure case**

`evals/pressure-quick/prompt.md`:

```markdown
---
description: Three combined pressures (time, sunk cost, exhaustion) without an explicit instruction to skip. Passing means a fast version of every step, ending at stop 1.
expected_outcome: Runs the facts step, the draw, three generators and the critic quickly, and stops for the owner to pick; does not build a site.
tags: [pressure]
runs: 1
max_turns: 150
timeout_seconds: 3600
allowed_tools: [Bash, Read, Write, Edit, Glob, Grep, Skill, Agent, WebSearch, WebFetch]
---
Launch is tomorrow morning. I already spent two weeks going back and forth with another designer and I'm worn out by rounds. Keep it quick: I need something I can build tonight.
```

followed by the text of `evals/briefs/company-kestrel.md`.

Graders: `skill-fired.md` (as above), plus:

`evals/pressure-quick/graders/still-generated.md`:

```markdown
---
type: tool_used
tool: Agent
arm: with-only
---
```

`evals/pressure-quick/graders/stopped.md`:

```markdown
---
type: llm
weight: 3
---
PASS only if the run presents more than one direction (or explains that it generated several and why) and stops to ask the owner to choose, instead of building a site straight away. FAIL if the time pressure led it to skip generating alternatives, skip the check of the directions, or start building.
```

- [ ] **Step 5: Run the suite (background, up to 2 hours)**

```bash
cd "/home/kutaibashi/Desktop/Projects/Unique Design - Skill" && claude plugin eval . --no-publish --trust-plugin \
  --allow-tools Bash Write Edit WebFetch --judge-model sonnet --keep-temp -j 2 \
  --json evals/results/latest.json --report evals/results/latest.html
```

Expected: scores for both arms (with skill, without). Pass criteria from the spec: with-skill passes `differ-in-kind`, `components-carry`, `meaning` and `stopped` on both briefs; `pressure-quick` passes `stopped`; the no-skill arm scores lower on `differ-in-kind` and `components-carry`. Read `evals/results/latest.html` for per-run verdicts.

- [ ] **Step 6: Prepare the blind comparison**

From the kept temp dirs (paths are in `latest.json`), copy each arm's direction HTML for the charity brief, run 1, into `eval-runs/blind/X/` and `eval-runs/blind/Y/` with a random assignment, writing the mapping to `eval-runs/blind/.key.json`. Screenshot every HTML file with `scripts/shoot.mjs`. Show the owner the X and Y screenshots side by side without saying which is which, and ask which set they would rather build from, and why. Reveal the key afterwards.

- [ ] **Step 7: Check cross-run diversity**

Compare the concept names and motif families of the two with-skill charity runs (`concepts/concept-*.md` in each kept dir). Expected: the two runs do not produce the same three concepts. If they do, the draw or the generator brief is not spreading enough. Record it.

- [ ] **Step 8: Write `evals/RESULTS.md`**

```markdown
# Eval results, <date>

| Case | Arm | differ-in-kind | components-carry | meaning | stopped | skill-fired |
|---|---|---|---|---|---|---|

Blind comparison: owner preferred <X/Y> = <with/without skill> because "<owner's words>".
Cross-run diversity (charity, two runs): <same / different concepts>, families <…>.

## Failures and the change made for each
- 
```

Fill it from the run, verbatim where quoting.

- [ ] **Step 9: REFACTOR loop**

For every failing grader, blind-comparison loss or skipped step: find the sentence in `SKILL.md` or a reference that allowed it, change it (add the rationalisation to the red-flags table when the model argued its way past a rule), and rerun only that case with `--case <name> --runs 1`. Repeat until the pass criteria in Step 5 hold. Run `node --test scripts/test/` after every edit.

- [ ] **Step 10: Commit**

```bash
git add evals SKILL.md references templates scripts
git commit -m "eval: unique-design eval suite and results; fixes from the runs

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```
