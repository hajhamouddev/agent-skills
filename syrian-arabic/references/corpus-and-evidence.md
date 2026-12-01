# Corpus and evidence

Which claims in this skill are **counted**, which are **asserted**, and which are neither.
Every number elsewhere in these files traces to a script here that can be re-run.

**The short version:** the structural description is documented from Cowell (1964) and
Berlinches (2016, at second hand). The orthography and marker claims are measured on
~660,000 tokens. The paradigms beyond the sound triliteral, the pragmatics, and the whole
genre table are **not yet verified** and say so where they appear.

---

## 1 · Corpora

| corpus | size | what it is | licence |
|---|---|---|---|
| **Shami** | 66,082 records · 523,619 SY tokens + 400,830 LB/PS/JO | Twitter, keyword- and hashtag-collected. Drama-heavy. | Apache-2.0 |
| **Wp/apc articles** | 4,432 records · 135,388 tokens | The complete North Levantine Wikipedia, 2,827 pages | CC BY-SA |
| **Wp/apc Syrian-leaning** | 1,404 records · 51,557 tokens | Split from the above on measured markers | CC BY-SA |
| **Wp/apc style guide** | 830 records · 9,261 tokens | Wikipedia's own guidelines, translated into Levantine | CC BY-SA |
| **Cowell 1964** | 62,593 lines, 587 pp. | The canonical Damascene grammar, full OCR | public IA item |
| **VICAV Damascus** | 3,799 entries | POS-tagged lemma inventory, **Latin transliteration only** | CC BY 4.0 |
| **Salamé & Lentin** | 284 pp., 142K words | The only modern Damascene dictionary. **Letter B only** | open, IFPO |
| **CAMeL MSA / DA** | 9.9B / 5.8B tokens | Frequency lists, for contrast | open |

### ⚠️ Capability — what each corpus physically cannot answer

A corpus cannot answer questions about distinctions its preprocessing destroyed, and
counting anyway produces **fake zeros that read as findings**.

| | diacritics | ة | word-initial hamza |
|---|---|---|---|
| **Shami** (all four files, identically) | ✗ 0 | ✗ 0 | ✗ **0.00%** of 97,603 initial alifs |
| **Wp/apc** | ✓ 841 | ✓ 30,895 | ✓ 20.3% |
| **VICAV** | — | — | — **zero Arabic script at all** |

The analyzer tests this before counting and **excludes** — never zero-counts — what the
corpus cannot represent. When only some variants of a group are excluded, **shares are
suppressed**, because a share over the survivors reads as a preference and is an artefact.

**Shami's four files are normalised identically**, so cross-variety comparison is valid even
for folded forms. The folding only bites when comparing Shami against an *un*-normalised
corpus.

---

## 2 · Derived tables

Each is produced by a script; re-run it and the number changes only if the corpus did.

| table | script | answers |
|---|---|---|
| `shami-variant-counts.md` | `analyze/variants.py` | orthography variants, drift markers, 4-way |
| `apc-wiki-articles-variant-counts.md` | same | the questions Shami cannot represent |
| `apc-sy-variant-counts.md` | same | the same, on Syrian-leaning text only |
| `apc-dialect-split.md` | `analyze/dialect_score.py` | the SY/LB split, and the O-08 register test |
| `syrian-function-words.md` | `analyze/function_words.py` | F-17, the ranked closed set with drift |
| `syrian-distinctive.md` | `analyze/distinctive.py` | Syrian vs Levantine, vs MSA, and the bleed list |
| `salame-lentin-proverbs-B.md` | extraction | 119 Damascene proverbs with glosses |

---

## 3 · ⚠️ Errors caught — read this before trusting any number

Five measurement errors were made and caught during this work. They are recorded because
**the same errors are easy to repeat**, and because each one produced a confident,
plausible, wrong result.

**1 · Raw counts across corpora of different sizes.** The four Shami files differ by up to
5×. Three conclusions were withdrawn on normalising to rates per million: كرمال looked
Syrian-leaning and is Lebanese-leaning; يلي looked Syrian and is Lebanese-leaning; لك was
reported at 25× and is 5×.

**2 · A presence test standing in for a representability test.** Shami's Syrian file contains
188 hamza characters, so "is hamza present?" passed — yet it has **zero word-initial hamza**.
Seven items (أن، إن، أين، أيضا، إلى، أمام، إذ) were scoring as *absent from Syrian* when they
were merely **invisible**. أن was reported as the strongest bleed marker at ratio 6,500. It
was an artefact.

**3 · Per-million rates off a tiny corpus.** One occurrence in 9,261 tokens reads as 108/M,
which looks like a finding. Groups under n=20 are now flagged and raw counts print beside
every rate.

