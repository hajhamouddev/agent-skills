# Syrian lexicon

**⚠️ This is the least-verified file in the skill, and it says so at the top rather than in a
footnote.** The research pass that produced most of its content stated plainly that its
lexical tables are *"largely `[INF]`… a checklist to verify, not a citation source."* Treat
every unmarked entry as a hypothesis with a high prior, not a fact.

**What would fix it:** Salamé & Lentin (in hand, **letter B only**), VICAV (3,799 lemmas, in
hand), Stowasser & Ani 1964 (~15,000 entries, not obtained), Barthélemy 1935–69 (not
obtained), and **Berlinches 2016's glossary**, which is the third part of her book and is
keyed to her own texts — not obtained.

**Evidence tags:** `[DOC]` read · `[ATT]` attested · `[MEAS]` measured · `[INF]` inference.

---

## 0 · ⚠️ Do not invent idioms

**The most dangerous failure in this file is not a wrong word. It is a plausible one.**

Writing a Damascene merchant, I produced:

> ✗ **إنت بدك تاكل خبز ولادي؟** — "do you want to eat my children's bread?"

A Damascene reader's verdict: *"ما سمعت حدا بحكي هيك من قبل"* — **I've never heard anyone say
that.** `[MEAS]` confirms: **0 occurrences** of that phrase or any near variant — تاكل خبز,
خبز ولادي, تاكل خبزي, لقمة عيشي, تقطع رزقي, رزق ولادي — all zero.

**It is built from real parts.** خبز, ولادي, بدك تاكل are all ordinary Syrian. The *idiom* is
invented. It sounds like something a merchant would say, which is exactly why it is dangerous:
**it passes every check in this skill.** No fuṣḥā marker, no wrong-variety marker, correct
spelling, correct syntax, high marker density. The linter scored the passage clean.

**The rule:**

> **Use only idioms you can point to.** The 119 proverbs in
> `corpus/derived/salame-lentin-proverbs-B.md` are attested. The formulas in
> `pragmatics.md` are attested. **Anything else that "sounds like an idiom" should be
> replaced with plain language**, which is never wrong, rather than invented, which sounds
> right and is not.

**Why this file especially.** A grammatical error is a form that breaks a rule, and rules can
be checked. A fabricated idiom breaks no rule — it invents a fact about what a speech
community says. Corpus silence cannot distinguish "rare" from "nonexistent" (§5), so the
only reliable guard is **not generating them in the first place**.

---

## 1 · The rule that prevents the commonest error

**A word is not "MSA" because it also exists in MSA.** Syrian draws continuously on
MSA-derived vocabulary, and the more abstract the topic the more of it appears.

> **A form is interference only if a Syrian writing naturally would produce *something
> else*.** Frequency in Syrian writing is the test — not presence in MSA.

Whole domains have **no dialect alternative at all** — institutions, abstractions, academic
fields, modern professional life. Dialectalising those produces something no Syrian would
write. The full false-positive list lives in `fusha-bleed.md` §4 and **must be consulted
before any lexical substitution.**

---

## 2 · Loanwords that are simply Syrian words now

Using the "proper" Arabic term for these reads as stilted or foreign.

**Turkish / Ottoman** — كندرة (shoe) · بوسطة (post) · صوبيا (stove) · أوضة (room) · دغري
(straight on) · **طز** (< *tuz* 'salt', shifted to 'unimportant' then 'good riddance') ·
the **‑جي** occupational suffix (قهوجي، كبابجي) `[DOC]` Nâbra §3.4; Berlinches records the
suffix as *-ži* `[DOC-loc]`

**French** — ديكور · غاتو · أبجور · بلكون · شوفير · مرسيم

**English** — تلفون · موبايل · كمبيوتر · أوتوستراد

**Italian** — بابور (boat / stove; Salamé & Lentin give four senses, an Italian etymology and
a proverb) `[DOC]`

**Syriac / Aramaic** — شوب (hot) · براني (outer). Berlinches calls the Aramaic-Syriac
substrate the most important single lexical contribution, and notes it left traces in
phonology, morphology **and syntax** `[DOC-loc: via Moscoso 2016]`

**Persian** — سرسري · شوربة

### ⚠️ A count worth not repeating

Halasi-Kun (1969) gives **~3,000** Turkish items for the Syrian dialects. **Procházka 2009
reports that roughly half are no longer in active use or have become unintelligible, and
declines to give a current figure** `[DOC-loc]`. Citing 3,000 as a present-day count is wrong.

`[MEAS]` A small counterweight to the usual emphasis: within **letter B** of Salamé & Lentin,
etymology tags run **French 69 · English 21 · Turkish 17 · Italian 13 · Persian 7 · Syriac 4
· Greek 4**. Letter B is biased toward French loans, so this is not a global distribution —
but the Turkish-dominant picture is not the whole one either.

---

## 3 · Idioms and proverbs

