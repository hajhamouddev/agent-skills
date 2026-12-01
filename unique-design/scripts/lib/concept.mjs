// Shared reader for concept.md. Tables: one row per line; a literal pipe is written \|.
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROWS = [
  'text-link', 'standalone-link', 'button-primary', 'button-secondary', 'nav', 'heading',
  'list', 'steps', 'numbers', 'form-field', 'icons', 'section-break', 'quote',
  'image-frame', 'focus', 'states', 'not-found', 'page-loading', 'page-transition', 'motion', 'footer',
];
export const NEVER_PLAIN = ['text-link', 'button-primary', 'steps', 'numbers', 'not-found'];
export const REGIONS = ["The client's own", 'The work itself', 'The culture around it'];
export const MARK_HEADERS = ['Mark', 'Form', 'Meaning', 'Source', 'Limit'];
export const ROW_HEADERS = ['Row', 'Marks', 'Form', 'Shows', 'States', 'Loudness', 'Lives in'];
export const PAGE_HEADERS = ['Order', 'Section', 'Kind', 'Marks', 'Answers'];
export const TAKEN_HEADERS = ['Company', 'Colour', 'OKLCH', 'Seen', 'Source'];
export const ASSET_HEADERS = ['Asset', 'Section', 'Source', 'Why', 'Cost', 'Rights', 'Approved'];
export const ASSET_SOURCES = ["client's own", 'commissioned photo', 'commissioned illustration', 'commissioned 3d', 'stock', 'generated', 'drawn in code', 'none'];
export const CORRECTION_HEADERS = ['#', 'Date', 'Axis', 'Element', 'Shown', 'Owner said', 'Changed to', 'Rule'];

export function splitSections(text) {
  const sections = new Map();
  let current = null;
  for (const line of text.split(/\r?\n/)) {
    const m = /^## (\d+)\.\s+(.*)$/.exec(line);
    if (m) {
      current = { title: m[2].trim(), lines: [] };
      sections.set(Number(m[1]), current);
    } else if (current) {
      current.lines.push(line);
    }
  }
  return sections;
}

export function subsection(lines, name) {
  const out = [];
  let inside = false;
  for (const line of lines) {
    const m = /^### (.*)$/.exec(line);
    if (m) inside = m[1].trim().toLowerCase() === name.toLowerCase();
    else if (inside) out.push(line);
  }
  return out;
}

export const bullets = (lines) =>
  lines.map((l) => /^\s*[-*]\s+(.*)$/.exec(l)).filter(Boolean).map((m) => m[1].trim()).filter(Boolean);

export const numbered = (lines) =>
  lines.map((l) => /^\s*(\d+)\.\s+(.*)$/.exec(l)).filter(Boolean).map((m) => ({ n: Number(m[1]), text: m[2].trim() }));

const SEPARATOR = /^[\s|:-]+$/;

function cells(line) {
  const body = line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '');
  return body.split(/(?<!\\)\|/).map((c) => c.replace(/\\\|/g, '|').replace(/`/g, '').trim());
}

export function parseTable(lines) {
  const tableLines = lines.filter((l) => l.trim().startsWith('|'));
  if (tableLines.length < 2) return null;
  const headers = cells(tableLines[0]);
  const body = tableLines.slice(1).filter((l) => !(SEPARATOR.test(l) && l.includes('---')));
  const badRows = [];
  const rows = body.map((l, i) => {
    const c = cells(l);
    if (c.length !== headers.length) badRows.push(i + 1);
    return Object.fromEntries(headers.map((h, j) => [h, c[j] ?? '']));
  });
  return { headers, rows, badRows };
}

export const isBlank = (value) =>
  !value || !value.trim() || /^<[^>]*>$/.test(value.trim()) || /\b(TODO|TBD)\b/.test(value);

// Node resolves the main module through symlinks, so compare real paths on both sides.
export function isMain(metaUrl) {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(metaUrl));
  } catch {
    return false;
  }
}
