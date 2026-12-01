import { test } from 'node:test';
import assert from 'node:assert/strict';
import { signTest, score, agreement, scoreAxes, notesByArm } from '../lib/evalstats.mjs';

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-4, `${a} vs ${b}`);

test('exact two-sided sign test', () => {
  close(signTest(9, 10), 0.021484);
  close(signTest(8, 10), 0.109375);
  close(signTest(6, 6), 0.03125);
  close(signTest(5, 5), 0.0625);
  close(signTest(3, 6), 1);
  assert.equal(signTest(0, 0), 1);
});

test('score maps blinded picks to arms through the key; ties are dropped from the test, not from the report', () => {
  const key = { '01': { X: 'A', Y: 'B' }, '02': { X: 'B', Y: 'A' }, '03': { X: 'A', Y: 'B' } };
  const r = score([{ pair: '01', pick: 'Y' }, { pair: '02', pick: 'X' }, { pair: '03', pick: 'tie' }], key);
  assert.deepEqual({ A: r.A, B: r.B, ties: r.ties }, { A: 0, B: 2, ties: 1 });
  close(r.p, 0.5);
});

test('agreement: share of pairs where a judge picked the same arm as the owner, ties excluded', () => {
  const key = { '01': { X: 'A', Y: 'B' }, '02': { X: 'B', Y: 'A' } };
  const owner = [{ pair: '01', pick: 'Y' }, { pair: '02', pick: 'X' }];
  const judge = [{ pair: '01', pick: 'Y' }, { pair: '02', pick: 'Y' }];
  assert.deepEqual(agreement(owner, judge, key), { agree: 1, of: 2 });
});

test('scoreAxes: per-axis wins through the key; a blank axis is not judged, a tie is counted apart', () => {
  const key = { '01': { X: 'A', Y: 'B' }, '02': { X: 'B', Y: 'A' } };
  const votes = [
    { pair: '01', pick: 'tie', axes: { type: 'Y', copy: 'X', colour: 'tie' } },
    { pair: '02', pick: 'X', axes: { type: 'X', copy: '' } },
  ];
  const r = scoreAxes(votes, key);
  assert.deepEqual({ A: r.type.A, B: r.type.B, ties: r.type.ties, judged: r.type.judged }, { A: 0, B: 2, ties: 0, judged: 2 });
  assert.deepEqual({ A: r.copy.A, B: r.copy.B, judged: r.copy.judged }, { A: 1, B: 0, judged: 1 });
  assert.deepEqual({ ties: r.colour.ties, judged: r.colour.judged }, { ties: 1, judged: 1 });
  assert.equal(r.spacing, undefined);
  close(r.type.p, 0.5);
});

test('notesByArm: strong and weak notes written against X and Y come back under the arm they describe', () => {
  const key = { '01': { X: 'B', Y: 'A' } };
  const n = notesByArm([{ pair: '01', notes: { X: { strong: 'the panel', weak: 'footer' }, Y: { strong: '', weak: 'tiny type' } } }], key);
  assert.deepEqual(n['01'], { A: { strong: '', weak: 'tiny type' }, B: { strong: 'the panel', weak: 'footer' } });
});