**4 · Ratios with a near-empty denominator.** ماني was reported at "150× drift" off **n=2** in
the contrast corpus. Ratios below n=10 in the contrast now print **"absent (n=…)"** instead.

**5 · Open-vocabulary distinctiveness on topically-unmatched corpora.** Ranking all words by
Syrian-vs-Levantine rate returned **TV-drama character names** (يارا، طارق، ديما) and drama
verbs. The same approach against MSA returned **web-forum and laser-surgery advertising**
from the CAMeL corpus. No threshold fixes this; the fix is to constrain the candidate set,
which is why F-17's inventory is curated and only its *ranking* is measured.

**The pattern in all five: partial or incomparable data presented as complete.** Each fix was
made structural in the analyzer rather than patched in the output.

---


### ⚠️ A drift marker I had backwards

`[MEAS]` per million: **هاي — SY 684 · PS 1,182 · JO 2,441.** It is **3.6× commoner in
Jordanian than Syrian**, so it is a *southern* form, and `regional-variation.md` listed it
among the Syrian markers. **Caught by a Damascene reviewer**, who gave **هيّ / هي** as the
form, which matches Berlinches's *hayy(e)* `[DOC-loc]` and the Wikipedia demonstrative table's
"هيّ (Syria)".

**هاد is genuinely Syrian** — 2,693/M against Lebanese 87/M, a 31× ratio. The masculine was
right and the feminine was wrong.

**Why it slipped:** I checked هاد against Lebanese, saw a clean 31× result, and carried the
whole demonstrative set across without checking each member against *all three* neighbours.
هاي is unremarkable against Lebanese and only reveals itself against Jordanian.

**The lesson for the marker lists:** a set is not a unit. **Each member needs its own
four-way check.**

### معد — attested by a speaker, not by the corpus

`[NATIVE]` A reviewer gives **معد** as a contraction of ما عاد. `[MEAS]` **0 occurrences**;
ما عاد runs 349. Spoken contraction, not written — recorded as native-only, like صرلي before
the corpus confirmed that one.

## 4 · Source access — what was read, and what was not

| source | status |
|---|---|
| **Cowell 1964** | ✅ full text. **16 claims verified**; 2 corrections, 1 NO SOURCE FOUND answered |
| **Berlinches 2016** | ⚠️ **book not read.** Findings known **feature by feature** via Moscoso García's 2016 review, read in full |
| **Salamé & Lentin** | ✅ letter B read and mined. Letters T, Ž, Ḥ, X, D drafted but unpublished |
| **Nâbra** | ❌ **not obtained** — gated behind a request form. The **only** source that can answer O-01 (بدي/بدّي), since encyclopedic corpora never say "I want" |
| **Behnstedt, *Sprachatlas*** | ❌ print-only, German, 1,037 pp. Reached **only at second hand** |
| **Ferguson 1967** | ❌ **not read.** The whole pragmatics inventory rests on one non-peer-reviewed blog and one DCT study run in **Homs, not Damascus** |
| **MADAR** | ❌ the archive.org item is a **page scan**, not the dataset |

---

## 5 · What is asserted, not counted

Say so wherever these appear:

- **Paradigms beyond the sound triliteral** — بدّ-, عم, prepositions with suffixes, and the
  weak/hollow/doubled classes. Model-generated. The one table that *was* checked came out
  ~90% right with a **systematic first-person error and a missing imperative** — assume the
  same rate here.
- **Severity rankings** in `fusha-bleed.md` — the *items* are documented, the Fatal/High/
  Moderate *bands* were a researcher's judgement before measurement, now partly confirmed.
- **Texture diagnostics** — maṣdar density, connective load, "zero extraposition means
  translated". `[INF]`. Cowell describes the forms, not their frequency.
- **The entire genre table** in `register.md`. **No literature exists.** It is `[NATIVE]` or
  it is nothing.
- **Regional claims** sourced to Nâbra. Its sub-corpora are small and register-skewed —
  Damascus 17,274 tokens, but **Mardin 1,575** (folklore song lyrics), Hama 2,322,
  Suwayda 3,150. Nâbra itself lists annotator unevenness as a limitation.

---

## 6 · Re-running

```bash
python3 -m pytest tests/ -q                                   # 20 tests
python3 -m corpus.analyze.variants corpus/raw/shami.jsonl
python3 -m corpus.analyze.function_words
python3 -m corpus.analyze.distinctive
python3 -m corpus.analyze.dialect_score corpus/raw/apc_wiki_articles.jsonl
```

Raw corpora are gitignored — licensing and size. **Derived tables are committed**, so every
number in this skill has a visible provenance and a reproduction path.
