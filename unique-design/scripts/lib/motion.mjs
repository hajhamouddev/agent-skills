// Motion audit: what moves on a page, judged against the motion rules, and where to take scroll frames.
// The collectors (COLLECT_MOTION, RAF_COUNTER) run in Chrome through motion.mjs; the judgements below are
// plain functions so they can be tested without a browser.

const LAYOUT = /^(width|height|top|left|right|bottom|inset.*|margin.*|padding.*|block-size|inline-size|font-size|line-height|border(-\w+)?-width)$/;
const MOVES = /^(transform|translate|rotate|scale|top|left|right|bottom|inset.*|offset.*|background-position|motion.*)$/;
const UI_TRANSITION_MS = 300;
const IDLE_FRAME_LIMIT = 10;

function isEaseIn(easing = '') {
  if (/^ease-in$/.test(easing.trim())) return true;
  const m = /cubic-bezier\(\s*([\d.]+)\s*,\s*([-\d.]+)\s*,\s*([\d.]+)\s*,\s*([-\d.]+)\s*\)/.exec(easing);
  if (!m) return false;
  const [x1, y1, x2] = m.slice(1, 4).map(Number);
  return x1 >= 0.3 && y1 <= 0.05 && x2 >= 0.9; // slow start, linear-ish finish: the motion the eye watches most is delayed
}

// animations: records of running animations and declared transitions; idleFrames: requestAnimationFrame
// calls per second while nothing happens; reduced: running animations with prefers-reduced-motion: reduce.
// A record may carry `reason` (from data-motion-reason on it or an ancestor): an art-directed choice, which
// may run long or ease in. pauseControl: the page has a button marked data-motion-pause. idleReason: the
// page's <meta name="motion-reason">, for a canvas that draws on purpose.
// WCAG 2.2.2: motion that starts by itself, lasts over 5 s and runs beside other content needs a way to
// pause, stop or hide it; prefers-reduced-motion alone does not satisfy it.
const WCAG_SECONDS = 5;
export function judgeMotion({ animations = [], idleFrames = 0, reduced = [], pauseControl = false, idleReason = null }) {
  const problems = [];
  const needsPause = (what, why) => (pauseControl ? null : `${what} ${why}; with a reason it may stay, but WCAG 2.2.2 still needs a pause control (a button marked data-motion-pause)`);
  for (const a of animations) {
    const what = `${a.target} ${a.kind === 'transition' ? `transition on "${a.property}"` : `animation ${a.name ? `"${a.name}" ` : ''}on "${a.property}"`}`;
    if (a.kind !== 'transition') {
      const total = a.iterations === Infinity ? Infinity : (a.duration * (a.iterations || 1)) / 1000;
      if (total > WCAG_SECONDS) {
        const span = total === Infinity ? 'loops forever' : `runs ${total.toFixed(1).replace(/\.0$/, '')} s`;
        if (a.reason) { const p = needsPause(what, span); if (p) problems.push(p); }
        else problems.push(`${what} ${span}; play it once on arrival, keep it under ${WCAG_SECONDS} s, or write data-motion-reason and add a pause control (WCAG 2.2.2)`);
      }
    }
    if (a.property === 'all') problems.push(`${a.target} uses transition: all; name the properties that change`);
    else if (LAYOUT.test(a.property)) problems.push(`${what} animates the layout property "${a.property}"; animate transform or opacity instead`);
    // The duration budget and the ease-in rule are for controls (links, buttons, fields, toggles, menus);
    // a scene may take longer and ease however its story needs, and so may a control with a written reason.
    if (a.ui && !a.reason && a.kind === 'transition' && a.duration > UI_TRANSITION_MS) problems.push(`${what} takes ${Math.round(a.duration)} ms; UI transitions stay at ${UI_TRANSITION_MS} ms or under, or write the reason in data-motion-reason`);
    if (a.ui && !a.reason && isEaseIn(a.easing)) problems.push(`${what} eases in (${a.easing}); entering and responding motion eases out, or write the reason in data-motion-reason`);
  }
  if (idleFrames > IDLE_FRAME_LIMIT) {
    if (idleReason) { const p = needsPause(`a script draws ${Math.round(idleFrames)} frames a second while nothing happens (${idleReason})`, ''); if (p) problems.push(p.replace(' ;', ';')); }
    else problems.push(`a script draws ${Math.round(idleFrames)} frames a second while nothing happens; render on change and stop when the scene is off screen or settled, or say why in <meta name="motion-reason"> and add a pause control`);
  }
  for (const a of reduced) {
    if (a.iterations === Infinity || MOVES.test(a.property)) problems.push(`with reduced motion, ${a.target} still moves ("${a.name || a.property}"); show the finished state, keep opacity and colour changes only`);
  }
  return [...new Set(problems)];
}

// Scroll positions for viewport frames: every half screen from the top, ending at the last position.
export function stopPositions(pageHeight, viewportHeight) {
  const last = Math.max(0, pageHeight - viewportHeight);
  const out = [];
  for (let y = 0; y < last; y += viewportHeight / 2) out.push(Math.round(y));
  if (!out.length || out.at(-1) !== last) out.push(last);
  return out;
}

