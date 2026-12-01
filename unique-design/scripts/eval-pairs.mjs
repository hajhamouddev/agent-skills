#!/usr/bin/env node
// Usage: node eval-pairs.mjs <pairs.json> <out-dir> [--width 1440] [--seed N] [--settle ms]
//        node eval-pairs.mjs --score <out-dir> <owner-votes.json> [--judge <judge-votes.json>]
//        node eval-pairs.mjs --vote-page <out-dir>   (rewrite vote.html only; boards and key untouched)
// A blind quality eval (references/quality-eval.md). pairs.json: [{ "name": "charity", "A": "<page or URL>",
// "B": "<page or URL>" }, …]: A and B are two built pages for the same brief (skill before vs after a change,
// with vs without the skill), or a built page vs a studied reference. For each pair it writes
// <out>/<name>/board-NN.png and detail-NN.png with A and B shown as X and Y in a random order, the key in
// <out>/.key.json, and <out>/vote.html: open it in a browser, vote on every pair, and save the votes file it
// offers. Per pair the owner writes strong and weak parts of each side, may pick per axis, and gives one
// overall pick (the eval's result; the axes and notes say where and why). --score maps the votes to arms through the key and prints wins, ties and an exact sign test; with
// --judge it also prints how often an AI judge picked the same arm as the owner.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { isMain } from './lib/concept.mjs';
import { chromeEnv, findChrome } from './shoot.mjs';
import { session } from './motion.mjs';
import { frames, board } from './compare.mjs';
import { pairs as matchFrames, assign } from './lib/compare.mjs';
import { score, agreement, scoreAxes, notesByArm } from './lib/evalstats.mjs';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// The axes the owner may judge per pair (the quality bar's, without motion: stills can't show it).
const VOTE_AXES = [['type', 'Type'], ['spacing', 'Spacing and alignment'], ['hierarchy', 'Hierarchy'], ['assets', 'Images, drawings, icons'], ['colour', 'Colour'], ['copy', 'Copy']];