**119 Damascene proverbs with French glosses and usage notes** are extracted at
`corpus/derived/salame-lentin-proverbs-B.md` — from **letter B alone** of a dictionary whose
other letters are unpublished. Salamé & Lentin mark 274 proverb entries in that letter.

Samples `[ATT]`:

> **طولة البال بتهدّ الجبال** — "patience demolishes mountains", i.e. with patience one
> overcomes the hardest problems
> **كلب الباشا باشا** — "the pasha's dog is a pasha", of people whose power derives only from
> whom they stand near
> **الواحد بيعمل المنيح بيلاقي القبيح** — "you do good and are repaid badly"
> **كلمة بتاخدو كلمة بتجيبو** — "a word takes him, a word brings him back", of someone who
> changes his mind with whoever he is talking to

Note which are **pan-Syrian** and which are regionally restricted — the source does not
always say.

---

## 4 · Register-graded synonym sets

What lets a writer move along the register scale **deliberately** rather than by accident.

| concept | street | neutral | educated | fuṣḥā-only |
|---|---|---|---|---|
| good | — | **منيح** | كويس *(Palestinian-leaning `[MEAS]`)* | جيّد |
| a lot | — | **كتير** | — | كثير *(bleed)* |
| now | **هلأ** | هلق *(edited)* | — | الآن *(bleed)* |
| but | — | **بس** | لكن *(legitimate, `[MEAS]` ratio 2)* | بيد أنّ |
| salary | — | **معاش** | راتب | — |

⚠️ **Mostly `[INF]`.** This table is the shape the file needs; the rows need a dictionary.

---


### MSA plurals where the dialect uses a collective singular

`[NATIVE]` **بضائع is fuṣḥā; Syrian says بضاعة.** `[MEAS]` confirms — بضاعه **9** in the
dialect corpus against بضائع **0**, while البضائع appears **only** in encyclopedic Wp/apc (3).

> | | |
> |---|---|
> | ✗ | **البضائع الموجودة للشرا** — MSA broken plural |
> | ✓ | **البضاعة الموجودة للشرا** — collective singular |

**The pattern is worth generalising and has not been:** the dialect often uses a **collective
singular** where MSA reaches for a broken plural. An MSA plural in dialect text can therefore
be a bleed marker even when the *root* is shared and the word is otherwise ordinary — a class
of interference neither `fusha-bleed.md` nor this file currently lists. **Open.**


### Merchant and commercial register — the corpus is blind here

`[NATIVE]` A Damascene reviewer's corrections to a haggling scene:

| ✗ mine | ✓ theirs |
|---|---|
| أربعتعش ونص **جايتني** | **والله راس مالها عليّ** ١٤ ونص |
| **منشان خاطرك** | **كرمالك** |
| وما **عملها** معي | وما **أكرمني** |
| **مبروك** عليك *(on a sale)* | **مباركة إن شاء الله** |
| **اقعد اقعد** | **قعود** |

`[MEAS]` **كرمالك is strongly Syrian — SY 31 · other Levantine 3**, and منشان خاطرك is **0**.
This refines the earlier reading of bare كرمال as Lebanese-leaning: **the suffixed form is
Syrian; the bare form is more evenly spread.** A marker's suffixed and bare forms can point
opposite ways.

⚠️ **راس مالها, مباركة and قعود are all 0 in the corpus**, and that is not evidence against
them — **Shami is drama-heavy Twitter and Wp/apc is encyclopedic. Neither contains commercial
or haggling register at all.** Like the donor register in `register.md`, this is a genre the
corpora cannot see. `[NATIVE]` is the only evidence available and it is sufficient.

### ⚠️ Where the corpus is simply silent

**تازة vs طازة** — a Damascene reviewer reports **تازة** is commoner, both understood
`[NATIVE]`. **Both forms return 0 in both corpora.** The word does not appear, so the corpus
can neither confirm nor refute. Recorded as native judgement alone, and flagged because it
is a reminder that corpus silence is not corpus disagreement.

## 5 · False friends

Shared form, **different meaning, connotation or register** in one variety. The research pass
called these the most dangerous class for a writer and did not itemise them. **NO SOURCE
FOUND** for a compiled list.

This is a real gap and it is the first thing Stowasser or the Berlinches glossary would fill.

---

## 6 · What the resources in hand can and cannot do

| | can | cannot |
|---|---|---|
| **Salamé & Lentin** | Deep entries: senses, plurals, etymologies, proverbs, **obsolescence markers** (*v. de disp.*) | Letter B only |
| **VICAV** | 3,799 POS-tagged Damascene lemmas with roots and glosses | **Zero Arabic script** — Latin transliteration throughout, so no orthography, and lemma-level only |
| **Shami / Wp/apc** | Frequency and register evidence | Not dictionaries; no glosses, no senses |

**The single highest-value acquisition for this file is Berlinches 2016** — her glossary is
ordered by root, keyed to 243 pages of her own transcribed Damascene texts, and comes with an
onomastic index `[DOC-loc: via Moscoso 2016]`.
