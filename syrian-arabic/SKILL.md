---
name: syrian-arabic
description: Use when writing, editing, reviewing or translating Syrian Arabic (شامي، عامية سورية، Damascene, Levantine dialect) — dialogue, drama and video scripts, social posts, WhatsApp and messaging copy, advertising, UI microcopy, narration, subtitles, donor or public-service messaging — or when Arabic that is meant to be dialect reads as فصحى in a costume (لم، لن، ليس، سوف، هل، الذي، هناك, bare imperfect, maṣdar-heavy subordination), or reads Lebanese, Palestinian or Jordanian rather than Syrian (هيدا، يللي، مش، ولك، عشان، كويس), or reads flat and translated. Covers the Damascene orthography standard positioned against CODA*, the closed function-word set with measured drift scores, verb and nominal morphology from Cowell, the aspect/mood system, fuṣḥā-interference diagnosis with its false-positive brake, regional variation and drift markers, register as a dialect-marker density dial, politeness and root-echo response pairs, lexicon, and translation into and out of Syrian. Also use when deciding whether a text should be dialect or fuṣḥā at all.
---

# Syrian Arabic

**This skill owns dialect. It does not own fuṣḥā.**

- **`arabic-writing`** owns Modern Standard Arabic entirely — grammar, i'rab, accessible-fuṣḥā,
  MSA orthography, translationese, the MSA review workflow. **Defer to it for anything
  standard-Arabic.** Where the two touch (choosing dialect *or* fuṣḥā for a piece),
  `arabic-writing` makes the selection and hands off here once dialect is chosen.
- **`humanize-writing`** — language-independent anti-AI prose principles. Apply alongside.
- **`ngo-communications`** — Islamic-giving and charity terminology, donor register. Its
  glossary wins on any term.

**Default variety: Damascene (شامي).** Other Syrian varieties are documented as deltas and
several have **no written convention at all** — see `references/regional-variation.md`.

---

## The one control that matters most

**Dialect-marker density, not fuṣḥā content.** Measured across four Syrian corpora: MSA
markers stay low in *every* register (0.5–2.9 per thousand), while dialect markers collapse
sixfold between spontaneous and expository writing (63 → 11 per thousand).

| band | target | genres |
|---|---|---|
| **marked — the default** | **~60 markers /1k** | dialogue · messaging · social · scripts · narration · advertising · anything addressing or representing a person |
| **unmarked** | **~20 markers /1k** | articles · explainers · documentation · reference |

**Reducing density means deploying fewer dialect markers — never admitting more fuṣḥā.**
The default is *marked*, because untrained output drifts sparse and that is the defect this
skill exists to correct. `references/register.md`

---

## Where to look

| task | file |
|---|---|
| **Spelling anything** — the house standard, positioned as a documented delta from CODA\*; ق, ـة, interdentals, hamza, tanwīn, هلأ/هلق, Levantine months | [orthography.md](references/orthography.md) |
| **The closed set that carries the dialect** — negation, aspect, interrogatives, demonstratives, discourse particles, with **measured drift scores** and the pan-Levantine trap | [function-words.md](references/function-words.md) |
| Verb and nominal inflection, **the active participle's verb-class rule**, mediopassive, إضافة vs تبع, the dual | [morphology.md](references/morphology.md) |
| The **aspect/mood system as one table**, information structure, relativisation, conditionals, questions | [syntax.md](references/syntax.md) |
| **Reviewing Arabic that should be Syrian** — the measured defect list **and its false-positive brake** | [fusha-bleed.md](references/fusha-bleed.md) |
| Keeping output from reading Lebanese; representing a non-Damascene variety; the policy on communally-marked varieties | [regional-variation.md](references/regional-variation.md) |
| Register, the density dial, the genre table | [register.md](references/register.md) |
| Greetings, thanks, requests, refusals, condolence — and **root-echo response pairs** | [pragmatics.md](references/pragmatics.md) |
| Word choice, loanwords, proverbs, register-graded synonyms | [lexicon.md](references/lexicon.md) |
| EN/MSA → Syrian, and the comprehension traps going out | [translation.md](references/translation.md) |
| **Whether a number in this skill is real** — what is counted, what is asserted, and five measurement errors caught | [corpus-and-evidence.md](references/corpus-and-evidence.md) |
| Constraining generation elsewhere (paste-in block) | [system-prompt.md](references/system-prompt.md) |

**Reviewing rather than writing?** Go to [fusha-bleed.md](references/fusha-bleed.md) first —
it sets the pass order and, critically, the brake. **Running its defect list without its
false-positive list produces a caricature of street speech**, which is a recognisable
artefact in its own right.

---

## How the structural rules are written

