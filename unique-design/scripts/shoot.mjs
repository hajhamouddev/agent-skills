#!/usr/bin/env node
// Usage: node shoot.mjs <file.html> <out-dir> [--dark] [--reduced] [--height N | --full [--blur] [--audit]]
// Screenshots a local page at 1440 and 390 px with headless Chrome. No dependencies.
// --full captures the whole page at its real height (through the DevTools pipe), so empty
// space and section rhythm show as they are; --height N captures a fixed N px window.
// --blur (with --full) also writes <name>-blur.png: the page under an 8 px blur, where only
// what a visitor sees at a glance survives (the squint test).
// --reduced also writes <name>-<width>-reduced.png with prefers-reduced-motion: reduce.
// --audit (with --full) prints link and blank-band findings after each light shot (lib/audit.mjs)
// and exits 1 if there are any. Full captures scroll through the page first, so content that reveals
// on scroll is drawn.
// Sets FONTCONFIG_FILE to the Chromium workaround config when present: Chrome's bundled
// fontconfig otherwise rewrites the user's font cache and crashes Qt apps (2026-09-30 outage).
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, accessSync, constants, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve, delimiter } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { isMain } from './lib/concept.mjs';
import { auditLinks, auditBands, COLLECT_LINKS, COLLECT_BOXES } from './lib/audit.mjs';

export function plan(htmlPath, outDir, { dark = false, height, blur = false, reduced = false } = {}) {
  const name = basename(htmlPath, extname(htmlPath));
  const url = pathToFileURL(resolve(htmlPath)).href;
  const shots = [];
  for (const [width, defaultHeight] of [[1440, 900], [390, 844]]) {
    const h = height ?? defaultHeight;
    const blurOut = (base) => (blur ? join(outDir, `${base}-blur.png`) : undefined);
    shots.push({ url, out: join(outDir, `${name}-${width}.png`), width, height: h, blurOut: blurOut(`${name}-${width}`) });
    if (dark) shots.push({ url: `${url}?theme=dark`, out: join(outDir, `${name}-${width}-dark.png`), width, height: h, dark: true, blurOut: blurOut(`${name}-${width}-dark`) });
    if (reduced) shots.push({ url: `${url}?motion=reduce`, out: join(outDir, `${name}-${width}-reduced.png`), width, height: h, reduced: true });
  }
  return shots;
}

// WebGL on the real GPU when the machine has one (ANGLE over EGL), SwiftShader otherwise. Never
// --disable-gpu: a 3D page then renders in software, or shows its no-WebGL fallback instead of itself.
export const GPU_ARGS = ['--use-angle=gl-egl', '--ignore-gpu-blocklist'];

// Runs in the page: which renderer draws WebGL here, and whether it is software.
export const WEBGL_RENDERER = `(() => { const g = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl');
  if (!g) return null; const d = g.getExtension('WEBGL_debug_renderer_info'); const name = d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER);
  return { name, software: /SwiftShader|llvmpipe|softpipe|Software/i.test(name) }; })()`;

export function chromeArgs(shot, userDataDir) {
  return [
    '--headless=new', ...GPU_ARGS, '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    `--user-data-dir=${userDataDir}`, `--window-size=${shot.width},${shot.height}`,
    ...(shot.reduced ? ['--force-prefers-reduced-motion'] : []),
    '--virtual-time-budget=4000', `--screenshot=${shot.out}`, shot.url,
  ];
}

export function chromeEnv(base, home) {
  const fc = join(home, '.config', 'fontconfig-chromium', 'fonts.conf');
  return existsSync(fc) ? { ...base, FONTCONFIG_FILE: fc } : { ...base };
}

export function fullArgs(userDataDir) {
  return [
    '--headless=new', ...GPU_ARGS, '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    `--user-data-dir=${userDataDir}`, '--remote-debugging-pipe', 'about:blank',
  ];
}