// Runs before the page's own scripts: counts the page's requestAnimationFrame calls.
export const RAF_COUNTER = `(() => {
  window.__rafCalls = 0;
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (cb) => { window.__rafCalls++; return raf(cb); };
})()`;

// Runs in the page. Returns { running, declared }: running animations (getAnimations) and every declared
// transition on rendered elements.
export const COLLECT_MOTION = `(() => {
  const own = (el) => {
    const id = el.id ? '#' + el.id : '';
    const raw = typeof el.className === 'string' ? el.className : (el.className && el.className.baseVal) || '';
    const cls = raw.trim() ? '.' + raw.trim().split(/\\s+/).slice(0, 2).join('.') : '';
    return el.tagName.toLowerCase() + id + cls;
  };
  const name = (el) => {
    if (!el || !el.tagName) return '?';
    const self = own(el);
    if (/[#.]/.test(self)) return self;
    const ctx = el.parentElement && el.parentElement.closest('[id],[class]');
    return ctx ? own(ctx) + ' ' + self : self;
  };
  const CONTROL = 'a[href],button,input,select,textarea,summary,label,[role=button],[role=link],[role=tab],[role=menuitem],[role=switch],[tabindex]:not([tabindex="-1"])';
  const ui = (el) => !!(el && el.closest && (el.closest(CONTROL) || getComputedStyle(el).cursor === 'pointer'));
  const rendered = (el) => el && el.getClientRects && el.getClientRects().length > 0;
  const running = [];
  for (const a of document.getAnimations()) {
    const target = a.effect && a.effect.target;
    if (!rendered(target)) continue;
    const timing = a.effect.getComputedTiming();
    const cs = getComputedStyle(target);
    let props = [];
    if (a.transitionProperty) props = [a.transitionProperty];
    else { try { props = [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k)).filter((k) => !['offset', 'computedOffset', 'easing', 'composite'].includes(k)))]; } catch {} }
    const kind = a.transitionProperty ? 'transition' : 'animation';
    const easing = kind === 'animation' && a.animationName ? cs.animationTimingFunction.split(',')[0].trim() : a.effect.getTiming().easing;
    const reason = target.closest && target.closest('[data-motion-reason]') ? target.closest('[data-motion-reason]').getAttribute('data-motion-reason') : '';
    for (const p of props.length ? props : ['?']) running.push({ target: name(target), ui: ui(target), reason, kind, name: a.animationName || '', property: p.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()), duration: Number(timing.duration) || 0, easing, iterations: timing.iterations === Infinity ? 'Infinity' : timing.iterations });
  }
  const declared = [];
  const seen = new Set();
  for (const el of document.querySelectorAll('body *')) {
    if (!rendered(el)) continue;
    const cs = getComputedStyle(el);
    const props = cs.transitionProperty.split(',').map((s) => s.trim());
    const durs = cs.transitionDuration.split(',').map((s) => parseFloat(s) * (s.trim().endsWith('ms') ? 1 : 1000));
    const eases = cs.transitionTimingFunction.split(/,(?![^(]*\\))/).map((s) => s.trim());
    props.forEach((p, i) => {
      const d = durs[i % durs.length];
      if (!d) return;
      const rec = { target: name(el), ui: ui(el), reason: el.closest('[data-motion-reason]') ? el.closest('[data-motion-reason]').getAttribute('data-motion-reason') : '', kind: 'transition', name: '', property: p, duration: d, easing: eases[i % eases.length], iterations: 1 };
      const key = JSON.stringify(rec);
      if (!seen.has(key)) { seen.add(key); declared.push(rec); }
    });
  }
  const pauseControl = !!document.querySelector('button[data-motion-pause], [role=button][data-motion-pause]');
  const meta = document.querySelector('meta[name="motion-reason"]');
  return { running, declared, pauseControl, idleReason: meta ? meta.getAttribute('content') : null };
})()`;

// Runs in the page: picks what actually scrolls. Usually the document; on pages whose content scrolls
// inside a box (an app shell, a "device" frame) it is the largest scrollable element. Sets window.__sc.
export const FIND_SCROLLER = `(() => {
  const doc = document.scrollingElement || document.documentElement;
  let sc = doc;
  if (doc.scrollHeight <= innerHeight + 10) {
    let best = null;
    for (const el of document.querySelectorAll('body *')) {
      const o = getComputedStyle(el).overflowY;
      if ((o === 'auto' || o === 'scroll') && el.scrollHeight > el.clientHeight + 10 && el.clientHeight > innerHeight * 0.3) {
        if (!best || el.clientHeight * el.scrollHeight > best.clientHeight * best.scrollHeight) best = el;
      }
    }
    if (best) sc = best;
  }
  sc.style.scrollBehavior = 'auto';
  document.documentElement.style.scrollBehavior = 'auto';
  window.__sc = sc;
  return { height: sc.scrollHeight, view: sc === doc ? innerHeight : sc.clientHeight, inner: sc !== doc };
})()`;
