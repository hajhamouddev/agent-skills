// Blinded pairwise comparison of a built page against a reference (references/quality-bar.md).
import { inflateSync } from 'node:zlib';

// Frames are matched by position down the page; the longer page's extra frames meet a blank.
export function pairs(nOurs, nRef) {
  return Array.from({ length: Math.max(nOurs, nRef) }, (_, i) => [i < nOurs ? i : null, i < nRef ? i : null]);
}

// Which page is shown as X on the first board (the swapped board mirrors it). Seeded, so a run can be
// reproduced; the key is written to a hidden file the critic never reads.
export function assign(seed) {
  const x = (Math.sin(seed * 9301 + 49297) * 233280) % 1;
  return Math.abs(x) < 0.5 ? { X: 'ours', Y: 'ref' } : { X: 'ref', Y: 'ours' };
}

// v1: the critic's pick on the first board (X, Y or tie); v2: its pick on the swapped board, where X and Y
// trade places. A verdict counts only when both orders name the same page (position bias); otherwise tie.
export function reconcile(v1, v2, key) {
  const first = v1 === 'X' ? key.X : v1 === 'Y' ? key.Y : 'tie';
  const second = v2 === 'X' ? key.Y : v2 === 'Y' ? key.X : 'tie';
  return first === second ? first : 'tie';
}

// The axes the critic judges, in order. "overall" is UI-Bench's client-delivery question.
export const AXES = ['overall', 'type', 'spacing', 'hierarchy', 'assets', 'colour', 'motion', 'copy'];

// The axes a reference sets the bar for (always with overall). A win against a reference that is weak on an
// axis proves nothing about that axis, so those axes are reported as not judged.
export function judgedAxes(list) {
  if (!list) return [...AXES];
  const picked = list.split(',').map((a) => a.trim().toLowerCase()).filter(Boolean);
  for (const a of picked) if (!AXES.includes(a)) throw new Error(`unknown axis "${a}" (axes: ${AXES.join(', ')})`);
  return AXES.filter((a) => a === 'overall' || picked.includes(a));
}

// A screenshot's pixels, for telling a blank frame from one with something to judge. Reads the 8-bit,
// non-interlaced RGB/RGBA PNGs Chrome writes; no image library.
export function readPng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not a PNG');
  let pos = 8, width = 0, height = 0, type = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos), kind = buf.toString('latin1', pos + 4, pos + 8);
    const body = buf.subarray(pos + 8, pos + 8 + len);
    if (kind === 'IHDR') {
      width = body.readUInt32BE(0); height = body.readUInt32BE(4); type = body[9];
      if (body[8] !== 8 || ![2, 6].includes(type) || body[12] !== 0) throw new Error('unsupported PNG (need 8-bit RGB/RGBA, not interlaced)');
    } else if (kind === 'IDAT') idat.push(body);
    else if (kind === 'IEND') break;
    pos += 12 + len;
  }
  const bpp = type === 6 ? 4 : 3, stride = width * bpp;
  const raw = inflateSync(Buffer.concat(idat));
  const out = Buffer.alloc(width * height * 4);
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)], line = Buffer.from(raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)));
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? line[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      line[i] = (line[i] + [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f]) & 255;
    }
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 4;
      out[o] = line[x * bpp]; out[o + 1] = line[x * bpp + 1]; out[o + 2] = line[x * bpp + 2]; out[o + 3] = bpp === 4 ? line[x * bpp + 3] : 255;
    }
    prev = line;
  }
  return { width, height, data: out };
}

// Share of the frame (sampled every `step` px) that stands out from its most common colour by more than
// `gap` on any channel: text, pictures, rules. Near zero means a blank or near-blank screen.
export function inkShare({ width, height, data }, { x = 0, y = 0, w = width, h = height, step = 3, gap = 48 } = {}) {
  const counts = new Map(), px = [];
  for (let j = y; j < y + h; j += step) for (let i = x; i < x + w; i += step) {
    const o = (j * width + i) * 4, r = data[o], g = data[o + 1], b = data[o + 2];
    px.push(r, g, b);
    const k = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  let top = 0, best = 0;
  for (const [k, n] of counts) if (n > best) { best = n; top = k; }
  const [R, G, B] = [((top >> 8) << 4) + 8, (((top >> 4) & 15) << 4) + 8, ((top & 15) << 4) + 8];
  let ink = 0;
  for (let i = 0; i < px.length; i += 3) if (Math.max(Math.abs(px[i] - R), Math.abs(px[i + 1] - G), Math.abs(px[i + 2] - B)) > gap) ink++;
  return ink / (px.length / 3);
}

// Below this share of ink a frame shows nothing to judge: a dark scroll scene between sections, a film that
// hasn't loaded, a transition caught midway, text faded too far to read. Calibrated on studied sites: their
// darkest readable frames (one paragraph on black) sit near 1%, empty and faded screens under 0.5%.
export const BLANK_INK = 0.007;

// n items from list, evenly spread, first and last included.
export function spread(list, n) {
  if (list.length <= n) return [...list];
  if (n <= 1) return list.slice(0, 1);
  return Array.from({ length: n }, (_, k) => list[Math.round((k * (list.length - 1)) / (n - 1))]);
}

// Which captured frames go on the boards. Both pages get the same number (our frames, capped at max), each
// spread over its whole page, so pair k compares the same relative point (top, middle, end) instead of
// meeting "end of page" for most of a long reference. Blank reference frames are skipped: they judge
// nothing. Our blank frames stay: a visitor sees them, and so should the critic.
export function choose(ourCount, refBlank, max = 12) {
  const n = Math.min(max, ourCount);
  const ours = spread([...Array(ourCount).keys()], n);
  const usable = refBlank.flatMap((b, i) => (b ? [] : [i]));
  return { ours, ref: spread(usable, n), blank: refBlank.filter(Boolean).length };
}
