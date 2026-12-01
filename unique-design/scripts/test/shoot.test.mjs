import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { plan, chromeArgs, chromeEnv, fullArgs } from '../shoot.mjs';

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
  assert.equal(dark.dark, true);
  assert.ok(!shots.find((s) => s.out.endsWith('specimen-390.png')).dark);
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
  const page = join(mkdtempSync(join(tmpdir(), 'p-')), 'x.html');
  writeFileSync(page, '<p>x</p>');
  const r = spawnSync(process.execPath, [join(here, '..', 'shoot.mjs'), page, '/tmp/o'], {
    encoding: 'utf8', env: { ...process.env, CHROME_BIN: '/nonexistent/chrome', PATH: '/nonexistent' },
  });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Chrome not found/);
});

function fakeChrome(body) {
  const dir = mkdtempSync(join(tmpdir(), 'fake-chrome-'));
  const bin = join(dir, 'chrome');
  writeFileSync(bin, `#!/bin/sh\n${body}\n`, { mode: 0o755 });
  return bin;
}

test('CLI exits 1 when the input page does not exist', () => {
  const r = spawnSync(process.execPath, [join(here, '..', 'shoot.mjs'), '/nonexistent dir/x.html', mkdtempSync(join(tmpdir(), 'o-'))], {
    encoding: 'utf8', env: { ...process.env, CHROME_BIN: fakeChrome('exit 0') },
  });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /page not found: .*x\.html/);
});

test('CLI exits 1 when Chrome exits 0 but writes no screenshot', () => {
  const page = join(mkdtempSync(join(tmpdir(), 'p-')), 'a.html');
  writeFileSync(page, '<p>x</p>');
  const r = spawnSync(process.execPath, [join(here, '..', 'shoot.mjs'), page, mkdtempSync(join(tmpdir(), 'o-'))], {
    encoding: 'utf8', env: { ...process.env, CHROME_BIN: fakeChrome('exit 0') },
  });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no screenshot written/);
});

test('CLI exits 1 with a clear message when Chrome fails', () => {
  const page = join(mkdtempSync(join(tmpdir(), 'p-')), 'a.html');
  writeFileSync(page, '<p>x</p>');
  const r = spawnSync(process.execPath, [join(here, '..', 'shoot.mjs'), page, mkdtempSync(join(tmpdir(), 'o-'))], {
    encoding: 'utf8', env: { ...process.env, CHROME_BIN: fakeChrome('echo boom >&2; exit 3') },
  });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Chrome failed on file:/);
});

test('both launches render WebGL on the real GPU when there is one (software otherwise), never with the GPU disabled', () => {
  for (const args of [fullArgs('/tmp/profile'), chromeArgs(plan('/tmp/a/x.html', '/tmp/o', {})[0], '/tmp/p')]) {
    assert.ok(!args.includes('--disable-gpu'), args.join(' '));
    assert.ok(args.includes('--use-angle=gl-egl'));
    assert.ok(args.includes('--ignore-gpu-blocklist'));
  }
});

test('fullArgs drives Chrome over the DevTools pipe with a throwaway profile', () => {
  const args = fullArgs('/tmp/profile');
  assert.ok(args.includes('--remote-debugging-pipe'));
  assert.ok(args.includes('--headless=new'));
  assert.ok(args.includes('--user-data-dir=/tmp/profile'));
});

test('CLI refuses --full together with --height', () => {
  const page = join(mkdtempSync(join(tmpdir(), 'p-')), 'a.html');
  writeFileSync(page, '<p>x</p>');
  const r = spawnSync(process.execPath, [join(here, '..', 'shoot.mjs'), page, '/tmp/o', '--full', '--height', '900'], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /--full or --height/);
});

test('CLI --full exits 1 with a clear message when Chrome fails', () => {
  const page = join(mkdtempSync(join(tmpdir(), 'p-')), 'a.html');
  writeFileSync(page, '<p>x</p>');
  const r = spawnSync(process.execPath, [join(here, '..', 'shoot.mjs'), page, mkdtempSync(join(tmpdir(), 'o-')), '--full'], {
    encoding: 'utf8', env: { ...process.env, CHROME_BIN: fakeChrome('echo boom >&2; exit 3') },
  });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Chrome failed on file:/);
});

test('plan adds blurred twins only when asked', () => {
  assert.ok(plan('/tmp/a/m.html', '/tmp/o', { dark: true }).every((s) => !s.blurOut));
  const shots = plan('/tmp/a/m.html', '/tmp/o', { dark: true, blur: true });
  assert.deepEqual(shots.map((s) => s.blurOut), ['/tmp/o/m-1440-blur.png', '/tmp/o/m-1440-dark-blur.png', '/tmp/o/m-390-blur.png', '/tmp/o/m-390-dark-blur.png']);
});

test('CLI refuses --blur without --full', () => {
  const page = join(mkdtempSync(join(tmpdir(), 'p-')), 'a.html');
  writeFileSync(page, '<p>x</p>');
  const r = spawnSync(process.execPath, [join(here, '..', 'shoot.mjs'), page, '/tmp/o', '--blur'], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /--blur needs --full/);
});

test('plan adds reduced-motion shots with --reduced', () => {
  const shots = plan('/tmp/a/mockup-home.html', '/tmp/o', { reduced: true });
  const reduced = shots.filter((s) => s.reduced);
  assert.deepEqual(reduced.map((s) => s.out), ['/tmp/o/mockup-home-1440-reduced.png', '/tmp/o/mockup-home-390-reduced.png']);
});

test('chromeArgs forces reduced motion for a reduced shot', () => {
  const shot = plan('/tmp/a/x.html', '/tmp/o', { reduced: true }).find((s) => s.reduced);
  assert.ok(chromeArgs(shot, '/tmp/p').includes('--force-prefers-reduced-motion'));
  assert.ok(!chromeArgs(plan('/tmp/a/x.html', '/tmp/o', {})[0], '/tmp/p').includes('--force-prefers-reduced-motion'));
});

test('CLI: --audit needs --full', () => {
  const page = join(mkdtempSync(join(tmpdir(), 'p-')), 'x.html');
  writeFileSync(page, '<p>x</p>');
  const r = spawnSync(process.execPath, [join(here, '..', 'shoot.mjs'), page, '/tmp/o', '--audit'], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /--audit needs --full/);
});
