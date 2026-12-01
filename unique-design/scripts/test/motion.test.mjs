import { test } from 'node:test';
import assert from 'node:assert/strict';
import { judgeMotion, stopPositions } from '../lib/motion.mjs';

// Records come from the in-page collector: one per running animation or declared transition.
const anim = (o) => ({ target: '.card', kind: 'transition', property: 'transform', duration: 200, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', iterations: 1, ui: true, ...o });

test('a clean set of motions passes', () => {
  assert.deepEqual(judgeMotion({ animations: [anim({})], idleFrames: 0 }), []);
});

test('a loop that never ends is reported', () => {
  assert.match(judgeMotion({ animations: [anim({ kind: 'animation', iterations: Infinity, duration: 2400, easing: 'linear', name: 'spin' })] })[0], /loops forever/);
});

test('UI transitions over 300 ms, ease-in on UI, layout properties and transition: all are reported', () => {
  const f = (o) => judgeMotion({ animations: [anim(o)] }).join('\n');
  assert.match(f({ duration: 450 }), /450 ms/);
  assert.match(f({ easing: 'ease-in' }), /ease-in/);
  assert.match(f({ property: 'width' }), /layout property "width"/);
  assert.match(f({ property: 'all' }), /transition: all/);
});

test('a long entrance animation is allowed; only transitions on UI are held to 300 ms', () => {
  assert.deepEqual(judgeMotion({ animations: [anim({ kind: 'animation', duration: 1200, iterations: 1, name: 'arrive' })] }), []);
});

test('a script drawing frames while the page sits idle is reported', () => {
  assert.match(judgeMotion({ animations: [], idleFrames: 58 })[0], /58 frames a second while nothing happens/);
  assert.deepEqual(judgeMotion({ animations: [], idleFrames: 2 }), []);
});

test('under reduced motion anything that still moves is reported', () => {
  const r = judgeMotion({ animations: [], reduced: [anim({ kind: 'animation', name: 'drift', property: 'transform', duration: 800 })] });
  assert.match(r[0], /reduced motion/);
  assert.deepEqual(judgeMotion({ animations: [], reduced: [anim({ property: 'opacity', duration: 150 })] }), []);
});

test('stop positions step half a screen down the page and always include the end', () => {
  assert.deepEqual(stopPositions(2000, 800), [0, 400, 800, 1200]);
  assert.deepEqual(stopPositions(700, 800), [0]);
});

test('scene transitions (not on a control) may run long and ease in; loops, layout properties and transition: all still count', () => {
  assert.deepEqual(judgeMotion({ animations: [anim({ ui: false, target: 'svg#scene g.drum', duration: 1400, easing: 'ease-in' })] }), []);
  assert.match(judgeMotion({ animations: [anim({ ui: false, property: 'all' })] })[0], /transition: all/);
  assert.match(judgeMotion({ animations: [anim({ ui: false, kind: 'animation', iterations: Infinity, name: 'spin' })] })[0], /loops forever/);
});

test('WCAG 2.2.2: a loop, or a run past 5 s, needs a pause control even when it has a reason', () => {
  const loop = anim({ ui: false, kind: 'animation', iterations: Infinity, duration: 3000, name: 'breathe' });
  assert.match(judgeMotion({ animations: [loop] })[0], /loops forever.*2\.2\.2/);
  assert.match(judgeMotion({ animations: [{ ...loop, reason: 'the mascot breathes' }] })[0], /pause control/);
  assert.deepEqual(judgeMotion({ animations: [{ ...loop, reason: 'the mascot breathes' }], pauseControl: true }), []);
  const long = anim({ ui: false, kind: 'animation', iterations: 3, duration: 2500, name: 'drift' });
  assert.match(judgeMotion({ animations: [long] })[0], /7\.5 s/);
});

test('a written reason lets a control transition run long or ease in; layout, transition: all and reduced motion have no exception', () => {
  assert.deepEqual(judgeMotion({ animations: [anim({ duration: 900, easing: 'ease-in', reason: 'the shackle drops' })] }), []);
  assert.match(judgeMotion({ animations: [anim({ property: 'width', reason: 'x' })] })[0], /layout property/);
  assert.match(judgeMotion({ animations: [], reduced: [anim({ kind: 'animation', name: 'drift', reason: 'x' })] })[0], /reduced motion/);
});

test('idle drawing passes only with a page-level reason and a pause control', () => {
  assert.match(judgeMotion({ animations: [], idleFrames: 60, idleReason: 'the cube boils' })[0], /pause control/);
  assert.deepEqual(judgeMotion({ animations: [], idleFrames: 60, idleReason: 'the cube boils', pauseControl: true }), []);
});
