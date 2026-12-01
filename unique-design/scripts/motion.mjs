#!/usr/bin/env node
// Usage: node motion.mjs <file.html|url> <out-dir> [--width 1440|390] [--hover "<sel>,<sel>"] [--focus "<sel>"]
// Watches a page move, so motion is judged from what a visitor sees, not from stills or source alone.
// - Inventory: every running animation and declared transition (document.getAnimations, computed style),
//   judged by lib/motion.mjs: endless loops, UI transitions over 300 ms, ease-in, layout properties,
//   transition: all, a script drawing frames while the page is idle, anything still moving under
//   prefers-reduced-motion. Findings print as ✗ lines; exit 1 if there are any.
// - <name>-stops-<w>.png: viewport frames every half screen down the page, one labelled sheet (a pinned
//   scroll story as the visitor sees it, which a full-page capture can't show).
// - <name>-hover-<n>-<w>.png / -focus-: the element's transition captured in slow motion (the document
//   timeline at 1/4 speed), frames 25 ms apart in animation time for as long as its longest transition
//   (16 to 40 frames), one strip. Read the sheets and strips.
// - motion.json: the raw records.
// Same Chrome discovery and fontconfig guard as shoot.mjs. No dependencies.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { isMain } from './lib/concept.mjs';
import { chromeEnv, fullArgs, findChrome, WEBGL_RENDERER } from './shoot.mjs';
import { judgeMotion, stopPositions, RAF_COUNTER, COLLECT_MOTION, FIND_SCROLLER } from './lib/motion.mjs';

const RATE = 0.25, STRIP_FRAMES = 16, FRAME_GAP_MS = 100;

// Headless Chrome reports hover: none and pointer: none, and setEmulatedMedia ignores both features. Blink's
// settings set the device the width stands for, so hover styles written inside @media (hover: hover) and
// (pointer: fine) apply at desktop widths and not on phones. (Blink enums: hover none=1, hover=2;
// pointer coarse=2, fine=4.)
function deviceArgs(width) {
  return width >= 600
    ? ['--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4']
    : ['--blink-settings=primaryHoverType=1,availableHoverTypes=1,primaryPointerType=2,availablePointerTypes=2'];
}

export function session(chrome, env, profile, width) {
  const args = fullArgs(profile);
  const child = spawn(chrome, [...args.slice(0, -1), ...deviceArgs(width), args.at(-1)], { env, stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] });
  const [to, from] = [child.stdio[3], child.stdio[4]];
  let id = 1, buffer = '';
  const waiting = new Map(), events = [];
  from.on('data', (chunk) => {
    buffer += chunk;
    let end;
    while ((end = buffer.indexOf('\0')) >= 0) {
      const msg = JSON.parse(buffer.slice(0, end));
      buffer = buffer.slice(end + 1);
      if (msg.id && waiting.has(msg.id)) { const { ok, fail } = waiting.get(msg.id); waiting.delete(msg.id); msg.error ? fail(new Error(msg.error.message)) : ok(msg.result); }
      else if (msg.method) events.push(msg);
    }
  });
  let sid;
  const send = (method, params = {}) => new Promise((ok, fail) => {
    const n = id++;
    const timer = setTimeout(() => { waiting.delete(n); fail(new Error(`${method} got no answer in 20 s`)); }, 20000);
    waiting.set(n, { ok: (v) => { clearTimeout(timer); ok(v); }, fail: (e) => { clearTimeout(timer); fail(e); } });
    to.write(JSON.stringify({ id: n, method, params, ...(sid && { sessionId: sid }) }) + '\0');
  });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (pred, ms = 20000) => { const t = Date.now(); while (!events.some(pred)) { if (Date.now() - t > ms) throw new Error('timed out waiting for the page'); await sleep(50); } };
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
  return {
    child, send, sleep, evaluate,
    width: 0,
    async open(width, height) {
      this.width = width;
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      sid = (await send('Target.attachToTarget', { targetId, flatten: true })).sessionId;
      await send('Page.enable');
      await send('Animation.enable');
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
      await send('Page.addScriptToEvaluateOnNewDocument', { source: RAF_COUNTER });
    },
    async go(url, reduced = false) {
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] });
      events.length = 0;
      // An unreachable page (offline, a VPN blocking the host, a typo) answers at once with an error;
      // say so instead of waiting for a load that will never come.
      const nav = await send('Page.navigate', { url });
      if (nav.errorText) throw new Error(`could not load ${url}: ${nav.errorText}`);
      // A slow third-party request (a web font, an analytics script) can hold the load event back for
      // a long time; once the document is parsed, wait at most 10 s more, then go on and say so.
      await until((e) => e.method === 'Page.domContentEventFired', 30000);
      try { await until((e) => e.method === 'Page.loadEventFired', 10000); }
      catch { if (!this.noted) { console.error('note: the page never finished loading (a slow external request?); judged as it stood after 10 s'); this.noted = true; } }
      await sleep(1500);
    },
    async shot(clip) {
      const { data } = await send('Page.captureScreenshot', { format: 'png', ...(clip && { clip: { ...clip, scale: 1 } }) });
      return Buffer.from(data, 'base64');
    },
    close() { return new Promise((done) => { if (child.exitCode !== null) return done(); child.once('exit', done); child.kill(); }); },
  };
}

