#!/usr/bin/env node
// Usage: node compare.mjs <ours.html|url> <reference-url> <out-dir> --axes <axes the reference sets the bar for> [--width 1440] [--seed N] [--max-frames 12]
//        node compare.mjs --reconcile <out-dir>
// Builds the boards for a blinded craft comparison (references/quality-bar.md): both pages as a visitor
// sees them, one viewport frame every half screen, paired side by side at the same scale as X | Y. Both
// pages get the same number of frames (ours, at most --max-frames), each spread over its whole page; blank
// reference frames (dark scroll scenes, films that didn't load) are skipped and reported. A long reference
// takes one to three minutes: run it with a long timeout or in the background.
// <out-dir>/first and <out-dir>/swapped hold one order each: board-NN.png (overview) and detail-NN.png (the
// middle at 1:1); which side is ours is in <out-dir>/.key.json, outside both. After the critics write
// first/verdicts-first.md and swapped/verdicts-swapped.md,
// --reconcile prints the verdicts that hold in both orders (a disagreement is a tie: position bias).
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { isMain, parseTable } from './lib/concept.mjs';
import { chromeEnv, findChrome } from './shoot.mjs';
import { session } from './motion.mjs';
import { stopPositions, FIND_SCROLLER } from './lib/motion.mjs';
import { pairs, assign, reconcile, AXES, judgedAxes, readPng, inkShare, spread, choose, BLANK_INK } from './lib/compare.mjs';

// The centre of the visible block with the most text in the viewport (for the 1:1 detail crop), or the
// viewport centre when there is no text.
const TEXT_FOCUS = `(() => {
  let best = null, most = 0;
  for (const el of document.querySelectorAll('h1,h2,h3,h4,p,li,blockquote,figcaption,dd,td,label,button,a')) {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight || r.width < 20) continue;
    let op = 1; for (let x = el; x; x = x.parentElement) op *= parseFloat(getComputedStyle(x).opacity || 1);
    if (op < 0.3) continue;
    const n = el.textContent.trim().length;
    if (n > most) { most = n; best = r; }
  }
  return best ? { x: best.x + best.width / 2, y: best.y + best.height / 2 } : { x: innerWidth / 2, y: innerHeight / 2 };
})()`;

// Media in view that hasn't loaded yet: videos without a frame, images still coming, fonts still loading.
const MEDIA_PENDING = `(() => {
  const seen = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 2 && r.height > 2; };
  const v = [...document.querySelectorAll('video')].filter((el) => seen(el) && el.readyState < 2 && el.networkState !== 3 && el.preload !== 'none').length;
  const i = [...document.querySelectorAll('img')].filter((el) => seen(el) && !el.complete).length;
  return v + i + (document.fonts && document.fonts.status !== 'loaded' ? 1 : 0);
})()`;
const MEDIA_WAIT_MS = 4000;

// One viewport frame every half screen (at most `limit`, spread over the whole page), each with its
// text focus for the detail crop and its share of ink (blank or not). need: when fewer than this many
// frames have ink, go back for the positions the spread skipped. log: progress lines for long pages.
export async function frames(s, url, width, height, { limit = Infinity, need = 0, settle = 0, log = () => {} } = {}) {
  await s.go(url);
  // A page that fades its scene in (a poster cross-fade, an intro veil) needs time before the first frame.
  if (settle) await s.sleep(settle);
  const sc = await s.evaluate(FIND_SCROLLER);
  const all = stopPositions(sc.height, sc.view), stops = spread(all, limit);
  log(`${stops.length} frames${stops.length < all.length ? ` (of ${all.length}, spread over the page)` : ''}`);
  const out = [];
  let pending = 0;
  const capture = async (y) => {
    await s.evaluate(`window.__sc.scrollTop = ${y}`); await s.sleep(700);
    // Lazy media starts loading when it scrolls into view; give it a moment, then judge what is there.
    for (const t = Date.now(); (await s.evaluate(MEDIA_PENDING)) > 0;) { if (Date.now() - t > MEDIA_WAIT_MS) { pending++; break; } await s.sleep(250); }
    const focus = await s.evaluate(TEXT_FOCUS);
    const png = await s.shot();
    png.focus = focus;
    png.y = y;
    try { png.ink = inkShare(readPng(png)); } catch { png.ink = 1; }
    png.blank = png.ink < BLANK_INK;
    out.push(png);
    if (out.length % 10 === 0) log(`${out.length} frames captured`);
  };
  for (const y of stops) await capture(y);
  const inked = () => out.filter((f) => !f.blank).length;
  if (inked() < need) {
    const rest = all.filter((y) => !stops.includes(y));
    log(`only ${inked()} of ${out.length} frames have something to judge; looking between them (${rest.length} more positions)`);
    for (const y of spread(rest, limit * 2)) { if (inked() >= need) break; await capture(y); }
    out.sort((p, q) => p.y - q.y);
  }
  if (pending) log(`media still loading after ${MEDIA_WAIT_MS / 1000} s on ${pending} frame(s) (a slow network?); captured as it stood`);
  return out;
}

