# Translating into and out of Syrian

Two directions, two different failure modes.

**Into Syrian**, the output tends to be MSA with dialect vocabulary sprinkled on: the
sentence structure, the information order and the register stay foreign, and a native reader
finds it flat without being able to name the fault. **The fix is structural, not lexical.**

**Out of Syrian**, specific constructions are systematically misread — above all the active
participle, which does tense-and-aspect work with no single English or MSA equivalent, so it
gets rendered as a plain present and the meaning quietly changes.

**Evidence tags:** `[DOC]` read · `[DOC-loc]` located, not read · `[MEAS]` measured · `[INF]`.

⚠️ **There is no methodological literature on translation *into* written Syrian.** The
research pass searched and recorded **NO SOURCE FOUND**; the nearest documented practice is
**dubbing** — Turkish serials into Damascene at Sama studios. So §1 rests on grammar plus
inference, not on translation scholarship.

---

## 1 · English → Syrian: the structural map

Cowell's framing is the one to hold: the dialect is **an autonomous grammar to be described
in its own right, "without prejudice from Classical frames of reference"**
`[DOC: Cowell 1964, Intro. p. vii]`. MSA-with-dialect-words is what happens when a translator
imports the Classical frame and then relexifies.

| English | natural Syrian | the tempting error |
|---|---|---|
| passive | **n-/t- mediopassive** انكسر, or **active 3pl** قالولي | internal passive كُسِر |
| perfect ("I've been waiting an hour") | **صار لي ساعة عم استنّى** | كنت أنتظر منذ ساعة |
| "hasn't arrived yet" | **لسّا ما وصل** | لم يصل بعد |
| "have you ever…" | **عمرك رحت…؟** | هل سبق لك أن… |
| progressive, *right now* | **عم + imperfect** | — |
| progressive, *enrolled/habitual* | **بـ + imperfect** | ⚠️ عم — **the commonest silent error** |
| can / should / must | فيني، بعرف · لازم، المفروض، الأحسن · لازم | أستطيع أن، ينبغي، يجب أن |
| conditional | **إذا + perfect** — إذا شفتو قلّو | إذا تراه أخبره |
| relative, indefinite head | **no relativiser** — بعرف رجال بيشتغل بالوزارة | يللي after an indefinite head |
| relative, definite head | اللي **+ resumptive** — الملف يللي بعتتلّك ياه | missing resumptive |
| possessive chain | break it with **تبع** or a preposition | four-term iḍāfa |
| "there is" | **في / ما في** | هناك |
| cleft ("it was X who…") | **fronting + resumption** | كان X هو الذي |
| polar question | **intonation** — nothing | هل |
| tag question | invariant **مو هيك؟ / صح؟** | inflected tag |
| "one never knows" | الواحد ما بيعرف · ما حدا بيعرف | — |

**The b-drop is not a word list.** بـ, عم and رح are three exponents of the indicative; the
bare prefix *is* the subjunctive, so after بدّي، لازم، ممكن، رح the verb simply *is*
subjunctive (`function-words.md` §2). **A retained بـ in those slots is a translationese
fingerprint.**

### Information order

English manages given/new with the passive, clefts and end-weight. **Syrian uses
extraposition, inversion and subject suppression** `[DOC: Cowell 1964, 418–429]`. And since
subject omission is usual **"in all styles"**, **overt pronoun subjects are a translationese
signal, not a formality signal.**

### ⚠️ Negative questions re-polarise

"Aren't you coming?" → **ما جاي؟** — and the Arabic **إيه confirms the negative proposition**
where English "yes" denies it. **Re-polarise; do not transfer** `[INF]`.

---

## 2 · MSA → Syrian

### What must **not** be converted

Quranic and hadith quotation · legal instruments and their citation forms (مادة، فقرة،
بموجب القانون رقم) · fixed institutional names (وزارة الداخلية، الهلال الأحمر العربي السوري) ·
proverbs quoted *as* fuṣḥā · technical terms with no dialect form · **deliberate
register-shifting inside the source** — if an MSA text quotes a speaker in fuṣḥā to mark
pomposity, converting it destroys the characterisation · headlines and datelines.

### Terminology by domain — **mostly NO SOURCE FOUND**

No published study of Syrian domain terminology was located. `[INF]`, offered as a checkable
hypothesis: **medical** and **legal** terms stay MSA or European while the *frame* around them
dialectalises (بدك تعمل تحليل دم); **administrative** is MSA plus an Ottoman residue;
**religious** is fixed.

### Machine translation, for calibration

**SHAMI-MT** (AraT5v2 fine-tuned on Nâbra, evaluated on MADAR) self-reports **4.01/5** on
MSA→Shami under a GPT-4.1 judge `[DOC]`. Its own low-scoring table shows three failure modes
worth knowing: **temporal/aspectual divergence**, **over-literal faithfulness** where the
reference compressed idiomatically, and **collapse on ultra-short idiomatic input**.