// One labelled sheet from frame files, laid out by the browser itself (no image library needed).
async function sheet(s, files, labels, out, columns, cellWidth, width, height) {
  cellWidth = Math.round(cellWidth);
  const html = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:#222;font:12px/1.2 system-ui;color:#eee}
  .g{display:grid;grid-template-columns:repeat(${columns},${cellWidth}px);gap:6px;padding:6px}figure{margin:0}img{display:block;width:100%;outline:1px solid #555}figcaption{padding:3px 2px}</style>
  <div class=g>${files.map((f, i) => `<figure><img src="${basename(f)}"><figcaption>${labels[i]}</figcaption></figure>`).join('')}</div>`;
  const page = join(resolve(out, '..'), `.${basename(out, '.png')}.html`);
  writeFileSync(page, html);
  await s.send('Emulation.setDeviceMetricsOverride', { width: columns * (cellWidth + 6) + 6, height: 600, deviceScaleFactor: 1, mobile: false });
  await s.send('Page.navigate', { url: pathToFileURL(page).href });
  await s.sleep(700);
  const h = await s.evaluate('document.documentElement.scrollHeight');
  const { data } = await s.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: columns * (cellWidth + 6) + 6, height: h, scale: 1 } });
  writeFileSync(out, Buffer.from(data, 'base64'));
  rmSync(page, { force: true });
  await s.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
}

async function strip(s, url, selector, mode, outDir, name, width, height, index) {
  await s.go(url);
  // The element's longest transition (duration + delay, in ms) sets how long the strip runs.
  const box = await s.evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null;
    document.documentElement.style.scrollBehavior = 'auto'; el.scrollIntoView({ block: 'center', behavior: 'instant' });
    const ms = (v) => v.split(',').map((x) => parseFloat(x) * (x.trim().endsWith('ms') ? 1 : 1000));
    const cs = getComputedStyle(el); const d = ms(cs.transitionDuration), l = ms(cs.transitionDelay);
    const longest = Math.max(0, ...d.map((x, i) => x + (l[i % l.length] || 0)));
    const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, sx: scrollX, sy: scrollY, longest }; })()`);
  if (!box) return `--${mode} "${selector}": no element matches`;
  await s.sleep(400);
  // Generous margins: a hover often grows, lifts or casts a shadow beyond the element's rest box.
  const padX = Math.max(32, box.w * 0.4), padY = Math.max(32, box.h * 0.6);
  // Viewport position for the edges, page position for the capture (Page.captureScreenshot clips in page
  // coordinates); whole pixels, or Chrome rejects the metrics.
  const vx = Math.max(0, box.x - padX), vy = Math.max(0, box.y - padY);
  const clip = { x: Math.floor(vx + box.sx), y: Math.floor(vy + box.sy), width: Math.floor(Math.min(width - vx, box.w + padX * 2)), height: Math.floor(Math.min(height - vy, box.h + padY * 2)) };
  if (clip.width < 4 || clip.height < 4) return `--${mode} "${selector}": the element has no visible box to film`;
  const frames = Math.min(40, Math.max(STRIP_FRAMES, Math.ceil((box.longest + 50) / (FRAME_GAP_MS * RATE))));
  await s.send('Animation.setPlaybackRate', { playbackRate: RATE });
  const files = [], labels = [], shots = [];
  const grab = async (label) => { const f = join(outDir, `.${name}-${mode}-${index}-${files.length}.png`); const b = await s.shot(clip); writeFileSync(f, b); files.push(f); labels.push(label); shots.push(b); };
  await grab('rest');
  if (mode === 'hover') await s.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: Math.round(box.x + box.w / 2), y: Math.round(box.y + box.h / 2) });
  else await s.evaluate(`document.querySelector(${JSON.stringify(selector)}).focus({ focusVisible: true })`);
  for (let i = 1; i <= frames; i++) { await s.sleep(FRAME_GAP_MS); await grab(`${Math.round(i * FRAME_GAP_MS * RATE)} ms`); }
  await s.send('Animation.setPlaybackRate', { playbackRate: 1 });
  const out = join(outDir, `${name}-${mode}-${index}-${width}.png`);
  await sheet(s, files, labels, out, 6, Math.min(320, clip.width), width, height);
  for (const f of files) rmSync(f, { force: true });
  console.log(out);
  // Nothing changed between rest and the last frame: the control gives no feedback on hover or focus.
  if (Buffer.compare(shots[0], shots.at(-1)) === 0) return `--${mode} "${selector}": nothing on screen changes on ${mode}; give it a visible ${mode} state`;
  return null;
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (flag) => { const i = args.indexOf(flag); return i >= 0 ? args[i + 1] : undefined; };
  const [target, outDir] = args.filter((a, i) => !a.startsWith('--') && !['--width', '--hover', '--focus'].includes(args[i - 1]));
  if (!target || !outDir) { console.error('Usage: node motion.mjs <file.html|url> <out-dir> [--width 1440|390] [--hover "<sel>,<sel>"] [--focus "<sel>"]'); process.exit(1); }
  const isUrl = /^https?:\/\//.test(target);
  if (!isUrl && !existsSync(target)) { console.error(`✗ page not found: ${resolve(target)}`); process.exit(1); }
  const chrome = findChrome(process.env);
  if (!chrome) { console.error('✗ Chrome not found (set CHROME_BIN)'); process.exit(1); }
  const url = isUrl ? target : pathToFileURL(resolve(target)).href;
  const name = isUrl ? new URL(target).hostname.replace(/\W+/g, '-') : basename(target, extname(target));
  const width = Number(opt('--width') ?? 1440), height = width < 600 ? 844 : 900;
  mkdirSync(outDir, { recursive: true });
  const profile = mkdtempSync(join(tmpdir(), 'unique-design-motion-'));
  const s = session(chrome, chromeEnv(process.env, homedir()), profile, width);
  const problems = [];
  try {
    await s.open(width, height);
    await s.go(url);
    if (await s.evaluate('!!document.querySelector("canvas")')) {
      const gl = await s.evaluate(WEBGL_RENDERER);
      console.error(gl ? `WebGL renderer: ${gl.name}${gl.software ? ' (software: judge correctness, not lighting, post-processing or speed)' : ''}` : 'WebGL renderer: none (the page shows its no-WebGL fallback)');
    }
    // Stops first (they scroll through, so content that reveals on scroll is drawn), then idle and inventory.
    const sc = await s.evaluate(FIND_SCROLLER);
    if (sc.inner) console.error('note: the page scrolls inside a box, not the window; the stop sheet steps through that box');
    const files = [], labels = [];
    for (const y of stopPositions(sc.height, sc.view)) {
      await s.evaluate(`window.__sc.scrollTop = ${y}`); await s.sleep(700);
      const f = join(outDir, `.${name}-stop-${y}.png`); writeFileSync(f, await s.shot()); files.push(f); labels.push(`${y} px`);
    }
    await s.evaluate('window.__sc.scrollTop = 0'); await s.sleep(1000);
    const r0 = await s.evaluate('window.__rafCalls'); await s.sleep(2000);
    const idleFrames = ((await s.evaluate('window.__rafCalls')) - r0) / 2;
    const { running, declared, pauseControl, idleReason } = await s.evaluate(COLLECT_MOTION);
    const fix = (list) => list.map((a) => ({ ...a, iterations: a.iterations === 'Infinity' ? Infinity : a.iterations }));
    // Reduced motion: at rest, and again while each hover / focus target is engaged, because most motion
    // starts on interaction, not on load.
    // Phones have no hover: a hover strip there would only report hover styles that are correctly
    // reserved for devices that can hover. Film focus instead.
    let hovers = (opt('--hover') ?? '').split(',').map((x) => x.trim()).filter(Boolean);
    if (hovers.length && width < 600) { console.error(`note: hover strips skipped at ${width} px (phones have no hover); use --focus, or run --hover at 1440`); hovers = []; }
    const focuses = (opt('--focus') ?? '').split(',').map((x) => x.trim()).filter(Boolean);
    await s.go(url, true);
    const reducedRunning = (await s.evaluate(COLLECT_MOTION)).running;
    for (const [sel, mode] of [...hovers.map((h) => [h, 'hover']), ...focuses.map((f) => [f, 'focus'])]) {
      const at = await s.evaluate(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; document.documentElement.style.scrollBehavior = 'auto'; el.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = el.getBoundingClientRect(); return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) }; })()`);
      if (!at) continue;
      await s.sleep(200);
      if (mode === 'hover') await s.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: at.x, y: at.y });
      else await s.evaluate(`document.querySelector(${JSON.stringify(sel)}).focus({ focusVisible: true })`);
      await s.sleep(60);
      reducedRunning.push(...(await s.evaluate(COLLECT_MOTION)).running);
      await s.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1, y: 1 });
      await s.evaluate('document.activeElement && document.activeElement.blur()');
    }
    problems.push(...judgeMotion({ animations: [...fix(running), ...fix(declared)], idleFrames, reduced: fix(reducedRunning), pauseControl, idleReason }));
    const stopsOut = join(outDir, `${name}-stops-${width}.png`);
    await sheet(s, files, labels, stopsOut, width < 600 ? 4 : 3, width < 600 ? 260 : 420, width, height);
    for (const f of files) rmSync(f, { force: true });
    console.log(stopsOut);
    let n = 1;
    for (const sel of hovers) { const err = await strip(s, url, sel, 'hover', outDir, name, width, height, n++); if (err) problems.push(err); }
    for (const sel of focuses) { const err = await strip(s, url, sel, 'focus', outDir, name, width, height, n++); if (err) problems.push(err); }
    writeFileSync(join(outDir, `${name}-motion-${width}.json`), JSON.stringify({ url, width, idleFrames, running, declared, reducedRunning }, (k, v) => (v === Infinity ? 'Infinity' : v), 1));
  } catch (err) {
    console.error(`✗ ${err.message}`);
    await s.close(); rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    process.exit(1);
  }
  await s.close(); rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  for (const p of problems) console.log(`  ✗ ${width}px: ${p}`);
  process.exit(problems.length ? 1 : 0);
}
