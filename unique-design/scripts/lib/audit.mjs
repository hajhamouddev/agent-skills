// Page audits that need a rendered page: links at rest, and stretches of the page with nothing to see.
// The in-page collectors (COLLECT_LINKS, COLLECT_BOXES) run in Chrome through shoot.mjs --audit;
// the judgements below are plain functions so they can be tested without a browser.

// A link must carry no line at rest (the browser's underline, a border or a drawn background line).
// A link inside running text must be told from the text without colour alone: bold (≥600), or its
// colour at 3:1 against the text around it (WCAG 1.4.1).
export function auditLinks(records) {
  const problems = [];
  for (const r of records) {
    const name = `${r.where ? `${r.where}: ` : ''}"${r.text}"`;
    if ((r.decoration && r.decoration !== 'none') || r.borderBottom > 0 || r.backgroundLine) {
      problems.push(`${name} has a line under it at rest; draw it on hover and focus only`);
    }
    if (r.inText && r.weight < 600 && r.contrastWithText < 3) {
      problems.push(`${name} is told from the text by colour alone (${r.contrastWithText.toFixed(2)}:1 against the text); set links in text bold, or give the link colour 3:1 against the text`);
    }
  }
  return problems;
}

// Reports every vertical stretch with no visible content that is at least one viewport tall: somewhere
// in it, a visitor scrolls to a screen with nothing on it. A shorter gap never empties the screen.
// boxes: [{ top, bottom }] in page pixels, already filtered to visible content (text, images, media,
// canvas, svg, controls) by the collector.
export function auditBands(boxes, pageHeight, viewportHeight) {
  const problems = [];
  const sorted = [...boxes].sort((a, b) => a.top - b.top);
  let reach = 0;
  const gap = (from, to) => {
    if (to - from >= viewportHeight) problems.push(`${Math.round(from)}–${Math.round(to)} px: nothing visible for ${Math.round(to - from)} px (${((to - from) / viewportHeight).toFixed(1)} screens of scroll)`);
  };
  for (const b of sorted) {
    if (b.top > reach) gap(reach, b.top);
    reach = Math.max(reach, b.bottom);
  }
  gap(reach, pageHeight);
  return problems;
}

// Runs in the page. Returns link records for auditLinks.
export const COLLECT_LINKS = `(() => {
  const lum = (c) => { const m = c.match(/[\\d.]+/g); if (!m) return 1; const [r, g, b] = m.slice(0, 3).map((v) => { v = v / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  return [...document.querySelectorAll('a[href]')].filter((a) => a.getClientRects().length).map((a) => {
    const cs = getComputedStyle(a);
    const parent = a.parentElement;
    const parentText = [...parent.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 2);
    const bg = cs.backgroundImage;
    return {
      text: a.textContent.trim().slice(0, 40),
      where: a.closest('[data-row]')?.getAttribute('data-row') ?? a.closest('[data-section]')?.getAttribute('data-section') ?? '',
      inText: parentText && getComputedStyle(parent).display !== 'flex',
      decoration: cs.textDecorationLine,
      borderBottom: cs.borderBottomStyle === 'none' ? 0 : parseFloat(cs.borderBottomWidth),
      backgroundLine: bg !== 'none' && /gradient/.test(bg) && !/0(px|%)? 0(px|%)?$/.test(cs.backgroundSize),
      weight: Number(cs.fontWeight),
      contrastWithText: ratio(cs.color, getComputedStyle(parent).color),
    };
  });
})()`;

// Runs in the page after it has been scrolled through. Returns visible content boxes for auditBands.
export const COLLECT_BOXES = `(() => {
  const visible = (el) => { for (let x = el; x && x !== document.documentElement; x = x.parentElement) { const s = getComputedStyle(x); if (s.visibility === 'hidden' || s.display === 'none' || Number(s.opacity) < 0.05) return false; } return true; };
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const isText = n.nodeType === 3 && n.textContent.trim();
    const isMedia = n.nodeType === 1 && /^(IMG|SVG|CANVAS|VIDEO|PICTURE|INPUT|BUTTON|TEXTAREA|SELECT|IFRAME)$/i.test(n.tagName);
    if (!isText && !isMedia) continue;
    const el = isText ? n.parentElement : n;
    if (!visible(el)) continue;
    // A pinned element stays on screen while its containing block scrolls past: sticky content covers
    // its parent's whole height, fixed content the whole page.
    let pin = null;
    for (let x = el; x && x !== document.body; x = x.parentElement) {
      const pos = getComputedStyle(x).position;
      if (pos === 'fixed') { pin = { top: 0, bottom: document.documentElement.scrollHeight }; break; }
      if (pos === 'sticky' && x.parentElement) { const r = x.parentElement.getBoundingClientRect(); pin = { top: r.top + scrollY, bottom: r.bottom + scrollY }; break; }
    }
    if (pin) { out.push(pin); continue; }
    const range = isText ? Object.assign(document.createRange(), {}) : null;
    if (range) range.selectNodeContents(n);
    for (const r of (range ? range.getClientRects() : el.getClientRects())) {
      if (r.width > 2 && r.height > 2) out.push({ top: r.top + scrollY, bottom: r.bottom + scrollY });
    }
  }
  return { boxes: out, pageHeight: document.documentElement.scrollHeight, viewportHeight: innerHeight };
})()`;
