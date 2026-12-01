#!/usr/bin/env node
// Usage: node colours.mjs sample <url> [--name "Company"]
//        node colours.mjs compare <colour>... [--against concept.md]
// Fetches a live site's HTML and its stylesheets, counts every colour literal, merges near-identical
// ones (ΔE OK < 0.02) and prints the most used as rows for concept.md §1 "Colours taken".
// Chromatic colours (chroma ≥ 0.04) are the brand's; the top neutrals show its ground and text.
// No dependencies (Node 24 fetch).
import { parseColour, deltaE, findColours, formatOklch, toOklch } from './lib/colour.mjs';
import { isMain, splitSections, subsection, parseTable } from './lib/concept.mjs';
import { readFileSync } from 'node:fs';
import { SAME, CLOSE } from './lib/colour.mjs';

export function rankColours(texts) {
  const clusters = [];
  for (const text of texts) {
    for (const literal of findColours(text)) {
      const lab = parseColour(literal);
      if (!lab) continue;
      const hit = clusters.find((c) => deltaE(c.lab, lab) < 0.02);
      if (hit) hit.count++;
      else clusters.push({ literal, lab, count: 1 });
    }
  }
  clusters.sort((a, b) => b.count - a.count);
  const chroma = (c) => toOklch(c.lab).C;
  return {
    chromatic: clusters.filter((c) => chroma(c) >= 0.04),
    neutral: clusters.filter((c) => chroma(c) < 0.04),
  };
}

export function stylesheetUrls(html, base) {
  const urls = [];
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    if (!/rel=["']?[^"'>]*stylesheet/i.test(tag)) continue;
    const href = /href=["']([^"']+)["']/i.exec(tag)?.[1];
    if (href) urls.push(new URL(href, base).href);
  }
  return urls;
}

async function get(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (unique-design colour sampler)' }, redirect: 'follow' });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.text();
}

// Nearest §1 "Colours taken" entries for each colour, by ΔE OK. Neutrals never collide.
export function compare(colours, conceptText) {
  const table = parseTable(subsection(splitSections(conceptText).get(1)?.lines ?? [], 'Colours taken'));
  const taken = (table?.rows ?? []).map((r) => ({ company: r.Company, colour: r.Colour, lab: parseColour(r.Colour ?? '') })).filter((t) => t.lab);
  return colours.map((colour) => {
    const lab = parseColour(colour);
    if (!lab) return { colour, error: 'not a colour' };
    if (toOklch(lab).C < 0.04) return { colour, neutral: true, nearest: [] };
    const nearest = taken.filter((t) => toOklch(t.lab).C >= 0.04)
      .map((t) => ({ ...t, d: deltaE(lab, t.lab) })).sort((a, b) => a.d - b.d).slice(0, 3);
    return { colour, nearest };
  });
}

if (isMain(import.meta.url) && process.argv[2] === 'compare') {
  const args = process.argv.slice(3);
  const aIndex = args.indexOf('--against');
  const conceptPath = aIndex >= 0 ? args[aIndex + 1] : 'concept.md';
  const colours = args.filter((a, i) => !a.startsWith('--') && (aIndex < 0 || i !== aIndex + 1));
  let worst = 'distinct';
  for (const r of compare(colours, readFileSync(conceptPath, 'utf8'))) {
    if (r.error) { console.log(`✗ ${r.colour}: ${r.error}`); worst = 'same'; continue; }
    if (r.neutral) { console.log(`${r.colour}: neutral, nobody's`); continue; }
    for (const n of r.nearest) {
      const verdict = n.d < SAME ? 'SAME' : n.d < CLOSE ? 'CLOSE' : 'distinct';
      if (verdict === 'SAME') worst = 'same';
      else if (verdict === 'CLOSE' && worst !== 'same') worst = 'close';
      console.log(`${r.colour} vs ${n.company} ${n.colour}: ΔE ${n.d.toFixed(3)} ${verdict}`);
    }
  }
  process.exit(worst === 'same' ? 1 : 0);
}

if (isMain(import.meta.url) && process.argv[2] !== 'compare') {
  const args = process.argv.slice(2);
  const nameIndex = args.indexOf('--name');
  const name = nameIndex >= 0 ? args[nameIndex + 1] : null;
  const [command, url] = args.filter((a, i) => !a.startsWith('--') && (nameIndex < 0 || i !== nameIndex + 1));
  if (command !== 'sample' || !url) {
    console.error('Usage: node colours.mjs sample <url> [--name "Company"]');
    process.exit(1);
  }
  try {
    const html = await get(url);
    const sheets = stylesheetUrls(html, url).slice(0, 10);
    const texts = [html];
    for (const sheet of sheets) {
      try { texts.push(await get(sheet)); } catch (err) { console.error(`  (skipped ${sheet}: ${err.message})`); }
    }
    const { chromatic, neutral } = rankColours(texts);
    const company = name ?? new URL(url).hostname;
    const date = new Date().toISOString().slice(0, 10);
    console.log(`${company}: ${sheets.length} stylesheet(s), ${chromatic.length} chromatic and ${neutral.length} neutral colours`);
    console.log('| Company | Colour | OKLCH | Seen | Source |');
    console.log('|---|---|---|---|---|');
    for (const c of [...chromatic.slice(0, 6), ...neutral.slice(0, 2)]) {
      console.log(`| ${company} | ${c.literal} | ${formatOklch(c.lab)} | ${c.count}× | ${url} ${date} |`);
    }
    if (!chromatic.length) console.log('(no chromatic colours found: the brand colour may be in images or loaded by script; check a screenshot)');
  } catch (err) {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  }
}
