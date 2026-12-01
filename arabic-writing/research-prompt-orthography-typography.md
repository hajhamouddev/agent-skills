# Deep Research Task: Arabic Orthography, Conventions, and Digital Typography

> **Not a reference file.** Research brief, pasted into a deep-research tool. Not
> linked from SKILL.md so it is never loaded as skill content.

## Objective

Produce a complete, operational specification for **how Arabic text is spelled,
punctuated, numbered, dated, and rendered** — covering both the orthographic rules a
writer must know and the digital/RTL mechanics that break Arabic on the web. Rules with
testable triggers, ❌/✅ examples, and sources.

## Do not re-derive

My existing grammar reference has a thin §12 covering only: ة vs. ه, hamza-on-alif
(مبدأ), a note that tashkeel must be full or absent, the Arabic comma and «» quotes,
and a ban on the em dash. Everything below goes beyond that. Do not restate grammar
(agreement, i'rab, plurals, passive, negation) — that is covered elsewhere.

## Research questions

### A. The orthography rules AI and humans actually get wrong

1. **همزة الوصل vs. همزة القطع** — give the full decision procedure (by word class: verb
   form and its maṣdar, nouns, the definite article, imperatives, the ten fixed
   وصل nouns), not just examples. Then the high-frequency error list, including the
   أن/إن pair, ابن/بن, استخدام, اسم, انطلاق, أخذ/آخذ.
2. **ألف مقصورة vs. ياء** (على/علي, إلى, حتى, مصطفى, يحيى/يحيي) — the rule, the
   diagnostics, and the Egyptian print convention of writing ى as ي: is it an error, a
   regional convention, or acceptable variation? What do the major style guides say?
3. **Hamza seating** — يقرأون/يقرؤون, مسؤول/مسئول/مسؤل, شؤون, رئيس, بطيء, أسئلة. Which
   variants are sanctioned by مجمع اللغة العربية, which by which national academy, and
   which are simply wrong? Give one recommendation per contested word plus the reason.
4. **تاء مربوطة / تاء مبسوطة / هاء** beyond the basic case — plurals, verbs ending in ت,
   pronoun suffixes, and the أبو/أبا/أبي family.
5. **لام الشمسية والقمرية**, spacing around و and the other prefixed particles, and the
   handful of orthographic joins that are habitually written wrong.
6. Any other orthographic error class that Arabic proofreaders report as most frequent —
   find the actual لغوي/تدقيق sources rather than guessing.

### B. Punctuation

7. Full Arabic punctuation inventory and its rules from authoritative sources: ، ؛ ؟ :
   «» " " ( ) … — including quotation **nesting**, the ellipsis, the colon before quoted
   speech, and the ban on the em dash. Where do Arabic style guides disagree?
8. Which English punctuation habits should be actively refused in Arabic body text
   (semicolon overuse, dashes as parentheticals, Oxford-comma lists, title case)?

### C. Tashkeel

9. My current rule is binary: fully vocalise or omit entirely. Test that. What do
   professional Arabic publishers and style guides actually do about **selective**
   tashkeel — disambiguating homographs, marking passive vs. active, rare words, proper
   names, the شدّة? Is partial tashkeel a defect or standard practice? Produce a
   defensible rule.
10. Rendering reality: how reliably do common web fonts and screen readers handle
    diacritics, and does that change the recommendation for digital text?

### D. Numbers, dates, names

11. **Numerals** — Arabic-Indic (٠١٢٣) vs. Western (0123): what is actual regional
    practice (Maghreb vs. Mashriq vs. Gulf), what do major Arabic publications use, and
    what is the pan-Arab-safest default for a web article? Cover CSS/typographic control
    (`font-variant-numeric`, font-level digit substitution) and the failure modes of
    mixing.
12. Number formatting: thousands and decimal separators in Arabic, percentages and the
    ٪ sign placement, currency, ranges, measurements and units, ordinals, and the
    agreement rules for numbers with counted nouns (the notorious 3–10 gender reversal)
    — including how these interact with digits rather than spelled-out numbers.
13. **Dates** — Gregorian month names differ by region (كانون الثاني / يناير,
    تشرين الأول / أكتوبر): what is the pan-Arab-safe choice? Dual Hijri/Gregorian
    conventions, the correct order and formatting, هـ/م markers, and how to write a date
    range or a year span in RTL.
14. **Foreign names and technical terms (نقحرة)** — what standards exist (ISO 233 in
    reverse, ALA-LC, مجمع اللغة العربية recommendations, دليل الجزيرة, BBC Arabic
    practice), where do they conflict, and what does actual publishing practice do?
    Give a decision procedure plus a table of high-frequency names/terms. Cover
    acronyms (transliterate, translate, or leave Latin?) and first-mention gloss
    patterns for technical terms.

### E. Bidi and digital rendering

15. A practical **bidirectional-text cheat sheet for authors and web developers**: what
    the Unicode Bidirectional Algorithm does with neutral characters; why parentheses,
    brackets, quotes, colons, and slashes jump position next to Latin text or digits;
    mirroring; how mixed Arabic/Latin runs and Arabic text containing URLs, code,
    filenames, versions (v2.1), or math break. For each failure: the fix, using
    isolates (U+2066–U+2069), RLM/LRM, `dir="auto"`, `<bdi>`, and CSS `unicode-bidi`.
    Give copy-pasteable examples of the broken and fixed forms.
16. **Unicode hygiene before publishing**: normalisation (NFC), Arabic Presentation
    Forms (U+FB50–, U+FE70–) that must be normalised away, tatweel/kashida (U+0640),
    ZWJ/ZWNJ, non-breaking space usage, the Allah and لا ligatures, Arabic-Indic vs.
    Extended Arabic-Indic digit ranges, and stray bidi control characters. Produce a
    pre-publish cleanup checklist and the regex/normalisation steps to implement it.
17. **Web typography for Arabic**: line-height and why Arabic needs more than Latin;
    effective font size relative to a Latin counterpart; font choices that actually
    render diacritics correctly; justification and why CSS kashida justification is
    unreliable; why `letter-spacing` must never be applied to Arabic; `text-align:
    start`, logical CSS properties, and RTL layout mirroring rules (what mirrors, what
    does not — icons, charts, progress, media controls, numbers). Cite W3C
    Internationalization and Material/Apple RTL guidance.

## Deliverables

1. **Orthography rule set** — decision procedures for §A, plus an error table
   (❌ / ✅ / rule / authority) covering the highest-frequency cases. Aim wide.
2. **Punctuation spec**, including the contested points and a single recommendation each.
3. **A selective-tashkeel rule** replacing my current all-or-nothing rule, with sources.
4. **Numbers / dates / نقحرة policy** — one recommended default per decision, with the
   regional practice it overrides and why.
5. **Bidi cheat sheet** — symptom → cause → fix, with runnable HTML/CSS snippets.
6. **Pre-publish normalisation checklist** — mechanical, scriptable, with the exact
   codepoints and transformations.
7. **Integration recommendation** — proposed reference filename and outline, plus which
   lines of the existing grammar §12 to replace.

## Method and quality constraints

- Cite everything with a resolvable URL or full bibliographic reference; never invent a
  standard, a codepoint, a rule, or an authority. Label editorial judgement
  `[judgement]`.
- For every codepoint or CSS/HTML mechanism claimed, cite the Unicode standard, W3C, or
  MDN — and state the actual codepoint value.
- Where academies, style guides, or regional practice conflict, present the positions
  and then recommend one, with reasoning.
- Prioritise Arabic-language sources for orthography (academy resolutions, Arabic
  proofreading references, دليل الجزيرة); prioritise Unicode/W3C/MDN for rendering.
- Every rule must be falsifiable by inspection.
