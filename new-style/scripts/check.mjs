#!/usr/bin/env node
// Lucy new style checker: forbidden colours/effects/brand copies + token contrast. Usage: check.mjs [--self-test] <files|folders>
import { readFileSync, statSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';
const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4)); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => p - q); return (y + .05) / (x + .05); };
const RULES = [
  [/#(16325C|0F2445|2F5AA0|B8843B|D4A153|E0AE5F|644196|C4513D|CC9A55)\b/i, 'colour outside the palette (navy / champagne / plum / coral)'],
  [/background-clip:\s*text/i, 'gradient or clipped-background text'],
  [/Google Sans|fonts\.googleapis|fonts\.gstatic/i, 'third-party font'],
  [/getContext\(\s*['"]webgl|from ['"]three['"]|THREE\./, 'WebGL / 3D'],
  [/mix-blend-mode/i, 'blend mode (contrast cannot be guaranteed)'],
  [/\b(stitch|labs)\.google|Google Labs|CineSwipe|Neon Dreams/i, 'reference brand or copy'],
  [/^\s*\.(num|copy|tag|dot|card)\s*\{/m, 'bare generic class (leaks globally; scope it to a component)', /\.css$/],
];
export const scan = (text, name = '') => RULES.filter(([re, , only]) => (!only || only.test(name)) && re.test(text)).map(([re, why]) => ({ why, line: text.slice(0, text.search(re)).split('\n').length }));
export const tokens = (css) => [...css.matchAll(/(:root[^{]*)\{([^}]*)\}/g)].map(([, sel, body]) => [sel.trim(), Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2]]))]);
export const pairs = (t) => [['ink', 'bg'], ['ink', 'card'], ['ink-2', 'bg'], ['ink-2', 'card'], ['ink-2', 'sunk'], ['acc', 'bg'], ['acc', 'card'], ['on-acc', 'acc'], ['on-acc', 'acc-hover'], ['bad', 'bg'], ...(t['shape-ink'] ? ['mint', 'saffron', 'terracotta', 'blush'].map((s) => ['shape-ink', 'sh-' + s]) : [])].filter(([a, b]) => t[a] && t[b]).map(([a, b]) => [a, b, contrast(t[a], t[b])]);
const walk = (p) => (statSync(p).isDirectory() ? readdirSync(p).filter((n) => !['node_modules', 'dist', '.git'].includes(n)).flatMap((n) => walk(join(p, n))) : [p]);
let bad = 0; const args = process.argv.slice(2), self = args[0] === '--self-test';
for (const [sel, t] of tokens(readFileSync(new URL('../references/tokens.css', import.meta.url), 'utf8'))) for (const [a, b, c] of pairs(t)) if (c < 4.5) { bad++; console.log(`tokens ${sel}: ${a} on ${b} = ${c.toFixed(2)} (< 4.5)`); }
if (self) {
  const { strict: A } = await import('node:assert');
  A.equal(scan('a{color:#16325c}').length, 1); A.equal(scan('a{color:#17513A}').length, 0); A.equal(scan('.num { width: 36px }', 'x.css').length, 1); A.equal(scan('.task .num { width: 36px }', 'x.css').length, 0); A.equal(scan('h1{-webkit-background-clip: text}').length, 1); A.ok(Math.abs(contrast('#000000', '#FFFFFF') - 21) < .01);
  console.log('self-test ok');
} else for (const f of args.flatMap(walk).filter((f) => ['.css', '.html', '.astro', '.js', '.mjs', '.ts', '.svg'].includes(extname(f)))) for (const { why, line } of scan(readFileSync(f, 'utf8'), f)) { bad++; console.log(`${f}:${line} ${why}`); }
console.log(bad ? `${bad} problem(s)` : 'clean'); process.exit(bad ? 1 : 0);
