# Register

**Evidence tags:** `[DOC]` read · `[DOC-loc]` located, not read · `[MEAS]` measured ·
`[NATIVE]` the author's expert judgement · `[INF]` inference.

---

## 1 · R-00 resolved — and the original question was mis-posed

The question was: **pure dialect, or dialect with MSA incursions?** Measurement says that is
the wrong axis `[MEAS]` `corpus/derived/dialectness-by-register.md`.

| Syrian corpus | MSA markers /1k | dialect markers /1k |
|---|---|---|
| spontaneous (Twitter, drama) | 0.5 | **63.4** |
| edited, Syrian-leaning wiki | 1.4 | 22.7 |
| edited, all wiki articles | 0.7 | **11.1** |
| edited institutional | 2.9 | 35.2 |

**MSA markers barely move across registers. Dialect markers collapse sixfold.**

So the rise in "MSA share" between registers is driven by **dialect markers disappearing,
not MSA markers appearing.** Edited Syrian is not more fuṣḥā — it is **less marked**.

### The two consequences

**1 · The fuṣḥā-bleed defect list applies at full strength in every register.** Syrians
writing dialect keep MSA markers low *throughout* — 0.5 to 2.9 per thousand, in encyclopedic
prose as much as in tweets. There is no register in which لم، لن، الذي، سوف become acceptable.
**`fusha-bleed.md`'s thresholds are therefore not provisional after all.**

**2 · The real control is dialect-marker density**, and it is register-conditioned.

---

## 2 · The density dial

| band | target | genres |
|---|---|---|
| **marked** — *the default* | **~60 markers /1k** | dialogue · messaging and DMs · social posts · drama and video scripts · narration · advertising · anything addressing or representing a person |
| **unmarked** | **~20 markers /1k** | articles · explainers · documentation · reference material · encyclopedic prose |

Markers counted: عم، بدّ-، مو، هلأ، لك، شلون، كتير، هيك، شو، اللي، مشان، منيح، تبع، ماني،
لعند، كلهن، ليش، وين، هاد، متل، لسه — see `function-words.md` §1.

### Why the default is the marked band

**Three reasons, and the first is the strongest.**

**The model's untrained failure is sparseness.** Left alone, output drifts toward neutral,
low-marker Arabic, because that is where the training mass sits. The skill exists to correct
that pull. **A sparse default barely corrects it** — it would ratify the failure it was built
to fix.

**Requesting dialect is itself a register signal.** Expository Arabic is normally written in
MSA. Someone who asks for *Syrian Arabic* without naming a genre is more likely to want
something speech-adjacent — otherwise they would have asked for Arabic `[INF]`.

**The failure modes are asymmetric.** Too dense in an article reads as speech-on-the-page:
noticeable, mildly odd, and the reader already accepted dialect by asking. Too sparse in
dialogue reads **flat and translated** — which is precisely the defect this skill exists to
prevent.

### ⚠️ Honest bounds on the numbers

The 63/1k figure comes from **drama-heavy tweets**; the 11/1k from **encyclopedia articles**.
Neither is professional written Syrian — advertising copy, scripts, donor communications and
journalism are **unmeasured**, because no corpus of them exists (see §5). **Treat the band
positions as approximate and the direction as solid.** The gap between them is a factor of
three to six, and that is the part to trust.

---

## 3 · This is the same dial as the orthography split

`orthography.md` O-08 found هلأ at 99% in spontaneous writing and هلق at 81% in edited prose,
with variety controlled for. That is not a separate rule — **هلأ is the marked choice and هلق
the unmarked one.** One dial, two visible effects.

Expect the same of other contested items as evidence accumulates: the marked/unmarked axis
should predict them.

---

## 4 · What MSA material is legitimate at any density

**Reducing marker density does not mean adding fuṣḥā.** It means deploying fewer dialect
markers while the shared core carries the text. The MSA material that is *always* legitimate
is listed in `fusha-bleed.md` §4 and summarised here because it is the thing most often got
wrong:

- **Domains with no dialect alternative** — institutions, abstractions, academic fields,
  modern professional life. حكومة، مشكلة، سياسة، اجتماع are not incursions.
- **The frozen adverbial tanwīn set** — طبعاً، مثلاً، أبداً. Dialect words that carry tanwīn.
- **Forms identical in both varieties** — كيف (`[MEAS]` used **seven times more** in Syrian
  than in MSA), متى، لكن، قد، and the core verbs and prepositions.
- **Frozen classical formulae** — إن شاء الله، الحمد لله، على كل حال.
- **Educated discourse frames** — بالنسبة لـ، المهم، بصراحة، على فكرة، **يعني**.

The register scale in the literature — Badawi's levels, Mitchell's *Educated Spoken Arabic*,
Meiseles's continuum, Bassiouney's code-switching `[DOC-loc]` — is a live dispute that does
**not** deliver a writing target. Habash et al. 2008's five annotation levels are usable for
*annotation*, not as a target. The density dial is the operational replacement.

---

## 5 · ⚠️ The genre table — R-03, and the honest gap

**No literature exists.** The register research pass states it plainly: advertising copy, UI
microcopy, subtitling, humanitarian messaging, business correspondence and zajal in Syrian
dialect are *"gaps in the literature, not gaps in my searching."*

The two-band dial above is deliberately **coarse enough not to need the genre table**. A
finer mapping — per-genre conventions, address forms, sentence length, what is abbreviated in
messaging — is **`[NATIVE]` or it is nothing**, and it is the part of this project that is
original work rather than distillation.

**Until it is written, apply the two bands and do not pretend to more precision.**

---


### ⚠️ ـكن / ـكم may be register-conditioned — and my corpora cannot test it

`orthography.md` and `function-words.md` both state **ـكن/ـهن, not ـكم/ـهم** without
qualification. `[MEAS]` in conversational Syrian that holds firmly: **عندكن 24 · عندكم 2**,
**معكن 35 · معكم 0**.

**But a Damascene writer, composing donor communication, wrote الله يعطي‍كم العافية and
بفضل جهود‍كم** `[NATIVE]`. Asked to rewrite the item, that is the form they chose for an
institutional address.

**The corpus cannot adjudicate.** Shami is drama-heavy Twitter and Wp/apc is encyclopedic;
**neither contains formal institutional address**. جهودكم and جهودكن are both **0**. The
absolute rule was induced from conversational data and generalised past its evidence.

**Working position:** ـكن is the everyday Syrian form and remains the default. **ـكم appears
in formal institutional address** as a politeness marker. `[NATIVE]`, single source,
**untestable with current corpora** — a donor-communication or business-correspondence corpus
would settle it, and neither exists.

## 6 · Address and person — open

Second-person gendered address, plural-for-respect, and what Syrians actually do in
advertising and public messaging when the audience's gender is unknown: **open, `[NATIVE]`**.

Titles and honorifics — أستاذ، حج، عمّو/خالتو، دكتور، سيد/سيدة — who is addressed how, by
whom, and what has shifted: **open**.

Code-switching with English, French and Turkish: one measurement exists and is narrow — **1
Turkish token in 21 switches across 16 speakers**, 8 of them Turkey-resident `[DOC]`. Treat
as *not yet demonstrated*, not as *refuted*.