function votePage(names, counts) {
  const radios = (name, cls = '') => ['X', 'tie', 'Y'].map((p) => `<label${cls}><input type="radio" name="${esc(name)}" value="${p}"> ${p === 'tie' ? "Can't separate" : p}</label>`).join('');
  const sections = names.map((n, i) => `<section data-pair="${esc(n)}"><h2>Pair ${i + 1} of ${names.length}</h2>
  <p class="hint">Look at every board, then the details (real size).</p>
  ${Array.from({ length: counts[i] }, (_, k) => `<img loading="lazy" src="${esc(n)}/board-${String(k + 1).padStart(2, '0')}.png" alt="">`).join('')}
  <details><summary>Details at real size</summary>${Array.from({ length: counts[i] }, (_, k) => `<img loading="lazy" src="${esc(n)}/detail-${String(k + 1).padStart(2, '0')}.png" alt="">`).join('')}</details>
  <fieldset><legend>Strong and weak parts</legend><div class="notes">${['X', 'Y'].map((side) => ['strong', 'weak'].map((kind) => `<label class="note">${side}: ${kind}<textarea rows="2" data-note="${side}.${kind}"></textarea></label>`).join('')).join('')}</div></fieldset>
  <fieldset><legend>By axis (leave a row blank if you have no view)</legend><table>${VOTE_AXES.map(([a, label]) => `<tr><th scope="row">${label}</th><td>${radios(`${n}::${a}`)}</td></tr>`).join('')}</table><p class="hint">Motion isn't asked: stills can't show it.</p></fieldset>
  <fieldset><legend>Overall: every page has strong and weak parts. As each stands today, which would you rather hand to a client?</legend>${radios(n)}
  <label class="why">In a few words <input type="text" name="${esc(n)}-why"></label></fieldset></section>`).join('\n');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Blind quality eval</title>
<style>:root{color-scheme:light dark;--bg:#f4f3ef;--ink:#1b1b1b;--line:#0002}@media (prefers-color-scheme:dark){:root{--bg:#161616;--ink:#eee;--line:#fff3}}
body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.5 system-ui,sans-serif;padding:24px;max-width:1500px;margin-inline:auto}
section{border-block-end:1px solid var(--line);padding-block:24px}img{display:block;max-width:100%;margin-block:8px}
fieldset{border:1px solid var(--line);padding:12px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin-block:12px}label{display:inline-flex;gap:6px;align-items:center;min-height:44px}
legend{font-weight:600}table{border-collapse:collapse}th{text-align:start;font-weight:400;padding-inline-end:24px}td label{margin-inline-end:16px}
.notes{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;flex:1}.note{display:grid;align-items:start}.note textarea{font:inherit;padding:6px}
.why{flex:1 1 320px}.why input{flex:1;font:inherit;padding:6px}button{font:inherit;padding:10px 18px;min-height:44px}.hint{margin:0}</style></head>
<body><h1>Blind quality eval</h1><p>${names.length} ${names.length === 1 ? 'pair' : 'pairs'}. X and Y are shuffled per pair; nothing tells you which is which. Your votes stay in this browser until you save them.</p>
${sections}
<p><button type="button" id="save">Save my votes</button> <span id="state" role="status"></span></p>
<script>
const KEY = 'quality-eval-votes:' + location.pathname;
const AXES = ${JSON.stringify(VOTE_AXES.map(([a]) => a))};
const q = (sel) => document.querySelector(sel);
const checked = (name) => { const c = q('input[name="' + CSS.escape(name) + '"]:checked'); return c ? c.value : ''; };
const form = () => [...document.querySelectorAll('section[data-pair]')].map((s) => {
  const n = s.dataset.pair, note = (k) => s.querySelector('[data-note="' + k + '"]').value;
  return { pair: n, pick: checked(n) || null, why: q('input[name="' + CSS.escape(n + '-why') + '"]').value,
    axes: Object.fromEntries(AXES.map((a) => [a, checked(n + '::' + a)])),
    notes: { X: { strong: note('X.strong'), weak: note('X.weak') }, Y: { strong: note('Y.strong'), weak: note('Y.weak') } } };
});
const tick = (name, v) => { if (!v) return; const r = q('input[name="' + CSS.escape(name) + '"][value="' + v + '"]'); if (r) r.checked = true; };
try { for (const v of JSON.parse(localStorage.getItem(KEY) || '[]')) {
  const s = q('section[data-pair="' + CSS.escape(v.pair) + '"]'); if (!s) continue;
  tick(v.pair, v.pick); for (const a of AXES) tick(v.pair + '::' + a, v.axes && v.axes[a]);
  const w = q('input[name="' + CSS.escape(v.pair + '-why') + '"]'); if (w) w.value = v.why || '';
  for (const side of ['X', 'Y']) for (const kind of ['strong', 'weak']) s.querySelector('[data-note="' + side + '.' + kind + '"]').value = (v.notes && v.notes[side] && v.notes[side][kind]) || '';
} } catch {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(form())); } catch {} };
document.addEventListener('change', keep); document.addEventListener('input', keep);
document.getElementById('save').addEventListener('click', () => {
  const votes = form(); const missing = votes.filter((v) => !v.pick).length;
  const blob = new Blob([JSON.stringify(votes, null, 1)], { type: 'application/json' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'owner-votes.json' }); a.click();
  document.getElementById('state').textContent = missing ? missing + ' pair(s) still without an overall pick; saved anyway.' : 'Saved owner-votes.json.';
});
</script></body></html>`;
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : undefined; };
  if (args[0] === '--score') {
    const [dir, votesFile] = [args[1], args[2]];
    if (!dir || !votesFile || !existsSync(join(dir, '.key.json'))) { console.error('✗ Usage: node eval-pairs.mjs --score <out-dir> <owner-votes.json> [--judge <judge-votes.json>]'); process.exit(1); }
    const key = JSON.parse(readFileSync(join(dir, '.key.json'), 'utf8'));
    const owner = JSON.parse(readFileSync(votesFile, 'utf8'));
    const r = score(owner, key);
    console.log(`owner: A ${r.A} · B ${r.B} · ties ${r.ties} · two-sided sign test p = ${r.p.toFixed(3)}${r.p < 0.05 ? '' : ' (not significant: with this many pairs, chance can explain the split)'}`);
    for (const v of owner) if (v.why) console.log(`  ${v.pair}: ${v.pick === 'tie' || !v.pick ? 'tie' : key[v.pair][v.pick]} — "${v.why}"`);
    const ax = scoreAxes(owner, key);
    if (Object.keys(ax).length) {
      console.log('by axis (where the arms differ; several axes at once, so read a lone small p with care):');
      for (const [a, r] of Object.entries(ax)) console.log(`  ${a}: A ${r.A} · B ${r.B} · ties ${r.ties} (judged on ${r.judged}) p = ${r.p.toFixed(3)}`);
    }
    const notes = notesByArm(owner, key);
    for (const [pair, arms] of Object.entries(notes)) for (const arm of ['A', 'B']) {
      const { strong, weak } = arms[arm] || {};
      if (strong) console.log(`  ${pair} ${arm} strong: "${strong}"`);
      if (weak) console.log(`  ${pair} ${arm} weak: "${weak}"`);
    }
    if (opt('--judge')) {
      const judge = JSON.parse(readFileSync(opt('--judge'), 'utf8'));
      const j = score(judge, key), a = agreement(owner, judge, key);
      console.log(`judge: A ${j.A} · B ${j.B} · ties ${j.ties}; agreed with the owner on ${a.agree} of ${a.of} decided pairs`);
    }
    process.exit(0);
  }
  if (args[0] === '--vote-page') {
    // Rewrites vote.html for an existing run from its boards and key, without reshooting or reshuffling.
    const dir = args[1];
    if (!dir || !existsSync(join(dir, '.key.json'))) { console.error('✗ Usage: node eval-pairs.mjs --vote-page <out-dir>'); process.exit(1); }
    const names = Object.keys(JSON.parse(readFileSync(join(dir, '.key.json'), 'utf8')));
    const counts = names.map((n) => readdirSync(join(dir, n)).filter((f) => /^board-\d+\.png$/.test(f)).length);
    writeFileSync(join(dir, 'vote.html'), votePage(names, counts));
    console.log(`wrote ${join(resolve(dir), 'vote.html')}`);
    process.exit(0);
  }
  const [pairsFile, outDir] = args.filter((a, i) => !a.startsWith('--') && !['--width', '--seed', '--settle'].includes(args[i - 1]));
  if (!pairsFile || !outDir || !existsSync(pairsFile)) { console.error('Usage: node eval-pairs.mjs <pairs.json> <out-dir> [--width 1440] [--seed N] [--settle ms]'); process.exit(1); }
  const list = JSON.parse(readFileSync(pairsFile, 'utf8'));
  const base = dirname(resolve(pairsFile));
  const toUrl = (p) => (/^https?:\/\//.test(p) ? p : pathToFileURL(resolve(base, p)).href);
  const chrome = findChrome(process.env);
  if (!chrome) { console.error('✗ Chrome not found (set CHROME_BIN)'); process.exit(1); }
  const width = Number(opt('--width') ?? 1440), height = width < 600 ? 844 : 900;
  let seed = Number(opt('--seed') ?? Date.now());
  mkdirSync(outDir, { recursive: true });
  const profile = mkdtempSync(join(tmpdir(), 'unique-design-motion-'));
  const s = session(chrome, chromeEnv(process.env, homedir()), profile, width);
  const key = {}, counts = [];
  try {
    await s.open(width, height);
    // Each page is captured in a browser of its own: twelve WebGL pages in one tab interfere (contexts and GPU
    // memory carry over), and a page's first frame can come out wrong. Boards are drawn in the shared session.
    const settle = Number(opt('--settle') ?? 0);
    const capture = async (url) => {
      const dir = mkdtempSync(join(tmpdir(), 'unique-design-motion-'));
      const own = session(chrome, chromeEnv(process.env, homedir()), dir, width);
      try { await own.open(width, height); return await frames(own, url, width, height, { settle }); }
      finally { await own.close(); rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); }
    };
    for (const p of list) {
      const a = await capture(toUrl(p.A)), b = await capture(toUrl(p.B));
      const k = assign(seed++); // X/Y per pair, independent of the others
      const shown = { X: k.X === 'ours' ? 'A' : 'B', Y: k.X === 'ours' ? 'B' : 'A' };
      key[p.name] = shown;
      mkdirSync(join(outDir, p.name), { recursive: true });
      let n = 0;
      for (const [ia, ib] of matchFrames(a.length, b.length)) {
        n++;
        const tag = String(n).padStart(2, '0');
        const pick = (arm) => (arm === 'A' ? (ia == null ? null : a[ia]) : (ib == null ? null : b[ib]));
        await board(s, pick(shown.X), pick(shown.Y), join(outDir, p.name, `board-${tag}.png`), width);
        await board(s, pick(shown.X), pick(shown.Y), join(outDir, p.name, `detail-${tag}.png`), width, true);
        await s.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
      }
      counts.push(n);
      console.log(`${p.name}: ${n} boards`);
    }
    writeFileSync(join(outDir, '.key.json'), JSON.stringify(key, null, 1));
    writeFileSync(join(outDir, 'vote.html'), votePage(list.map((p) => p.name), counts));
    console.log(`open ${join(resolve(outDir), 'vote.html')} in a browser and vote; the key is ${join(outDir, '.key.json')} (don't open it before voting)`);
  } catch (err) {
    console.error(`✗ ${err.message}`);
    await s.close(); rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    process.exit(1);
  }
  await s.close(); rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
