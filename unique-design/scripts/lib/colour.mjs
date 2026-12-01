// Colour parsing and OKLab distance (Björn Ottosson's OKLab). No dependencies.
// ΔE here is plain Euclidean distance in OKLab, about 1/100 of the CIELAB scale:
// under 0.03 reads as the same colour, 0.03–0.08 as close, 0.08 and up as distinct.
export const SAME = 0.03;
export const CLOSE = 0.08;

const srgbToLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

export function rgbToOklab([r, g, b]) {
  const [lr, lg, lb] = [r, g, b].map((v) => srgbToLinear(v / 255));
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

const num = (v, pctOf = 1) => (v.trim().endsWith('%') ? (parseFloat(v) / 100) * pctOf : parseFloat(v));

// Returns OKLab [L, a, b] or null. Accepts #rgb, #rrggbb, #rrggbbaa, rgb()/rgba(), oklch().
export function parseColour(text) {
  const t = text.trim().toLowerCase();
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(t);
  if (m) {
    let h = m[1];
    if (h.length === 3) h = [...h].map((c) => c + c).join('');
    return rgbToOklab([0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)));
  }
  m = /^rgba?\(([^)]+)\)$/.exec(t);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean).slice(0, 3);
    if (parts.length < 3) return null;
    return rgbToOklab(parts.map((p) => num(p, 255)));
  }
  m = /^oklch\(([^)]+)\)$/.exec(t);
  if (m) {
    const [L, C, H] = m[1].split(/[\s/]+/).filter(Boolean);
    if (H === undefined) return null;
    const l = num(L, 1);
    const c = num(C, 0.4);
    const h = (parseFloat(H) * Math.PI) / 180;
    return [l, c * Math.cos(h), c * Math.sin(h)];
  }
  return null;
}

export const deltaE = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);

export function toOklch([L, a, b]) {
  const C = Math.hypot(a, b);
  const H = ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  return { L, C, H };
}

export const formatOklch = (lab) => {
  const { L, C, H } = toOklch(lab);
  return `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${Math.round(H)})`;
};

// Every colour literal in a CSS or HTML text.
export function findColours(text) {
  return [...text.matchAll(/#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b|rgba?\([^)]*\)|oklch\([^)]*\)/g)].map((m) => m[0]);
}