⚠️ The figure is self-reported, judged by an LLM rather than Damascene raters, on a corpus
whose reference translations the authors repeatedly find at odds with valid output. **No
independent replication.**

---

## 3 · Out of Syrian: the comprehension traps

### The participle — settled

Do **not** render it as a plain present. Classify the verb and the reading follows
`[DOC: Cowell 1964, 269–273]`:

| verb class | participle means | English |
|---|---|---|
| punctual | the state **after** the event | ماسك = "holding" (having taken hold) |
| developmental | the state the change **leads to** | متعلّم = "educated" |
| durative | the state **concurrent** | منتظر = "waiting" |

Full treatment in `morphology.md` §1. And the feminine participle is **person-ambiguous** —
وين حاطة المناشف؟ is "where have *you (f.)*…" or "where has *she*…".

### Aspect markers → English tense

**عم = happening now** · **بـ = habitual or enrolled** · **رح = future** · **بدّ- = wants, and
future by implication** · **كان + form = the whole complex in the past**.

هي عم تدرس طب ≠ هي بتدرس طب. The first is "she's studying *at this moment*"; the second "she
studies medicine / is enrolled". **English collapses both into 'she's studying'.**

### Negation

**مو negates non-verbal predicates; ما negates verbal ones** — and with quasi-verbals **both
occur and contrast in meaning**: كتابك مو عندي "not at my place" vs ما عندي كتابك "I don't
have it" `[DOC: Cowell 1964: 412]`.

### Discourse particles — render, don't drop

يعني، بس، لك، طيب، خلص، أصلاً each do work. Dropping them flattens the voice; translating them
literally ("meaning", "but") usually misses it.

---

## 4 · Testimony and interview material

Syrian testimony is translated in humanitarian, journalistic, legal and research settings,
and there **is** professional literature here — unusually for this file.

A documented disagreement, which a translator should know they are taking a side in:

- **Hale 2007**: fidelity requires adapting form and tone; **literal ≠ faithful**.
- **Temple & Young 2004**: translation is knowledge production — make the translator visible.
- **Kalocsányiová & Shatnawi 2021**: sense is co-constructed at the point of rendering, so
  build in re-translation.

`[DOC-loc]` throughout. They are compatible in principle and conflict in practice over
**verbatim transcription**.

⚠️ Dialect features can carry **evidential or emotional weight**. Smoothing a speaker's
language is a substantive act, not a stylistic one.

---


### ⚠️ Construction choice carries the weight — testimony

Rendering *"We left with nothing. I still have the key."* I wrote:

> طلعنا وما معنا شي. **لساتو المفتاح معي.**

A Damascene reviewer offered instead:

> **ما ضل معي غير مفتاحي** · **ما بقي معي غير المفتاح** `[NATIVE]`

> | | |
> |---|---|
> | ✗ | **لساتو المفتاح معي** — *possession*: "I still have the key" |
> | ✓ | **ما ضل معي غير مفتاحي** — *remainder*: "nothing stayed with me except my key" |

**These are not synonyms.** Mine states **possession** — *I still have the key*. The
reviewer's states **remainder** — *nothing stayed with me except my key*. The
negative-exceptive frames the key as what is **left after everything else went**; the
possessive frames it as something owned.

**For a displaced speaker, the second is the faithful one, and the difference is entirely
structural — no word in my version is wrong.** A reviewer checking vocabulary, and a linter
checking markers, would both pass it.

`[MEAS]` ما ضل is well attested (**64**); the corpus pairs it with **إلا** (*ما ضل إلا أنا*)
where the reviewer used **غير**. Both exceptives are licensed. Note **مفتاحي** rather than
المفتاح — the possessive adds the intimacy the English "the key" leaves implicit.

**The general lesson for §4:** smoothing is not only about removing hesitation. **Choosing
the grammatically easier construction can flatten testimony while every word stays
accurate.** That is the harder half of the ethics, and neither Hale nor Temple & Young
frames it this way.

## 5 · Checking a translation *into* Syrian without being Damascene

Binary, checkable, in order:

1. **Grep the MSA list** — لم، لن، ليس، سوف، هل، هناك، الذي، التي، ماذا، لماذا، بينما، حيث، إذ،
   ثم، وذلك، فيما، والتي، لدى. Nearly every hit is real.
2. **بـ retained** after بدّي / لازم / ممكن / رح → should be bare subjunctive.
3. **Every اللي**: check the head's definiteness, and that a resumptive is present.
4. **Every عم**: was the English source *momentary* or *habitual*?
5. **Maṣdar count** — several *preposition + verbal noun* per paragraph means MSA style
   regardless of vocabulary.
6. **Extraposition count** — zero across a long text suggests calquing `[INF]`.
7. **Then check everything against `fusha-bleed.md` §4 before correcting anything.**

**⚠️ Drift is a separate pass.** Dialectalising vocabulary will not repair a text that reads
Lebanese. See `regional-variation.md` §1.
