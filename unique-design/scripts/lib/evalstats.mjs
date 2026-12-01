// Statistics for blind quality evals (references/quality-eval.md). Small samples: exact tests only.

const choose = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i; return c; };

// Exact two-sided sign test: the chance of a split at least this lopsided if both arms were equally good.
// Ties are dropped before calling this (n counts decided pairs only).
export function signTest(wins, n) {
  if (n === 0) return 1;
  const k = Math.max(wins, n - wins);
  let tail = 0;
  for (let i = k; i <= n; i++) tail += choose(n, i);
  return Math.min(1, (2 * tail) / 2 ** n);
}

// votes: [{ pair, pick: 'X' | 'Y' | 'tie' }]; key: { [pair]: { X: arm, Y: arm } } with arms 'A' and 'B'.
export function score(votes, key) {
  const r = { A: 0, B: 0, ties: 0 };
  for (const v of votes) {
    const k = key[v.pair];
    if (!k || v.pick === 'tie' || !['X', 'Y'].includes(v.pick)) { r.ties++; continue; }
    r[k[v.pick]]++;
  }
  r.p = signTest(r.A, r.A + r.B);
  return r;
}

// How often a judge (an AI critic) picked the same arm as the owner, over pairs both decided.
export function agreement(owner, judge, key) {
  const arm = (v) => (v && ['X', 'Y'].includes(v.pick) ? key[v.pair]?.[v.pick] : null);
  const byPair = new Map(judge.map((v) => [v.pair, v]));
  let agree = 0, of = 0;
  for (const o of owner) {
    const a = arm(o), b = arm(byPair.get(o.pair));
    if (!a || !b) continue;
    of++; if (a === b) agree++;
  }
  return { agree, of };
}

// Per-axis picks: votes carry axes: { type: 'X' | 'Y' | 'tie' | '' , … }. A blank axis was not judged.
// Several axes are tested at once, so a single small p among them is weak evidence; report them as where
// the arms differ, and leave the verdict to the overall pick.
export function scoreAxes(votes, key) {
  const out = {};
  for (const v of votes) {
    const k = key[v.pair];
    if (!k) continue;
    for (const [axis, pick] of Object.entries(v.axes || {})) {
      if (!['X', 'Y', 'tie'].includes(pick)) continue;
      const r = (out[axis] ??= { A: 0, B: 0, ties: 0, judged: 0 });
      r.judged++;
      if (pick === 'tie') r.ties++; else r[k[pick]]++;
    }
  }
  for (const r of Object.values(out)) r.p = signTest(r.A, r.A + r.B);
  return out;
}

// Strong and weak notes, written against X and Y, returned under the arm each describes.
export function notesByArm(votes, key) {
  const out = {};
  for (const v of votes) {
    const k = key[v.pair];
    if (!k || !v.notes) continue;
    out[v.pair] = {};
    for (const side of ['X', 'Y']) out[v.pair][k[side]] = { strong: v.notes[side]?.strong || '', weak: v.notes[side]?.weak || '' };
  }
  return out;
}
