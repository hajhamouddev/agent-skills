# Fuṣḥā bleed

The characteristic failure of "Syrian" text written by a machine or an outsider is not
ungrammatical Arabic. It is **correct Arabic in the wrong variety** — MSA words,
constructions and rhythm wearing a thin dialect costume. A native reader spots it instantly
and often cannot say why.

**This file is two lists, and running the first without the second is worse than running
neither.** §2 is the scoring sheet; **§4 is the brake**. Over-corrected dialect is a
recognisable artefact in its own right — a caricature of street speech — and it is produced
by exactly this file used half-way.

**Evidence tags:** `[DOC]` read at the cited page · `[MEAS]` measured · `[INF]` inference.

Measurements: **575,152 Syrian tokens** against the **CAMeL MSA list, 9.9 billion tokens**.
**ratio = MSA rate ÷ Syrian rate.** Full table: `corpus/derived/syrian-distinctive.md` §4.

---

## 1 · Register first — this file cannot be applied without a target

Educated Syrians write **dialect with MSA material woven through it**, and the proportion
rises with the abstraction of the topic. Habash et al. 2008 make this a named annotation
level — *"dialect with MSA incursions"* — distinct from *"pure dialect"* `[DOC-loc]`.

**✅ These thresholds are NOT register-dependent, and that has now been measured.** MSA
markers stay low across *every* Syrian register — **0.5 to 2.9 per thousand tokens**, in
encyclopedic prose as much as in tweets `[MEAS]`. What changes between registers is how
densely *dialect* markers are deployed, not how much fuṣḥā is admitted (`register.md` §1).

**So there is no register in which لم، لن، الذي، سوف become acceptable.** The defect list
applies at full strength throughout.

A form is bleed only if **a Syrian writing naturally would produce something else**.
Frequency in Syrian writing is the test — not presence in MSA.

---

## 2 · The scoring sheet

Ranked by measured ratio. **Fatal** = one instance is enough for a native reader to reject
the passage.

### Fatal — every one confirmed by measurement

| form | ratio | replace with |
|---|---|---|
| **التي** | **272×** | يللي → **اللي**, or nothing after an indefinite head |
| **الذين** | **231×** | اللي |
| **ليست** | **204×** | مو / ماني |
| **الذي** | **101×** | اللي |
| **ليس** | 35× | مو |
| **لم** | 33× | **ما + perfect** — the dialect has no لم |
| **سوف / سـ** | 22× | رح / حـ / بدّ- |
| **لن** | 19× | **ما + رح** |
| **هل** | 18× | *nothing* — polar questions are marked by intonation alone |

Plus, not scoreable by frequency but Fatal by structure:

- **Case endings and tanwīn on a noun in argument position** — شربت شاياً. The dialect has no
  case system. **Exception: the closed adverbial set in §4.1.**
- **The bare imperfect in a main declarative clause.** The dialect indicative requires بـ /
  عم / رح; a bare prefix is subjunctive (`function-words.md` §2). **The commonest and
  quietest leak of all.**

### Absent from Syrian entirely `[MEAS]`

**وذلك · فيما · والتي · لدى · هنالك · هؤلاء · ليست** — zero occurrences in 575K tokens.

### High

**هذه 217× · ذلك 160× · تلك 83× · هذا 64×** → هاد / هادا / هاي / هدول, and the proclitic
**هال-** (هالبيت), which has no MSA counterpart and whose *absence* is itself a tell.

**إن 37× · هناك 30×** → إنو · **في / ما في**. هناك as an existential has no dialect use at
all; هناك as a *place* adverb corresponds to هنيك/هونيك, a separate item. **Reviewers
routinely correct the place sense and leave the existential.**

**لماذا 24× · ماذا 21×** → ليش · شو.

### ⛔ Unmeasurable — and why that is worth knowing

**أن · إن · إلى · أيضا · أمام · إذ · أين** cannot be scored against our Syrian corpus: Shami
has **zero word-initial hamza across 97,603 word-initial alifs**. They are almost certainly
bleed markers on structural grounds, but **the numbers you may see elsewhere for them are
artefacts of normalisation, not evidence.** Flag them from the literature, not from counts.

---

## 3 · The five leaks no word list catches

1. **Bare imperfect in a main declarative clause** — no preceding modal, no عم, no رح, no
   subordinator. Very frequent, very quiet, and the one writers least often notice.
2. **Maṣdar density.** MSA nominalises; the dialect puts a **finite verb in a subordinate
   clause**. بعد انتهاء الاجتماع → **بعد ما خلص الاجتماع**; بسبب تأخره → **لأنو تأخر**. A text
   can have flawless dialect vocabulary and still read fuṣḥā purely because every subordinate
   idea arrives as a verbal noun. The repair is mechanical: *preposition + maṣdar* →
   *preposition + ما + verb*.
3. **Absent عم.** MSA has no progressive, so translated text simply has none and every
   ongoing action arrives as a bare imperfect. **A dialect form *missing* is as diagnostic as
   an MSA form present.**


4. **Adjective where the dialect wants a verb.** The maṣdar rule in §3.2 is one case of a
   wider preference: **MSA reaches for a nominal, the dialect for a finite verb.** This
   extends past the maṣdar to plain adjectives.

   > ✗ مساحة **كافية** · ✓ مساحة **بتكفي** `[NATIVE]`

   `[MEAS]` كافية is **0** in the dialect corpus and appears only in encyclopedic text (2);
   the verb forms بتكفي · بيكفي · تكفي · يكفي total **10**. Small n, clean direction.

