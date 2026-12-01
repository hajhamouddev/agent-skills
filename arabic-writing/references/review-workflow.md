# Reviewing Arabic Text

How to check Arabic someone else wrote — or your own draft — in a defined order, against a defined
taxonomy, reported in a form the writer can act on. The rest of this skill tells you what good Arabic
is; this file is the procedure for finding where a text isn't.

## 1. The passes, in order

Professional Arabic review is already a staged craft with named stages:
**تدقيق إملائي** (spelling) → **تدقيق لغوي** (grammar and usage) → **مراجعة أسلوبية** (style) →
**تحرير** (substantive editing) → **مراجعة الترجمة** (bilingual check). As the trade puts it,
*كل محرر مدقق، وليس كل مدقق محرراً* — and تحرير takes roughly three times as long per page.

**Run the passes in this order:**

| # | Pass | Looks for |
|---|---|---|
| **0** | **Meaning / accuracy** | Is it true, complete, and internally consistent? Facts, numbers, names, claims, sourcing |
| 1 | Grammar — تدقيق لغوي | Agreement, i'rab, broken plurals, kana/inna, transitivity, negation, tense |
| 2 | AI fingerprints | Formulaic openings and closings, transition density, calques, hollow verbs, emotional inflation, uniform sentence length (a readability problem — [measuring §3](measuring-arabic-style.md): it does not detect machine Arabic) |
| 3 | Lightness | Maṣdar stacking, filler, verb–subject distance, idafa chains, archaic lexis |
| 4 | Register & variety | Genre conformance, person/address consistency, fuṣḥā vs. dialect consistency |
| 5 | Structure — تحرير | Ordering, flow, redundancy, section balance, headings |
| 6 | Final proof — تدقيق إملائي | Hamza, ة/ه, ى/ي, punctuation, spacing, numerals, bidi, typography |

**Why this order.** Pass 0 goes first because a sentence that is *wrong* should not be grammared,
styled, or restructured — fixing meaning last wastes every pass before it. Grammar precedes style
for the same reason: restyling a sentence that must be re-grammared is wasted work. Proofing is last
because it is the pass most easily invalidated by any edit above it, which is also why publishing
treats proofreading as the final pre-publication sweep.

**Translated text** adds a bilingual revision against the source. ISO 17100:2015 requires
translation → self-check → **revision by a second qualified linguist (mandatory)** → optional
domain review → proofreading. For original Arabic, drop the bilingual step but **keep the principle:
an independent second reader for anything published under a signature.**

## 2. Error taxonomy

Merged from ARETA (Belkebir & Habash, CoNLL 2021 — 7 classes differentiated into 32 tags, 85.8%
micro-F1 on the Arabic Learner Corpus) and MQM:

| Code | Class | Covers |
|---|---|---|
| **ACC** | Accuracy / meaning | Factual error, omission, addition, unsupported claim, mistranslation |
| **ORTH** | Orthography | Hamza (قطع/وصل and seating), ة/ه, ى/ي, spelling, wrong word merge or split |
| **MORPH** | Morphology | Wrong pattern, defective conjugation, broken-plural form |
| **SYNT** | Syntax | Agreement, case, definiteness, word order, preposition, idafa |
| **SEM** | Semantics | Wrong word choice, broken collocation, calque |
| **PUNC** | Punctuation | Wrong or missing marks, Latin marks in Arabic, spacing |
| **TERM** | Terminology | Wrong term, or inconsistent with the glossary |
| **STYLE** | Style & register | AI fingerprints, حشو, register mismatch, person/address drift, variety drift |
| **LOC** | Locale & rendering | Numerals, dates, currency, bidi breakage, RTL layout |

## 3. Severity

| Level | Definition | Action |
|---|---|---|
| **S1 Blocking** | Changes meaning, is factually wrong, or creates legal/reputational risk — a reversed negation, a wrong figure in a contract, dialect in a signed religious appeal, a claim the org isn't qualified to make | Must fix before publication |
| **S2 Major** | Clear grammatical or orthographic defect, or terminology inconsistency a competent reader will catch. Credibility damage without meaning change | Fix before publication |
| **S3 Register/consistency** | Register mismatch, person/address drift, variety drift, AI fingerprint, heaviness | Fix unless triaged; **always surface** |
| **S4 Advisory** | The original is correct; the suggestion is tightening or preference | Author's discretion |