// overview: each frame whole, side by side (desktop frames at half size, phone frames at full size).
// detail: the middle of each frame at 1:1, so type and spacing are judged at their real size.
export async function board(s, left, right, file, width, detail = false) {
  const half = detail ? Math.min(width, 700) : width < 600 ? width : Math.round(width / 2);
  const pos = (b) => {
    if (!detail || !b.focus) return '';
    const vw = width, vh = width < 600 ? 844 : 900;
    const x = Math.round(Math.min(0, Math.max(-(vw - half), -(b.focus.x - half / 2))));
    const y = Math.round(Math.min(0, Math.max(-(vh - 440), -(b.focus.y - 220))));
    return ` style="object-position:${x}px ${y}px"`;
  };
  const cell = (b) => (b ? `<img${pos(b)} src="data:image/png;base64,${b.toString('base64')}">` : '<div class="none">end of page</div>');
  const img = detail ? `img{display:block;width:${half}px;height:440px;object-fit:none;object-position:center}` : 'img{display:block;width:100%}';
  const html = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:#222;font:600 14px system-ui;color:#eee}
  .g{display:grid;grid-template-columns:${half}px ${half}px;gap:8px;padding:8px}h2{margin:0 0 4px;font-size:14px}${img}
  .none{aspect-ratio:16/10;display:grid;place-items:center;background:#333;color:#999}</style>
  <div class=g><div><h2>X</h2>${cell(left)}</div><div><h2>Y</h2>${cell(right)}</div></div>`;
  const page = join(tmpdir(), `compare-board-${process.pid}.html`);
  writeFileSync(page, html);
  await s.send('Emulation.setDeviceMetricsOverride', { width: half * 2 + 24, height: 100, deviceScaleFactor: 1, mobile: false });
  await s.send('Page.navigate', { url: pathToFileURL(page).href });
  await s.sleep(500);
  const h = await s.evaluate('document.documentElement.scrollHeight');
  const { data } = await s.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: half * 2 + 24, height: h, scale: 1 } });
  writeFileSync(file, Buffer.from(data, 'base64'));
  rmSync(page, { force: true });
}

function reconcileDir(dir) {
  const key = JSON.parse(readFileSync(join(dir, '.key.json'), 'utf8'));
  const read = (f) => {
    const t = parseTable(readFileSync(join(dir, f), 'utf8').split(/\r?\n/));
    return new Map(t.rows.map((r) => [r.Axis.trim().toLowerCase(), r]));
  };
  const at = (sub, f) => (existsSync(join(dir, sub, f)) ? join(sub, f) : f);
  const first = read(at('first', 'verdicts-first.md')), swapped = read(at('swapped', 'verdicts-swapped.md'));
  const judged = key.axes ?? AXES;
  const lines = ['| Axis | Holds in both orders | Our page lacks (first order) | Our page lacks (swapped order) |', '|---|---|---|---|'];
  for (const axis of AXES) {
    const a = first.get(axis), b = swapped.get(axis);
    if (!a || !b) { lines.push(`| ${axis} | missing | | |`); continue; }
    if (!judged.includes(axis)) { lines.push(`| ${axis} | not judged (this reference doesn't set the bar for ${axis}) | | |`); continue; }
    const verdict = reconcile(a.Pick.trim(), b.Pick.trim(), key);
    const lacks = (r) => (r['Weaker side lacks'] ?? '').trim();
    // In the first order the weaker side is ours when ours lost; report the critic's words only for our losses.
    const ourLoss1 = (a.Pick.trim() === 'X' ? key.Y : a.Pick.trim() === 'Y' ? key.X : '') === 'ours';
    const ourLoss2 = (b.Pick.trim() === 'X' ? key.X : b.Pick.trim() === 'Y' ? key.Y : '') === 'ours';
    lines.push(`| ${axis} | ${verdict === 'ref' ? 'reference stronger' : verdict === 'ours' ? 'ours stronger' : 'tie'} | ${ourLoss1 ? lacks(a) : ''} | ${ourLoss2 ? lacks(b) : ''} |`);
  }
  return lines.join('\n');
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args[0] === '--reconcile') {
    if (!args[1] || !existsSync(join(args[1], '.key.json'))) { console.error('✗ Usage: node compare.mjs --reconcile <out-dir> (with .key.json, verdicts-first.md, verdicts-swapped.md)'); process.exit(1); }
    console.log(reconcileDir(args[1]));
    process.exit(0);
  }
  const opt = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : undefined; };
  const [ours, ref, outDir] = args.filter((a, i) => !a.startsWith('--') && !['--width', '--seed', '--axes', '--max-frames'].includes(args[i - 1]));
  let axes;
  try { axes = judgedAxes(opt('--axes')); } catch (err) { console.error(`✗ ${err.message}`); process.exit(1); }
  if (!opt('--axes')) console.error('note: no --axes given, so every axis is judged; name the axes this reference really sets the bar for (references/quality-bar.md)');
  if (!ours || !ref || !outDir) { console.error('Usage: node compare.mjs <ours.html|url> <reference-url> <out-dir> --axes <axis,axis> [--width 1440] [--seed N] [--max-frames 12]'); process.exit(1); }
  const toUrl = (p) => (/^https?:\/\//.test(p) ? p : existsSync(p) ? pathToFileURL(resolve(p)).href : null);
  const [oursUrl, refUrl] = [toUrl(ours), toUrl(ref)];
  if (!oursUrl || !refUrl) { console.error(`✗ page not found: ${!oursUrl ? ours : ref}`); process.exit(1); }
  const chrome = findChrome(process.env);
  if (!chrome) { console.error('✗ Chrome not found (set CHROME_BIN)'); process.exit(1); }
  const width = Number(opt('--width') ?? 1440), height = width < 600 ? 844 : 900;
  const seed = Number(opt('--seed') ?? Date.now());
  const max = Number(opt('--max-frames') ?? 12);
  if (!(max >= 1)) { console.error('✗ --max-frames takes a number of frames, 1 or more'); process.exit(1); }
  for (const order of ['first', 'swapped']) mkdirSync(join(outDir, order), { recursive: true });
  const profile = mkdtempSync(join(tmpdir(), 'unique-design-motion-'));
  const s = session(chrome, chromeEnv(process.env, homedir()), profile, width);
  try {
    await s.open(width, height);
    const log = (who) => (m) => console.error(`${who}: ${m}`);
    const mineAll = await frames(s, oursUrl, width, height, { limit: max, log: log('ours') });
    // The reference is captured more densely than it is shown, so blank frames can be skipped.
    const theirsAll = await frames(s, refUrl, width, height, { limit: max * 3, need: mineAll.length, log: log('reference') });
    const pick = choose(mineAll.length, theirsAll.map((f) => f.blank), max);
    const mine = pick.ours.map((i) => mineAll[i]), theirs = pick.ref.map((i) => theirsAll[i]);
    if (pick.blank) console.error(`reference: ${pick.blank} blank ${pick.blank === 1 ? 'frame' : 'frames'} skipped (dark scroll scenes, media that didn't load, text faded out); ${theirsAll.length - pick.blank} usable`);
    if (theirsAll.length - pick.blank < pick.ours.length) console.error(`note: the reference has fewer usable frames (${theirsAll.length - pick.blank}) than our page (${pick.ours.length}); the rest of our frames meet "end of page". If most of it captured blank, it may need a real visitor's scrolling or a faster network: check its boards before trusting the verdicts, or choose another reference`);
    const ourBlank = mine.filter((f) => f.blank).length;
    if (ourBlank) console.error(`ours: ${ourBlank} blank ${ourBlank === 1 ? 'frame' : 'frames'} kept on the boards: a visitor sees them too (shoot.mjs --audit names the gaps)`);
    const key = assign(seed);
    const side = (who, i) => (i == null ? null : who === 'ours' ? mine[i] : theirs[i]);
    let n = 0;
    const all = pairs(mine.length, theirs.length);
    for (const [o, r] of all) {
      n++;
      const at = (who) => (who === 'ours' ? o : r);
      const tag = String(n).padStart(2, '0');
      // Each order in its own folder; the key stays one level up, out of every critic's folder.
      for (const [order, a, b] of [['first', key.X, key.Y], ['swapped', key.Y, key.X]]) {
        await board(s, side(a, at(a)), side(b, at(b)), join(outDir, order, `board-${tag}.png`), width);
        await board(s, side(a, at(a)), side(b, at(b)), join(outDir, order, `detail-${tag}.png`), width, true);
      }
      await s.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
      if (n % 5 === 0) console.error(`boards: ${n}/${all.length}`);
    }
    const frameYs = { ours: mine.map((f) => f.y), ref: theirs.map((f) => f.y) };
    writeFileSync(join(outDir, '.key.json'), JSON.stringify({ ...key, ours: oursUrl, ref: refUrl, seed, width, axes, frames: frameYs }, null, 1));
    console.log(`${n} pairs in ${outDir}/first and ${outDir}/swapped (board-NN.png overview, detail-NN.png at 1:1); the key is ${outDir}/.key.json (never in a critic's folder)`);
  } catch (err) {
    console.error(`✗ ${err.message}`);
    await s.close(); rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    process.exit(1);
  }
  await s.close(); rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