// Whole-page capture over the DevTools pipe (fd 3 = to Chrome, fd 4 = from Chrome, NUL-framed JSON).
export function shootFull(chrome, shot, env, userDataDir, { settleMs = 1500, timeoutMs = 60000, audit = false } = {}) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(chrome, fullArgs(userDataDir), { env, stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] });
    const [toChrome, fromChrome] = [child.stdio[3], child.stdio[4]];
    let stderr = '';
    child.stderr.on('data', (d) => { stderr += d; });
    let nextId = 1;
    const waiting = new Map();
    const events = [];
    let buffer = '';
    fromChrome.on('data', (chunk) => {
      buffer += chunk;
      let end;
      while ((end = buffer.indexOf('\0')) >= 0) {
        const msg = JSON.parse(buffer.slice(0, end));
        buffer = buffer.slice(end + 1);
        if (msg.id && waiting.has(msg.id)) {
          const { ok, fail } = waiting.get(msg.id);
          waiting.delete(msg.id);
          msg.error ? fail(new Error(msg.error.message)) : ok(msg.result);
        } else if (msg.method) events.push(msg);
      }
    });
    const send = (method, params = {}, sessionId) => new Promise((ok, fail) => {
      const id = nextId++;
      waiting.set(id, { ok, fail });
      toChrome.write(JSON.stringify({ id, method, params, ...(sessionId && { sessionId }) }) + '\0');
    });
    const until = (pred) => new Promise((ok) => {
      const poll = () => (events.some(pred) ? ok() : setTimeout(poll, 50));
      poll();
    });
    const timer = setTimeout(() => finish(new Error(`timed out after ${timeoutMs} ms`)), timeoutMs);
    let done = false;
    const finish = (err) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      child.kill();
      err ? reject(new Error(`${err.message}${stderr.trim() ? `: ${stderr.trim().split('\n').slice(-3).join(' | ')}` : ''}`)) : resolvePromise();
    };
    child.on('error', finish);
    toChrome.on('error', finish);
    fromChrome.on('error', finish);
    child.on('exit', (code) => finish(new Error(`Chrome exited (code ${code}) before the screenshot`)));
    (async () => {
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      await send('Page.enable', {}, sessionId);
      await send('Emulation.setDeviceMetricsOverride', { width: shot.width, height: shot.height, deviceScaleFactor: 1, mobile: shot.width < 600 }, sessionId);
      const features = [];
      if (shot.dark) features.push({ name: 'prefers-color-scheme', value: 'dark' });
      if (shot.reduced) features.push({ name: 'prefers-reduced-motion', value: 'reduce' });
      if (features.length) await send('Emulation.setEmulatedMedia', { features }, sessionId);
      await send('Page.navigate', { url: shot.url }, sessionId);
      await until((e) => e.method === 'Page.loadEventFired' && e.sessionId === sessionId);
      await new Promise((ok) => setTimeout(ok, settleMs));
      // Scroll through once so content that reveals on scroll is drawn, then return to the top.
      await send('Runtime.evaluate', { awaitPromise: true, expression: `(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400)); })()` }, sessionId);
      let findings = [];
      if (audit) {
        const links = (await send('Runtime.evaluate', { expression: COLLECT_LINKS, returnByValue: true }, sessionId)).result.value ?? [];
        const page = (await send('Runtime.evaluate', { expression: COLLECT_BOXES, returnByValue: true }, sessionId)).result.value;
        findings = [...auditLinks(links), ...auditBands(page.boxes, page.pageHeight, page.viewportHeight)];
      }
      const { cssContentSize } = await send('Page.getLayoutMetrics', {}, sessionId);
      const height = Math.ceil(cssContentSize.height);
      const { data } = await send('Page.captureScreenshot', {
        format: 'png', captureBeyondViewport: true,
        clip: { x: 0, y: 0, width: shot.width, height, scale: 1 },
      }, sessionId);
      writeFileSync(shot.out, Buffer.from(data, 'base64'));
      if (shot.blurOut) {
        await send('Runtime.evaluate', { expression: "document.documentElement.style.filter = 'blur(8px)'" }, sessionId);
        await new Promise((ok) => setTimeout(ok, 300));
        const blurred = await send('Page.captureScreenshot', {
          format: 'png', captureBeyondViewport: true,
          clip: { x: 0, y: 0, width: shot.width, height, scale: 1 },
        }, sessionId);
        writeFileSync(shot.blurOut, Buffer.from(blurred.data, 'base64'));
      }
      await send('Browser.close').catch(() => {});
      shot.findings = findings;
      finish();
    })().catch(finish);
  });
}

export function findChrome(env) {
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
  const full = args.includes('--full');
  const hIndex = args.indexOf('--height');
  if (full && hIndex >= 0) {
    console.error('✗ use --full or --height, not both');
    process.exit(1);
  }
  const blur = args.includes('--blur');
  if (blur && !full) {
    console.error('✗ --blur needs --full');
    process.exit(1);
  }
  const audit = args.includes('--audit');
  if (audit && !full) {
    console.error('✗ --audit needs --full');
    process.exit(1);
  }
  const height = hIndex >= 0 ? Number(args[hIndex + 1]) : undefined;
  const [file, outDir] = args.filter((a, i) => !a.startsWith('--') && (hIndex < 0 || i !== hIndex + 1));
  if (!file || !outDir) {
    console.error('Usage: node shoot.mjs <file.html> <out-dir> [--dark] [--reduced] [--height N | --full [--blur] [--audit]]');
    process.exit(1);
  }
  if (!existsSync(file)) {
    console.error(`✗ page not found: ${resolve(file)}`);
    process.exit(1);
  }
  const chrome = findChrome(process.env);
  if (!chrome) {
    console.error('✗ Chrome not found (set CHROME_BIN)');
    process.exit(1);
  }
  mkdirSync(outDir, { recursive: true });
  const env = chromeEnv(process.env, homedir());
  let auditFailed = false;
  for (const shot of plan(file, outDir, { dark: args.includes('--dark'), height, blur, reduced: args.includes('--reduced') })) {
    const profile = mkdtempSync(join(tmpdir(), 'unique-design-chrome-'));
    let failure = null;
    try {
      if (full) await shootFull(chrome, shot, env, profile, { audit: audit && !shot.dark && !shot.reduced });
      else execFileSync(chrome, chromeArgs(shot, profile), { env, stdio: ['ignore', 'ignore', 'pipe'], timeout: 60000 });
      if (!existsSync(shot.out)) failure = `no screenshot written for ${shot.url} (expected ${shot.out})`;
    } catch (err) {
      const detail = (err.stderr?.toString() ?? err.message ?? '').trim().split('\n').slice(-3).join(' | ');
      failure = `Chrome failed on ${shot.url}${detail ? `: ${detail}` : ''}`;
    } finally {
      rmSync(profile, { recursive: true, force: true });
    }
    if (failure) {
      console.error(`✗ ${failure}`);
      process.exit(1);
    }
    console.log(shot.out);
    if (shot.blurOut) console.log(shot.blurOut);
    for (const f of shot.findings ?? []) { console.log(`  ✗ ${shot.width}px: ${f}`); auditFailed = true; }
  }
  if (auditFailed) process.exit(1);
}