The ladder is **meaning-changing > grammatical defect > register mismatch > stylistic preference**,
which matches MQM's impact-based logic.

## 4. Fix silently or surface?

**The test: if the fix has exactly one correct answer and touches neither meaning nor voice, fix it
silently and log it. Otherwise surface it.**

| Fix silently (log, don't bury) | Surface to the author |
|---|---|
| Hamza, ة/ه, ى/ي, spacing, punctuation | Anything where meaning could shift |
| Mechanical consistency — function-word spelling, numeral style, date format | Any change to voice, argument, or emphasis |
| Unambiguous agreement slips | Register and variety decisions (S3) |
| Bidi and locale fixes | Instruction-form or address-policy changes — these are policy, not typos |
| | Every S4 suggestion |

A reviewer who silently rewrites voice has stopped reviewing and started drafting.

## 5. Report

```
Document · target genre · variety · date · verdict [approved / approved with edits / blocked]

Counts: S1 __  S2 __  S3 __  S4 __      Fixed silently: __

#  | Location    | Class | Sev | ❌ was | ✅ now | Why | Silent/Surface
```

Close with three things the writer actually needs: **what is blocking**, **what was changed silently**,
and **what decisions are waiting on them**.

## 6. Worked reviews

### A — Technical article

❌ `في هذا المقال سوف نقوم بشرح كيفية تثبيت الحزمة و التي تعتبر واحدة من أهم الأدوات.`

| # | Class | Sev | Finding | Action |
|---|---|---|---|---|
| 1 | STYLE | S3 | `سوف نقوم بشرح` — light-verb padding → `نشرح` | Surface (touches voice) |
| 2 | STYLE | S3 | `و التي تعتبر واحدة من أهم` — calque + padding → `وهي من أهم` | Surface |
| 3 | ORTH | S2 | `و التي` — proclitic detached → `والتي` | Silent |

✅ `نشرح في هذا المقال كيفية تثبيت الحزمة، وهي من أهم الأدوات.`

### B — UI string set

❌ `[1] الحفظ  [2] أنتِ غير متصلة بالانترنت  [3] إلغاء  [4] ادخل كلمة السر`

| # | Class | Sev | Finding | Action |
|---|---|---|---|---|
| 1 | STYLE | S1 | `[2]` gendered second-person address in a status string — against policy → `لا يوجد اتصال بالإنترنت` | Surface (policy) |
| 2 | STYLE | S3 | `[1] الحفظ` vs. `[4] ادخل` — masdar and imperative mixed across the same control type. Hold one convention → `حفظ` / `إدخال كلمة المرور` | Surface (policy) |
| 3 | ORTH | S2 | `الانترنت` → `الإنترنت`; `ادخل` → `أدخِل` (hamzat qaṭʿ) | Silent |
| 4 | TERM | S4 | `كلمة السر` vs. `كلمة المرور` — pick the glossary term | Surface |

✅ `[1] حفظ  [2] لا يوجد اتصال بالإنترنت  [3] إلغاء  [4] كلمة المرور`
Blocking: 1. Register verdict: instruction-form convention must be set and applied across all screens.

### C — Donor appeal

❌ `تبرّع دلوقتي وكفالة يتيم فرض عليك.`

| # | Class | Sev | Finding | Action |
|---|---|---|---|---|
| 1 | STYLE | S1 | Dialect (`دلوقتي`) in a charity appeal invoking religious duty under an institutional signature — hard exclusion | Surface, blocking |
| 2 | ACC | S1 | `فرض عليك` states a religious ruling. Unless the organisation is a fatwa authority, it may not issue one | Surface, blocking |
| 3 | STYLE | S3 | Keep the warmth and the direct address, in fuṣḥā, donor as the one who acts | Surface |

✅ `تبرّع اليوم؛ بكفالتك لليتيم تصنع أثراً يبقى.`
Blocking: 2. Variety verdict: fuṣḥā required. *(Islamic-giving wording is governed by
**ngo-communications** — its glossary and dignity rules win over anything here.)*

## 7. Governance

- **Lock the glossary before drafting** for docs, UI, and legal work — Microsoft's rule is not to start
  until the glossary is final. Terminology fixed late is terminology fixed everywhere, twice.
- **Independent second reviewer** for anything published under a signature (the ISO 17100 principle,
  carried over to original text).
- **Track S1 escapes.** If blocking errors reach production, Pass 0 is being skipped — that is the
  diagnostic, not "be more careful."