5. **A dropped existential في.** Omitting it leaves a bare nominal sentence, which reads as
   MSA topic–comment rather than a dialect existential.

   > ✗ تأكد إنو **بموبايلك مساحة** · ✓ تأكد إنو **في مساحة بموبايلك** `[NATIVE]`

   `[MEAS]` The construction is robust — في شي **285** · في حدا **101** · في وقت **9**.
   Note this is a *different* error from writing هناك: not a substitution, an **omission**,
   and a defect list built on forbidden words will never catch it.

---

## 4 · ⚠️ The brake — what looks fuṣḥā and is not

**Running §2 without this section produces a caricature.** Everything here **is** normal
educated Damascene.

### 4.1 Adverbial tanwīn — the classic over-correction

The dialect has no case system, but it inherited a **closed set of frozen adverbials in -an**.
These are dialect words that happen to be spelled with tanwīn.

> طبعاً · مثلاً · أبداً · دايماً · أصلاً · فعلاً · تقريباً · خصوصاً · عادةً · حالاً · تحديداً ·
> شكراً · أهلاً · عفواً · مرحباً · فوراً

**The boundary, precisely:** tanwīn on a *noun in argument position* is interference
(شربت شاياً); tanwīn on an *adverb from this list* is not. Test: if the form can be replaced
by a prepositional phrase without loss (بسرعة for سريعاً), the tanwīn form is probably a leak.
If it cannot — there is no phrasal substitute for طبعاً — it is genuine.

### 4.2 Identical in both varieties — never flag

| item | why |
|---|---|
| **كيف** | **`[MEAS]` ratio 0 — Syrian uses it at 1,700/M against MSA's 248/M, seven times more than fuṣḥā.** There is no separate dialect form. (Contrast Egyptian إزاي, Gulf شلون — though **شلون is also Damascene**, see below.) |
| **متى** | `[MEAS]` ratio 1. إيمتى is the dialect form, but متى occurs freely in Syrian. Not a marker. |
| **لكن** | `[MEAS]` ratio 2 — **legitimate Syrian**, 231/M. بس is the unmarked choice, but لكن is not an error. |
| **قد** | `[MEAS]` ratio 8 — appears 83 times in Syrian. MSA-leaning, so a **weak** marker, but not absent. |
| core verbs | قال، عرف، فهم، سمع، أكل، شرب، نام، كتب، حبّ، نسي |
| core function words | إذا، لو، حتى، بين، بعد، قبل، مع، من، عن، على، في |
| the elative | أحسن، أكبر، أهمّ، أرخص — fully productive |
| passive participles | مكتوب، معروف، ممنوع، مفتوح، مسكّر، مبسوط |
| forms VII / VIII | انكسر، انفتح، اشتغل، اختلف — native dialect stems |
| **the dual on nouns** | يومين، مرتين، إيدين، كتابين are correct Syrian. What is lost is **dual agreement** — يومان and راحا are defects, يومين is not |
| **لا in prohibitions** | لا تتأخر is correct dialect `[DOC: Cowell 1964: 389]` |
| **شلون** | `[MEAS]` **46× Syrian**, and Cowell records it: *šlōnkon ya ṣabāya* `[DOC]`. **Not an Iraqi intrusion.** |

### 4.3 Domains with no dialect alternative

Dialectalising these produces something no Syrian would write.

- **institutions** حكومة، دولة، وزارة، جامعة، بلدية، نقابة، محكمة، دستور، قانون، انتخابات
- **abstractions** مشكلة، موضوع، فكرة، حالة، وضع، ظروف، مجتمع، ثقافة، علاقة، مسؤولية، هدف، سبب، نتيجة
- **fields** سياسة، اقتصاد، تعليم، صحة، إعلام، تاريخ، علم، دين
- **professional life** مشروع، اجتماع، تقرير، عقد، ميزانية، إدارة، موظف (though **معاش** is the more Syrian word for a salary)

### 4.4 Frozen classical formulae, invisible to speakers

إن شاء الله · ما شاء الله · الحمد لله · بسم الله · الله يرحمو · على كل حال · مع السلامة ·
الله يعطيك العافية · لا حول ولا قوة إلا بالله

### 4.5 Educated discourse frames — not leaks

بالنسبة لـ · المهم · بشكل عام · بالنهاية · **يعني** · بصراحة · على فكرة · بالإضافة لهيك

**يعني is classical in origin and is a core Syrian particle.** Replacing these produces an
artificially low register.

---

## 5 · Bleed and drift are different axes — do not conflate them

| | question | file |
|---|---|---|
| **bleed** | is this dialect or fuṣḥā? | this file |
| **drift** | is this Syrian or Lebanese? | `regional-variation.md` |

A text can be flawlessly dialectal and unmistakably **Lebanese**. Fixing bleed does not fix
drift, and the marker sets barely overlap.

**And a third axis: orthographic variation is not bleed.** The dialect has no standard
spelling, so the reviewable property is **internal consistency**, not conformity. Scoring
spelling variation as interference is a category error.

---

## 6 · Review protocol

1. **Grep the Fatal list**: لم · لن · ليس · ليست · سوف · هل · الذي · التي · الذين · هناك ·
   ماذا · لماذا · بينما · حيث · إذ · لكي · ثم · وذلك · فيما · والتي · لدى. Nearly every hit
   is a true positive.
2. **Check the three structural items §3** — a word list cannot find them.
3. **Check texture**: sentence length, connective density, maṣdar-to-finite-verb ratio,
   and whether any **extraposition** occurs at all `[INF]`.
4. **Check drift separately** (§5) — dialectising vocabulary will not repair a Lebanese text.
5. **Before correcting anything, check it against §4.**

**The two items most likely to make a reviewer wrong are the adverbial tanwīn (§4.1) and the
dual (§4.2).** In both the dialect keeps something that looks like MSA, and in both the
"correction" creates the error.
