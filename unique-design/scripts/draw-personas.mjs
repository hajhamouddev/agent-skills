#!/usr/bin/env node
// Usage: node draw-personas.mjs <concept.md> [--seed N] [--write] [--exclude-drawn]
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

const DRAW_LINE = /^Persona draw \((.*?)\): (.*)$/;

export function drawnRoles(text) {
  const drawn = new Set();
  for (const line of text.split(/\r?\n/)) {
    const m = DRAW_LINE.exec(line);
    if (!m) continue;
    for (const part of m[2].split('; ')) {
      const persona = part.split(' → ')[1];
      if (persona) drawn.add(persona.trim());
    }
  }
  return drawn;
}

export function draw(roles, rand, exclude = new Set()) {
  if (roles.length < 6) throw new Error(`need at least 6 distinct roles in §1 Roles, found ${roles.length}`);
  const excluded = new Set([...exclude].map((r) => r.toLowerCase()));
  const pool = roles.filter((r) => !excluded.has(r.toLowerCase()));
  if (pool.length < 3) throw new Error(`only ${pool.length} roles not yet drawn; add roles to §1 Roles`);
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
    console.error('Usage: node draw-personas.mjs <concept.md> [--seed N] [--write] [--exclude-drawn]');
    process.exit(1);
  }
  try {
    const text = readFileSync(file, 'utf8');
    const earlier = drawnRoles(text);
    const exclude = args.includes('--exclude-drawn') ? earlier : new Set();
    const result = draw(readRoles(text), seed === null ? (n) => randomInt(n) : seeded(seed), exclude);
    if (args.includes('--write')) {
      const round = text.split(/\r?\n/).filter((l) => DRAW_LINE.test(l)).length + 1;
      const label = `round ${round}, ${new Date().toISOString().slice(0, 10)}, seed ${seed ?? 'random'}`;
      writeFileSync(file, recordDraw(text, result, label));
    }
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  }
}
