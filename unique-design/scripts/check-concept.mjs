#!/usr/bin/env node
// Usage: node check-concept.mjs [project-dir]
// Checks concept.md, specimen.html and mockup-home.html against the unique-design rules. Exit 1 lists every problem.
import { readFileSync, existsSync } from 'node:fs';
import { parseColour, deltaE, toOklch, findColours, SAME, CLOSE } from './lib/colour.mjs';
import { join, resolve } from 'node:path';
import {
  ROWS, NEVER_PLAIN, MARK_HEADERS, ROW_HEADERS, PAGE_HEADERS, TAKEN_HEADERS, CORRECTION_HEADERS, ASSET_HEADERS, ASSET_SOURCES,
  splitSections, subsection, bullets, numbered, parseTable, isBlank, isMain,
} from './lib/concept.mjs';

const sameHeaders = (t, expected) => t && t.headers.join('|') === expected.join('|');

export function checkConcept(conceptText, specimenText, mockupText) {
  const problems = [];
  const stats = { marks: 0, loud: 0, plain: 0, sections: 0 };
  const s = splitSections(conceptText);
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 10]) if (!s.has(n)) problems.push(`§${n} missing`);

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

  const visitors = subsection(facts, 'Visitors');
  if (!visitors.length) problems.push('§1 Visitors: missing (Who, Reading, First screen answers)');
  else {
    const line = (label) => visitors.map((l) => new RegExp(`^\\s*\\**${label}:?\\**:?\\s*(.*)$`, 'i').exec(l)).find(Boolean)?.[1] ?? '';
    if (isBlank(line('Who'))) problems.push('§1 Visitors: "Who:" empty');
    const reading = line('Reading');
    const body = /body\s*(\d+(?:\.\d+)?)\s*px/i.exec(reading);
    const target = /targets?\s*(\d+(?:\.\d+)?)\s*px/i.exec(reading);
    if (!body) problems.push('§1 Visitors: "Reading:" needs a body size, e.g. "body 18px"');
    else if (Number(body[1]) < 16) problems.push(`§1 Visitors: body ${body[1]}px is under 16px`);
    if (!target) problems.push('§1 Visitors: "Reading:" needs a target size, e.g. "targets 44px"');
    else if (Number(target[1]) < 24) problems.push(`§1 Visitors: targets ${target[1]}px are under WCAG 2.2's 24px`);
    const questions = numbered(visitors).filter((q) => !isBlank(q.text) && !/<[^>]*>/.test(q.text));
    if (questions.length < 3) problems.push(`§1 Visitors: need at least 3 first-screen questions with answers, found ${questions.length}`);
  }

  const taken = [];
  const takenTable = parseTable(subsection(facts, 'Colours taken'));
  if (!sameHeaders(takenTable, TAKEN_HEADERS)) {
    problems.push(`§1 Colours taken: needs a table with headers ${TAKEN_HEADERS.join(' | ')} (rows from colours.mjs sample)`);
  } else {
    takenTable.rows.forEach((r, i) => {
      const lab = isBlank(r.Colour) ? null : parseColour(r.Colour);
      if (!lab) problems.push(`§1 Colours taken row ${i + 1}: "${r.Colour}" is not a colour`);
      else taken.push({ company: r.Company.trim(), colour: r.Colour.trim(), lab });
      if (isBlank(r.Source)) problems.push(`§1 Colours taken row ${i + 1}: Source empty`);
    });
    if (taken.length < 3) problems.push(`§1 Colours taken: need at least 3 sampled colours, found ${taken.length}`);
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

  const signatureLine = (s.get(6)?.lines ?? []).map((l) => /^\s*\**Signature mark:?\**:?\s*(.*)$/i.exec(l)).find(Boolean);
  const signature = signatureLine ? signatureLine[1].replace(/[*`]/g, '').trim() : '';
  if (isBlank(signature)) problems.push('§6: needs a "Signature mark: <mark>" line naming the one loud mark');
  else if (!marks.has(signature.toLowerCase())) problems.push(`§6 Signature mark "${signature}" is not in §4`);
  // Two signature models work (site studies, 2026-10-11): one stage in a calm frame (the default), or the
  // concept as the medium (a frame, a world, a character doing different things). The middle fails: the
  // same framed component in every section.
  const modelLine = (s.get(6)?.lines ?? []).map((l) => /^\s*\**Signature model:?\**:?\s*(.*)$/i.exec(l)).find(Boolean);
  const model = modelLine ? (/^\s*(\w+)/.exec(modelLine[1].replace(/[*`]/g, ''))?.[1] ?? '').toLowerCase() : 'stage';
  if (!['stage', 'medium'].includes(model)) problems.push(`§6 Signature model must be stage or medium, found "${modelLine[1].trim()}"`);
  const themesLine = (s.get(6)?.lines ?? []).map((l) => /^\s*\**Themes:?\**:?\s*(.*)$/i.exec(l)).find(Boolean);
  if (themesLine && /^\s*(one|single)\b/i.test(themesLine[1])) {
    const decisionText = (s.get(7)?.lines ?? []).join('\n');
    if (!/\btheme\b/i.test(decisionText)) problems.push('§6 Themes: one theme needs a §7 decision saying why (the ground is the concept\'s medium)');
  }
  const contrastLine = (s.get(6)?.lines ?? []).map((l) => /^\s*\**Signature contrast:?\**:?\s*(.*)$/i.exec(l)).find(Boolean);
  if (!contrastLine || isBlank(contrastLine[1])) {
    problems.push('§6: needs a "Signature contrast: light <n>:1, dark <n>:1 (<edge> against <neighbour>)" line');
  } else {
    for (const theme of ['light', 'dark']) {
      const m = new RegExp(`${theme}\\s*(\\d+(?:\\.\\d+)?)\\s*:\\s*1`, 'i').exec(contrastLine[1]);
      if (!m) problems.push(`§6 Signature contrast: no ${theme} ratio (write "${theme} 3.4:1")`);
      else if (Number(m[1]) < 3) problems.push(`§6 Signature contrast: ${theme} ${m[1]}:1 is under 3:1; the signature won't read at a glance`);
    }
  }

  const paletteLine = (s.get(6)?.lines ?? []).map((l) => /^\s*\**Palette:?\**:?\s*(.*)$/i.exec(l)).find(Boolean);
  const ours = paletteLine ? findColours(paletteLine[1]).map((c) => ({ colour: c, lab: parseColour(c) })).filter((c) => c.lab) : [];
  if (!ours.length) problems.push('§6: needs a "Palette: accent <colour>, ground <colour>, …" line with real colour values');
  const decisions = (s.get(7)?.lines ?? []).join('\n').toLowerCase();
  const chromatic = (lab) => toOklch(lab).C >= 0.04;
  for (const o of ours.filter((c) => chromatic(c.lab))) {
    for (const t of taken.filter((c) => chromatic(c.lab))) {
      const d = deltaE(o.lab, t.lab);
      if (d < SAME) problems.push(`§6 Palette ${o.colour} is ΔE ${d.toFixed(3)} from ${t.company}'s ${t.colour}: the same colour`);
      else if (d < CLOSE && !decisions.includes(t.company.toLowerCase())) {
        problems.push(`§6 Palette ${o.colour} is ΔE ${d.toFixed(3)} from ${t.company}'s ${t.colour}: close; name ${t.company} in a §7 decision saying why it holds`);
      }
    }
  }

  const sections = [];
  let signatureSectionNames = [];
  const pageTable = parseTable(s.get(8)?.lines ?? []);
  if (!sameHeaders(pageTable, PAGE_HEADERS)) {
    problems.push(`§8 Page: needs a table with headers ${PAGE_HEADERS.join(' | ')}`);
  } else {
    for (const i of pageTable.badRows) problems.push(`§8 Page row ${i}: wrong number of cells (write a literal pipe as \\|)`);
    stats.sections = pageTable.rows.length;
    if (stats.sections < 3) problems.push(`§8 Page: need at least 3 sections, found ${stats.sections}`);
    const kindKey = (k) => (k ?? '').toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
    const signatureRows = [];
    pageTable.rows.forEach((r, i) => {
      const label = isBlank(r.Section) ? `row ${i + 1}` : r.Section.trim();
      const prev = pageTable.rows[i - 1];
      if (prev && !isBlank(r.Kind) && kindKey(r.Kind) === kindKey(prev.Kind)) {
        problems.push(`§8 ${label}: same Kind as the section before it ("${r.Kind.trim()}"); neighbouring sections must differ in kind`);
      }
      const rowMarks = isBlank(r.Marks) ? [] : r.Marks.split(',').map((x) => x.trim().toLowerCase());
      if (signature && rowMarks.includes(signature.toLowerCase())) signatureRows.push({ label, kind: kindKey(r.Kind) });
      if (r.Order.trim() !== String(i + 1)) problems.push(`§8 ${label}: Order must be ${i + 1}`);
      for (const h of ['Section', 'Kind', 'Answers']) if (isBlank(r[h])) problems.push(`§8 ${label}: ${h} empty`);
      if (!isBlank(r.Section)) {
        if (sections.includes(r.Section.trim())) problems.push(`§8 ${label}: appears twice`);
        sections.push(r.Section.trim());
      }
      if (isBlank(r.Marks)) problems.push(`§8 ${label}: Marks empty (write — for none)`);
      else if (r.Marks.trim() !== '—') {
        for (const m of r.Marks.split(',').map((x) => x.trim()).filter(Boolean)) {
          if (!marks.has(m.toLowerCase())) problems.push(`§8 ${label}: mark "${m}" is not in §4`);
        }
      }
    });
    signatureSectionNames = signatureRows.map((r) => r.label);
    if (signature && marks.has(signature.toLowerCase()) && signatureRows.length > 1) {
      if (model === 'medium') {
        const byKind = new Map();
        for (const r of signatureRows) byKind.set(r.kind, [...(byKind.get(r.kind) ?? []), r.label]);
        for (const labels of byKind.values()) {
          if (labels.length > 1) problems.push(`§8: the signature mark "${signature}" carries ${labels.join(' and ')}, the same kind of thing; with Signature model: medium each appearance must be a different kind of thing, never the same framed component repeated`);
        }
      } else {
        problems.push(`§8: the signature mark "${signature}" appears in ${signatureRows.length} sections (${signatureRows.map((r) => r.label).join(', ')}); it belongs to one section only (or write "Signature model: medium" in §6 when the concept is the page's medium)`);
      }
    }
  }

  // §10 Assets: every picture the concept needs has a real source, a cost, rights and the owner's yes.
  // Drawn in code is right for marks, diagrams and geometry; for the hero or the signature section it
  // needs a §7 decision saying why code is enough, or it is a placeholder. A generated picture can't be
  // copyrighted (US Copyright Office, 2025), so its row says so.
  if (s.has(10)) {
    const assets = parseTable(s.get(10).lines);
    if (!sameHeaders(assets, ASSET_HEADERS)) problems.push(`§10 Assets: needs a table with headers ${ASSET_HEADERS.join(' | ')}`);
    else {
      const decisionsText = (s.get(7)?.lines ?? []).join('\n').toLowerCase();
      const firstSection = (sections[0] ?? '').toLowerCase();
      // Any picture in the hero; the signature itself in its one section under the stage model (small marks
      // are drawn by nature; under medium the concept is the whole page, and code-drawn parts are often the
      // medium itself).
      const loudSections = new Set([firstSection, ...(model === 'stage' ? signatureSectionNames.map((x) => x.toLowerCase()) : [])]);
      assets.rows.forEach((r, i) => {
        const label = isBlank(r.Asset) ? `row ${i + 1}` : r.Asset.trim();
        for (const h of ASSET_HEADERS) if (isBlank(r[h])) problems.push(`§10 ${label}: ${h} empty`);
        const source = (r.Source ?? '').trim().toLowerCase().replace(/[’`]/g, "'");
        if (!isBlank(r.Source) && !ASSET_SOURCES.includes(source)) problems.push(`§10 ${label}: Source "${r.Source.trim()}" is not one of ${ASSET_SOURCES.join(', ')}`);
        const sectionName = (r.Section ?? '').trim().toLowerCase();
        const isHero = sectionName === firstSection;
        const isSignature = signature && (label.toLowerCase().includes(signature.toLowerCase()) || signature.toLowerCase().includes(label.toLowerCase()));
        if (source === 'drawn in code' && (isHero || (isSignature && loudSections.has(sectionName)))) {
          const name = label.toLowerCase();
          if (!(decisionsText.includes(name) && decisionsText.includes('code'))) problems.push(`§10 ${label}: drawn in code for the hero or signature section needs a §7 decision naming "${label}" and saying why code is enough; otherwise it is a placeholder`);
        }
        // US: purely generated images can't be copyrighted; EU: likely not (originality needs a human); UK: the
        // computer-generated-works rule (CDPA s.9(3)) still stands but is provisionally to be removed. What holds
        // everywhere in practice: no exclusive rights can be relied on.
        if (source === 'generated' && !/no exclusive/i.test(r.Rights ?? '')) problems.push(`§10 ${label}: a generated asset gives no exclusive rights anyone can rely on (not copyrightable in the US, likely not in the EU, under review in the UK); say "no exclusive rights" in Rights, with the model and its licence`);
      });
    }
  }

  // §9 Corrections (polish rounds after the build) is optional; when it has rows, each quotes the owner and states a rule.
  if (s.has(9)) {
    const corrections = parseTable(s.get(9).lines);
    if (corrections.rows.length && !sameHeaders(corrections, CORRECTION_HEADERS)) {
      problems.push(`§9 Corrections: needs a table with headers ${CORRECTION_HEADERS.join(' | ')}`);
    } else {
      corrections.rows.forEach((r, i) => {
        const n = isBlank(r['#']) ? i + 1 : r['#'].trim();
        if (!/["“”«»'‘’].{2,}["“”«»'‘’]/.test(r['Owner said'] ?? '')) problems.push(`§9 #${n}: Owner said must quote the owner verbatim, in quotation marks`);
        if (isBlank(r.Rule)) problems.push(`§9 #${n}: Rule empty (what this teaches, stated so it applies beyond this element)`);
        if (isBlank(r['Changed to'])) problems.push(`§9 #${n}: Changed to empty`);
      });
    }
  }

  if (mockupText == null) problems.push('mockup-home.html missing');
  else {
    const found = [...mockupText.matchAll(/data-section="([^"]*)"/g)].map((m) => m[1].trim());
    if (found.join('\n') !== sections.join('\n')) {
      problems.push(`mockup-home.html: data-section values must match §8 in order (§8: ${sections.join(', ') || 'none'}; mockup: ${found.join(', ') || 'none'})`);
    }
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
  const mockupPath = join(dir, 'mockup-home.html');
  const mockup = existsSync(mockupPath) ? readFileSync(mockupPath, 'utf8') : null;
  const { problems, stats } = checkConcept(readFileSync(conceptPath, 'utf8'), specimen, mockup);
  if (problems.length) {
    for (const p of problems) console.log(`✗ ${p}`);
    process.exit(1);
  }
  console.log(`concept.md OK: ${stats.marks} marks, ${ROWS.length} rows (${stats.loud} loud, ${stats.plain} plain), ${stats.sections} home sections`);
}