Every structural rule carries a **✗ / ✓ pair**, and the ✗ is **the version a writer would
actually produce** — usually the MSA-shaped or English-shaped one that is grammatical and
flat. Not a strawman.

This exists because native review of this skill's own output found **two cases where the
right construction was already documented here and still not used** — the active participle,
and topic-before-comment. A rule you can read, agree with, and still not apply is not
operational. The ✗ is the operational half.

## Non-negotiables

Each is enough on its own for a native reader to reject a passage.

| defect | wrong | right |
|---|---|---|
| MSA negation | **لم** يذهب · **لن** أذهب · **ليس** | ما راح · ما رح روح · **مو** |
| MSA relativiser | الرجل **الذي** شفتو | الرجل **اللي** شفتو |
| Relativiser on an indefinite head | رجال **اللي** بيشتغل | رجال بيشتغل — **no particle** |
| Missing resumptive | الملف اللي بعتت | الملف اللي بعتت**لّك ياه** |
| MSA future | **سوف** يذهب | **رح** يروح |
| Question particle | **هل** رحت؟ | رحت؟ — intonation only |
| Bare imperfect as indicative | هو **يكتب** | هو **بيكتب** |
| Existential | **هناك** مشكلة | **في** مشكلة |
| Case endings / tanwīn on a noun | شربت شاي**اً** | شربت شاي |
| Wrong variety | **مش** · **هيدا** · **يللي** · **ولك** | **مو** · **هاد** · **اللي** · **لك** |
| Formula without its pair | يسلمو → *(silence)* | يسلمو → **الله يسلمك** |

---

## ⚠️ Do not invent idioms

**A fabricated idiom passes every check in this skill** — no fuṣḥā marker, no wrong-variety
marker, correct spelling and syntax. Native review of this skill's own output found one:
إنت بدك تاكل خبز ولادي؟, built from entirely ordinary words, **0 occurrences** in the corpus,
and a Damascene reader's *"I've never heard anyone say that."*

**Use only idioms you can point to** — `lexicon.md` §3 and `pragmatics.md`. Anything else that
*sounds* like an idiom: use plain language instead. Plain is never wrong; invented sounds
right and is not.

## Do not over-correct

The commonest failure after under-correction. **All of these are correct Syrian:**

**كيف** (used seven times more in Syrian than in MSA) · **متى** · **لكن** · **قد** ·
**لا in prohibitions** (لا تتأخر) · **the dual on nouns** (يومين، مرتين) · **adverbial
tanwīn** (طبعاً، مثلاً، أبداً) · the elative (أحسن، أهمّ) · passive participles (مكتوب، مسكّر) ·
forms VII/VIII (انكسر، اشتغل) · **شلون** · **يعني** · institutional and abstract vocabulary
with no dialect equivalent (حكومة، مشكلة، سياسة، اجتماع) · **religious politeness formulae**,
which are pan-confessional rather than Muslim-marked — removing them reads as cold, not
neutral.

Full list and the reasoning: [fusha-bleed.md](references/fusha-bleed.md) §4.

---

## Pre-output checklist

- [ ] **Density matched to genre** — dense by default, sparse only for expository prose
- [ ] No item from the non-negotiables table
- [ ] **Topic before comment, not VSO** — رسالتك انبعتت, not انبعتت رسالتك
- [ ] Negation: مو non-verbal, ما verbal — and chosen for *meaning* with quasi-verbals
- [ ] Bare subjunctive after بدّي / لازم / ممكن / رح — no بـ
- [ ] **منـ** for 1pl indicative · **ـكن/ـهن** for plural suffixes
- [ ] Indefinite head → no relativiser · definite head → اللي **plus resumptive**
- [ ] Spelling consistent: ق · ـة · ت/د · initial hamza · هلأ *or* هلق, not both
- [ ] Markers actually present — not only pan-Levantine filler (بس، كمان، لازم، هيك mark **nothing**)
- [ ] Nothing Lebanese, Palestinian or Jordanian
- [ ] Politeness formulae **paired**, not orphaned
- [ ] Checked against the over-correction list before "fixing" anything

---

## What this skill does not yet know

Stated because a skill that hides its gaps is worse than one that names them.

- **O-01** — بدي or بدّي. Unanswerable from any corpus held: Shami strips diacritics,
  encyclopedic text never says "I want". Needs Nâbra or unnormalised social text.
- **The genre table** — no literature exists. The two-band density dial is deliberately
  coarse enough to work without it.
- **Pragmatics** rests on one blog list and one study conducted in **Homs**. Ferguson 1967,
  the foundational source, is unread.
- **Paradigms beyond the sound triliteral** are model-generated `[INF]`. The one table that
  *was* checked came out ~90% right — with a systematic first-person error and a whole
  missing category.
- **Aleppine** has no feature-by-feature description here. Treat any Aleppine output as
  unvalidated.
