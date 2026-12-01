# Accessible Fuṣḥā (الفصحى الميسّرة)

Correct, unfingerprinted, well-structured Arabic can still be **heavy** — tiring, archaic,
bureaucratic. This file is the layer that makes فصحى light **without making it less فصيح**.
It assumes the grammar reference (correctness) and the style reference (de-fingerprinting)
have already been applied.

**Definition.** الفصحى الميسّرة is written MSA that satisfies two constraints at once:
- **فصيح (hard floor):** correct i'rab, agreement, idafa, kana/inna government, transitivity,
  hamza and ta-marbuta orthography; no dialectal syntax or lexis. Publishable in a serious outlet.
- **ميسّر (target):** understood on **first reading** by a secondary-school-educated adult from
  **any** Arab country, reading on a phone.

Accessibility is bought with **syntax, lexis, and information order only** — never with an error.

## 1. What this register is not

| Not this | Why excluded |
|---|---|
| اللغة/اللهجة البيضاء | A *spoken* pan-dialectal koiné defined by phonology; no fixed orthography |
| Educated Spoken Arabic (Mitchell 1986) | A *spoken* High–Low intermediate |
| Formal Spoken Arabic (Ryding 1991) | A *pedagogical spoken* variety |
| عامية المثقفين / المتنورين (Badawi levels 3–4) | Colloquial registers that drop i'rab |
| فصحى التراث (Badawi level 1) | Classical lexis, غريب الألفاظ, heavy rhetorical apparatus |
| Learner-simplified Arabic (SAMER 1–2) | Targets school-age learners, not an educated adult |

Badawi's five-level continuum (*مستويات العربية المعاصرة في مصر*, 1973) puts this register inside
**level 2, فصحى العصر**, pulled as close to the reader as possible without crossing into level 3.

**The boundary — which simplifications keep fuṣḥā status:**

| Move | Verdict |
|---|---|
| Shorter sentences, more finite verbs, fewer embeddings | ✅ pure syntax |
| Choosing the higher-frequency fuṣḥā synonym | ✅ lexical selection within the standard |
| Fronting the topic (nominal sentence) for end-focus | ✅ both الاسمية and الفعلية are fuṣḥā |
| Dropping case endings | ❌ the defining feature of عامية المثقفين |
| Analytic possessive (تاع / بتاع / ديال) | ❌ dialectal genitive exponent |
| Dialectal negation (مش، ما…ش) or complementiser (اللي، إنو، باش) | ❌ dialectal function words |
| Colloquial noun where a pan-Arab fuṣḥā term exists | ❌ lexical bleed |

## 2. The hard floor (never traded for readability)

i'rab · verb–subject agreement incl. broken-plural-as-feminine-singular · adjective agreement in
gender/number/definiteness/case · idafa · kana/inna government · mood markers (لم يكتبوا، لن يكتبَ) ·
transitivity and preposition selection · hamza (قطع/وصل) and ة/ه orthography · zero dialectal
syntax, lexis, negation, or complementisers.

## 3. Numeric acceptance gate

Confidence is labelled on every row. **No absolute cut-off here is empirically validated for adult
expository prose** — BAREC and SAMER give a defensible *relative* scale; the cut-offs are editorial
until calibrated on a scored sample. A corpus audit confirmed this: no published general-MSA
sentence-length distribution or active/passive rate exists to anchor them. See
[measuring-arabic-style.md](measuring-arabic-style.md) for the full audit and the route to real numbers.

| # | Gate | Threshold | Confidence |
|---|---|---|---|
| 1 | Mean sentence length | **12–18 words, and never below 12** | convention + measured floor |
| 2 | 90th-percentile sentence length | **25–30 words** — the long sentences row 4b requires live here | convention |
| 3 | Sentence maximum | 30 words → recast. **An accessibility cap, not a rule of good Arabic** | convention |
| 4 | Short sentences | **≤ 35%** of sentences ≤ 10 words; no floor — natives run 7% (tech) to 31% (fatwas) | measured ceiling |
| 4b | Long sentences | **keep ≥ 10% over 25 words** — don't flatten them all | **grounded** |
| 5 | Clause nuclei per sentence | ≤ 3 | convention |
| 6 | Coordinated clauses before the main verb | ≤ 2 | convention |
| 7 | Embedding depth | ≤ 2 | convention |
| 8 | Verb–subject distance | target ≤ 2, max 4 words | convention |
| 9 | Idafa chain | target 2 nouns, max 3 — natives exceed 3 in ~10% of chains (all four registers) | convention, stricter than native |
| 10 | Parentheticals (جمل اعتراضية) | target 0, max 1 and ≤ 6 words | [judgement] |
| 11 | Paragraph | one idea, **~30 words, ≤ 60** (native median 31, p90 60); count words, not sentences — one Arabic punctuation-sentence often merges 2–3 clauses | grounded (own corpus) |
| 12 | Delete-list constructions | **zero** occurrences (§5 delete rows) | rule |
| 13 | قام بـ + مصدر | recast by default; residual well under 1 per 1,000 words (natives: 0.2–1.5/1k, in 8–30% of documents; صحيحة per *معجم الصواب*) | grounded, stricter than native |
| 13b | تمّ / جرى + مصدر | recast by default; residual **≤ 1 per 1,000 words** (native median 1.06), never above **9.7** (native p90) | grounded (own corpus) |
| 14 | Vocabulary tier | ≥ 90% content lemmas at SAMER ≤ 3 | [judgement on 90%] |
| 15 | Tier 4–5 lemmas | only as a justified term of art, glossed on first use | rule |
| 16 | Readability band | BAREC ≤ 13 general adult; ≤ 10 outreach/donor | [judgement] |
| 17 | Tashkeel density | 1–3% of words, disambiguating only | [judgement] |
| 18 | Verb-initial word order | **No absolute threshold — units differ.** Literature 60–67% (clauses, news). Own corpora: 46% per clause, 32% per sentence (web technical); 45–60% per clause across four registers — see «Gates by genre». Compare like to like | grounded, **not portable** |
| 19 | Explicit connectives | ≤ 2.6 per 1,000 words in tech prose (per genre: «Gates by genre» below), ≤1 paragraph-initial per paragraph; never count و | grounded (own corpora) |
| 20 | Lexical diversity | MTLD/MATTR **on lemmas**, within your corpus's IQR — never raw TTR | method grounded, target needs your corpus |

Rows 12–15 need no tooling — apply them first. Rows 1–11 need a script. Rows 14–16 need the SAMER
lexicon and a BAREC-scored sample; treat them as aspirational until that calibration exists.

### The floor — this register is deliberately stricter than native practice

**Every other rule in this file pushes one way: shorter, lighter, less. Applied without a floor it
over-corrects into staccato prose that no Arab writes.** This was demonstrated, not theorised: an
article written in strict compliance with this skill came out at a **mean of 10 words per sentence,
below the skill's own 12–18 target, with 59% of sentences under ten words and not one over 25.**

Measured native Arabic technical prose, for comparison:

| | native median | native p10 | this register targets |
|---|---|---|---|
| Mean sentence length | **23** | 18.2 | 12–18 |
| Sentences over 25 words | **35%** | 13% | ≤10% at p90 |
| Sentences over 30 words | **19%** | 5% | 0% (hard cap) |

**Read that honestly: native writers exceed this skill's hard maximum in roughly a fifth of their
sentences.** The 12–18 target is a *deliberate accessibility choice* that sits below native practice —
that is the whole point of الفصحى الميسّرة — but it is a choice, not a description of good Arabic. Do
not defend it as "how Arabic works."

The floor that follows:
- **Never below a 12-word mean.** Under that you are not simplifying, you are fragmenting.
- **Keep some long sentences.** At least one in ten over 25 words. Long sentences are where
  qualification and nuance live; deleting all of them removes the argument, not the difficulty.
- **Cap the short ones too** — past roughly a third of sentences under ten words, the prose reads as
  translated-from-English simple sentences, which is the defect this skill exists to prevent.
- **و and ف are the release valve.** Arabic joins clauses into longer periods with them. If you are
  splitting to hit a word count, join with و instead.

### Measured density gates

`grounded (own corpus, 94 docs / 84,788 tokens / 3,739 sentences, 9 sources, Arabic technical web
prose, 2026-08)`

Measured against native-authored contemporary Arabic technical writing. **These six converged tightly
and are the first numbers in this skill that are measurements rather than conventions.** Densities are
per 1,000 words.

| Signal | Native median | Native p90 → gate | What it replaces |
|---|---|---|---|
| Heavy multi-word connectives | **0.0** | **≤ 2.6** | "≤2 per 300 words" (≈6.7/1k) — **over 2× too permissive** |
| Delete-list filler (تجدر الإشارة، يمكن القول…) | **0.0** | **0.0** | "zero" — confirmed at the *90th percentile*, not just the median |
| Existential هناك / يوجد | 0.74 | ≤ 3.3 | natives *do* use it; the demotion to style was right |
| Analytic passive تمّ / جرى | 1.06 | ≤ 9.7 | the old "zero un-recast" (now row 13b) |
| Independent subject pronouns | 5.7 | ≤ 12.2 | new |
| بشكل / بصورة + adjective | 2.7 | ≤ 10.0 | new |

**Over half of native Arabic technical articles contain zero heavy connectives, and the top decile
contains zero delete-list filler.** Those two rules are as confirmed as a rule gets.

Two findings correct the skill rather than confirm it. The transition budget was far too loose. And
the absolute bans on «تمّ» and «هناك» are *stricter than native practice* — real Arabic technical prose
contains both at low density. Minimise them; don't treat their presence as a defect.

**Robustness check:** the corpus was measured at 60% single-source and again after trimming that
source to 32%. Every density figure moved by less than 15%. These metrics describe Arabic, not one
publication's house style.

**Not measurable by corpus size alone:** sentence length, paragraph length, and verb-initial ratio
came back with ranges too wide to gate — `sent_len_mean` spans 16.7–32.4, `verb_initial_clause_pct`
spans 14.3–70.1 — and **doubling the corpus from 47 to 94 documents did not narrow them.** The cause
is sub-genre mixing: tutorials, hardware deep-dives and startup analysis genuinely write at different
lengths. Those rows stay `convention` until there are **separate baselines per sub-genre**. Method:
`Desktop/Projects/Skills - Projects/Arabic writing/corpus-baseline/`.

### Gates by genre — pick the column before you judge

The density gates above come from **technical web prose**. Applying them to a fatwa, an appeal, or an
op-ed is the wrong-genre-baseline trap: it flags native writing as defective and passes text that is off
for its own register. Use the column for the genre being written or reviewed. Ceilings are the native
p90; the verb-initial floor is the native p10. Full tables and sources: [measuring §6](measuring-arabic-style.md).

| Gate | Tech / explanatory | Religious / fatwa | Donor / appeal | Opinion / column |
|---|---|---|---|---|
| Delete-list filler /1k | 0 | 0 | 0 | 0 |
| Heavy connectives /1k | ≤ 2.6 | **≤ 0.5** | ≤ 2.8 | ≤ 2.4 |
| تمّ / جرى + مصدر /1k | ≤ 9.7 | ≤ 2.5 | ≤ 4.9 | ≤ 4.7 |
| هناك / يوجد /1k | ≤ 3.3 | ≤ 1.7 | ≤ 3.2 | ≤ 3.5 |
| All passive /1k (Tier 2) | ≤ 17.8 | ≤ 17.0 | ≤ 12.7 | ≤ 11.4 |
| Verb-initial clauses (Tier 2) | median 46%, 13–71% | median 60%, **38–77%** | median 56%, 36–73% | median 45%, 21–69% |
| Sentences opening with و | no floor (natives 5%) | expect ~⅓ (≥ 17%) | house style, 9–33% | expect ~⅕ |
| Native mean sentence length | 23 | 24 | 28 | 33 (upper bound) |

**What stays the same in every column:** the accessibility caps in rows 1–11 (mean 12–18, max 30) are a
deliberate choice for الفصحى الميسّرة, below native practice in all four registers. Only the native
*densities* change by genre. A religious text that hits 2 heavy connectives per 1,000 words passes the
tech gate and is still four times its own register's ceiling.

## 4. The rules

### A. Verb over maṣdar — the single highest-yield move

1. **Light-verb periphrasis → finite verb.** Arabic has no auxiliary verbs the way English does.
   *معجم الصواب اللغوي* rates «قام بدفع المبلغ» صحيحة and rejects it only as حشو («دفع المبلغ» فصيحة):
   this is a lightness rule, not a grammar one.
   ❌ قام بإجراء عملية تحليل للبيانات → ✅ حلَّل البيانات. ❌ قام بتقديم استقالته → ✅ استقال.
2. **تمّ / جرى + مصدر.** Agent known → active (❌ تمّ افتتاح المركز من قبل الوزير → ✅ افتتح الوزيرُ
   المركزَ). Agent unknown → morphological passive (أُعلِن، عُقِد). See §7 for the ambiguity exception.
3. **Empty carrier nouns** (عملية، قضية، مسألة، ظاهرة، مجال) before the real noun — delete.
   ❌ حسم قضية الخلاف المالي → ✅ حسم الخلافَ الماليَّ.
4. **Active finite verb over اسم فاعل as predicate.** ❌ الفريق قائم بإعداد البحث → ✅ يُعدّ الفريق البحث.

### B. The delete-list — filler that carries zero information

تجدر الإشارة إلى أنّ · يُشار إلى أنّ · من الجدير بالذكر أنّ · لا بدّ من الإشارة إلى أنّ ·
يمكن القول إنّ · مما لا شكّ فيه · حريّ بنا القول · في ضوء ما تقدّم · بناءً على ما سبق ·
وفي هذا الصدد · ومن هذا المنطلق · وفي هذا السياق

These are deletions, not substitutions: state the fact. **In this register the count is zero** — native
p90 is zero in all four registers measured. Three are register habits elsewhere, though, so do not call
them machine tells there: «من الجدير بالذكر» (6% of native tech articles), «في هذا السياق» (4% of opinion
columns), «بناءً على ما سبق» (3% of fatwa answers). Rationed in those registers ([style §3](style-and-fingerprints.md), Tier B); deleted in accessible text. (Overlaps the style reference's banned
openings — same defect, applied mid-text.)

### C. Structural caps

5. **Verb–subject distance ≤ 4.** ❌ قرر يوم أمس بعد اجتماعات مطولة مجلسُ إدارة الشركة تعديلَ اللائحة
   → ✅ قرر مجلسُ إدارة الشركة أمس تعديلَ اللائحة بعد اجتماعات مطوّلة.
6. **Idafa chain ≤ 3.** ❌ مدير إدارة شؤون موظفي الشركة → ✅ مدير الشؤون الإدارية في الشركة.
7. **No chained relative clauses.** ❌ زرت المشروع الذي أطلقته المؤسسة التي يديرها المهندس الذي فاز
   بالجائزة → ✅ زرت المشروع الذي أطلقته المؤسسة. ويدير المؤسسةَ المهندسُ الفائز بالجائزة.
8. **Parentheticals ≤ 6 words, ideally zero.** Convert to a following clause with و + قد.
9. **Unpack conditional stacks.** One condition per sentence; move the exception to its own sentence.
10. **Split at 30+ words** (the cap). Between 25 and 30, keep the sentence if it is one train of thought — row 4b needs some of these; split only a chain whose parts do not depend on each other.

### D. Information order

11. **Given before new.** Front the known topic; put the new or heavy element last.
12. **Front-load attribution.** ❌ ستُخفَّض الفائدة قريباً، وفق ما صرّح به رئيس البنك المركزي →
    ✅ قال رئيس البنك المركزي إنّ الفائدة ستُخفَّض قريباً.
13. **Lead with the main clause.** Long adverbial or circumstantial preambles (في ظل…، على خلفية…)
    belong after the verb, or nowhere.
14. **Prefer إثبات to double negation.** ❌ ليس من غير الممكن → ✅ يمكن. ❌ لا يخلو من فائدة → ✅ فيه فائدة.

### E. Lexis

15. **One term per concept — always.** A key term (الخوارزمية، التضخّم، الذكاء الاصطناعي) never
    varies for the sake of variety. This **overrides** the style reference's vocabulary-variation
    rule, which applies only to connectives, framing verbs, and general adjectives.
16. **Tier discipline.** ≥ 90% of content lemmas in the core tier. A tier-4/5 word is allowed only
    when it is the precise term of art, and then glossed once.
17. **Replace archaic connectives.** بيد أنّ → لكن / غير أنّ. See §5.
18. **Pan-Arab lexical choice** over any regionally-marked term. See §5.

### F. Tashkeel — selective, not all-or-nothing

Modern non-religious prose is written **undiacriticised**. Apply partial tashkeel **only** where the
bare skeleton is genuinely ambiguous and context does not resolve it:

1. Passive where an active reading is equally plausible — عُلِم vs. عَلِم، عُقِد، تُناقَش
2. Homographs where the wrong reading still coheres — عَلَم / عِلْم، القَدْر / القَدَر
3. Proper names, foreign terms, and rare/technical words on first mention
4. A final short vowel that flips the meaning, or a correct form the reader will misread
   (الأسماء الخمسة، الممنوع من الصرف)

Full tashkeel is for Qur'an, poetry, children's/L2 material, and TTS. **Never** diacriticise
ordinary unambiguous words, and never half-vocalise a word in a way that implies the wrong reading.
The shadda, where phonemic, is not optional. Test: *if a competent reader must pause to decide the
pronunciation, it is a candidate; otherwise none.* Rendering caveats and font choices:
[orthography-and-rtl.md §C](orthography-and-rtl.md).

### G. Numbers, foreign terms, acronyms

19. **Digits over spelled-out numbers** above ten or for any statistic: بلغ عدد المشاركين 45,396.
20. **Numeral system**: Arabic-Indic (٠١٢٣) is standard in the Mashriq, Western (0123) in the
    Maghreb; **both are correct Arabic**. House default is **Western digits** — universally readable
    and free of the bidi separator traps. Never mix the two systems in one document.
    Full rationale and the CSS/JS controls: [orthography-and-rtl.md §D1](orthography-and-rtl.md).
21. **Foreign terms**: Arabic term first, source term in parentheses on first mention only —
    الشبكة العصبية (Neural Network) — then Arabic throughout. Prefer an established تعريب over
    نقحرة; reserve نقحرة for forms already pan-Arab familiar (واي فاي، بلوتوث، نانو).
22. **Never drop a bare Latin acronym into Arabic prose.** ❌ تقنية الـ LLM →
    ✅ نماذج اللغة الكبيرة (LLM).

## 5. Substitution tables

### Heavy → light

**These are lightness rewrites for this register, not fingerprints.** The audit `audited 2026-10-15 across four native registers — tech, religious, donor, opinion; ~420k words; corpus-baseline/ban_audit.py` shows several
of them are everyday native Arabic, and *معجم الصواب اللغوي* rates them correct: «من خلال» (49% of native
tech articles; فصيحة except when it gives a cause), «العديد من» (37%; عديد = كثير is فصيحة, Academy-approved),
«قام بـ» (30%; صحيحة, rejected only as حشو), «بالنسبة لـ» (22%; صحيحة, Academy-approved), «بمثابة» (10%;
صحيحة), «يلعب دوراً» (4%; صحيحة, Academy-approved — «أدّى دوراً» is the فصيحة form). Apply the rewrite when
the text is meant to be light; never flag these as errors or as machine tells. Truly absent from native
prose, and so real tells: «أدّى إلى حدوث»، «قطع شوطاً»، «يصبّ في مصلحة».

| Heavy | Light | Why it is heavy |
|---|---|---|
| قام بعملية تحليل / قام بتحليل | حلّل | light verb + maṣdar for a finite verb |
| قام بتقديم استقالته | استقال | same |
| إجراء عملية إصلاح | أصلح | carrier-noun stacking |
| تمّ الإعلان عن | أُعلِن / أعلنت الجهةُ | analytic passive for the morphological one |
| يُعتبر بمثابة | هو / يُعدّ | doubled copular padding |
| من شأنه أن يؤدّي إلى | قد يؤدّي إلى | nominalised modal periphrasis |
| مما أدى إلى حدوث تراجع | فتراجع / مما خفّض | causative nominalisation |
| الأمر الذي أدى إلى | فـ / مما | multi-word causative chain |
| في ما يتعلق بـ / بخصوص / بالنسبة لـ | عن / في / بشأن / أمّا…فـ | three words doing one preposition's work |
| وذلك من أجل / بهدف أن | لـِ + مصدر | redundant وذلك + purpose periphrasis |
| على صعيد / في إطار / على مستوى | في / ضمن / عند | empty container noun |
| بشكل كبير / بصورة ملحوظة / بشكل + صفة | كثيراً / بوضوح / حال | analytic adverb for a true حال |
| بصفة عامة / بشكل عام | عموماً | phrase for an accusative adverb |
| على نحو غير متوقّع | فجأة / بغتة | abstract manner stack |
| نظراً لكون / نظراً لأنّ | لأنّ | heavy causal |
| على الرغم من حقيقة أنّ | رغم أنّ / مع أنّ | calque of "despite the fact that" |
| في حالة ما إذا | إذا / إن | conditional padding |
| في الوقت الراهن / في الوقت الحالي | الآن / حالياً | multi-word for one adverb |
| بالشكل الذي يضمن | بما يضمن | carrier-noun phrase |
| على خلفية الأحداث | بعد الأحداث / إثر الأحداث | backdrop metaphor for a time marker |
| على هامش المؤتمر | خلال المؤتمر | journalistic cliché |
| على ضوء هذه النتائج | بناءً على هذه النتائج | spatial metaphor for a causal link |
| من خلال / عبر (as catch-all) | بـ / عن طريق | dilutes the precise instrumental preposition — but «من خلال» is native and correct; never use it for a *cause* (that use is مرفوضة عند الأكثرين) |
| يلعب دوراً هاماً في | يسهم في / يؤثّر في / أدّى دوراً | worn rather than wrong — صحيحة, Academy-approved; «أدّى دوراً» is the فصيحة form |
| ألقى الضوء على | أوضح / بيّن | light metaphor |
| يفتح الآفاق أمام | يتيح / يسمح | visual metaphor |
| قطع شوطاً كبيراً في | تقدّم في | travel metaphor |
| يصبّ في مصلحة | يفيد / يخدم | pouring metaphor |
| الالتزام الكامل والتام | الالتزام التام | ornamental doublet |
| العديد من / الكثير من (chained) | كثير من | quantifier padding |
| عملية تطوير الأداء | تطوير الأداء | redundant عملية before a maṣdar |

Ornamental doublets (الشروط والأحكام، القواعد والضوابط) keep **one** term unless the two are
legally or technically distinct.

### Archaic / ornamental → current

**Register, not error.** In native opinion columns آنذاك (5% of articles)، ثمّة (5%)، حِيال (4%)، بُغية (4%)،
إبّان (3%) and بيد أنّ (3%) are normal; in tech prose they are near zero. Swap them in accessible, tech and
donor text; leave them in a column or a formal essay. Absent from every register measured, so worth
removing everywhere: لكنّما، آنف/سالف الذكر، من الأهمية بمكان.

| Archaic | Current |
|---|---|
| بيد أنّ / لكنّما | لكن / غير أنّ |
| زُهاء | نحو / تقريباً |
| بُغْية | بهدف / لـ |
| آنف الذكر / سالف الذكر | المذكور / السابق |
| إبّان | خلال |
| حِيال | تجاه |
| لدُن | عند |
| غِبّ | بعد |
| حريّ بـ / جدير بـ (as filler) | ينبغي / (delete) |
| آنذاك / إذ ذاك (overused) | حينها |
| من الأهمية بمكان | بالغ الأهمية |
| ثمّة | fine in formal and opinion prose (5% of native columns); in accessible text prefer a fronted predicate (للأمر أسبابٌ) |
| سجع and rhymed doublets | one plain term |

### Regional → pan-Arab safe

| Concept | Regional variants | Safest written choice |
|---|---|---|
| Computer | كمبيوتر (colloquial-wide), حاسب (Gulf) | **حاسوب** |
| Laptop | لابتوب، PC portable (Maghreb) | **لابتوب** — حاسوب محمول scored 0 against 9 in native tech prose ([translationese §5](translationese.md)); حاسوب محمول still fine in formal or legal text |
| Mobile phone | جوّال (Gulf), موبايل (spoken, wide), نقّال (Maghreb), محمول (Egypt) | **الهاتف** when the audience is mixed; the audience's own word (جوّال، موبايل) when it is known. الهاتف المحمول is correct but formal, not the forced default |
| Car | عربية (Egypt), طوموبيل (Maghreb) | سيّارة |
| Truck | عربة نقل (Egypt) | شاحنة |
| Form | استمارة (Egypt/Levant) | نموذج |
| Field (in a form) | خانة | حقل |
| ID card | البطاقة الشخصية / بطاقة الأحوال / بطاقة التعريف | بطاقة الهوية |
| ATM | شبّاك أوتوماتيكي (Maghreb) | جهاز الصراف الآلي |
| Grade / mark | نقطة (Maghreb) | درجة / علامة |
| Now | دلوقتي / هلّق / دابا | الآن |
| Good | كويّس / زين / مزيان | جيّد |

Regional safety here is **probabilistic** — usage patterns, not an authority's decree, except where
مكتب تنسيق التعريب or the academies issued a unified term.

## 6. Worked rewrites

**Technical.** 31 words → 12.
❌ تجدر الإشارة إلى أنّه يتمّ القيام بعملية تحليل البيانات التي تمّ جمعها من قِبَل الباحثين وذلك من
أجل التوصّل إلى النتائج التي من شأنها أن تسهم بشكل كبير في فهم الظاهرة.
✅ يحلّل الباحثون البياناتِ التي جمعوها ليتوصّلوا إلى نتائج تسهم في فهم الظاهرة.
*Fired:* B (delete تجدر الإشارة) · A1 ×2 (يتمّ القيام بعملية تحليل → يحلّل) · A2 (تمّ جمعها من قِبَل
→ جمعوها) · heavy→light (من شأنها أن تسهم بشكل كبير → تسهم).

**Journalistic.** 23 words → 5.
❌ في ضوء ما تقدّم، وفي ما يتعلق بالأوضاع الاقتصادية الراهنة، يمكن القول إنّ هناك حالة من التباطؤ
التي تشهدها الأسواق على صعيد النموّ.
✅ تشهد الأسواق تباطؤاً في النموّ.
*Fired:* B ×2 (في ضوء ما تقدّم، يمكن القول إنّ) · heavy→light (في ما يتعلق بـ، على صعيد) ·
existential filler (هناك حالة من التباطؤ التي تشهدها → finite verb).

**Donor-facing.** 27 words → 9.
❌ انطلاقاً من إيماننا العميق بأنّ التعليم يلعب دوراً محورياً وهاماً، فإنّنا نسعى جاهدين وبشكل دؤوب
إلى القيام بتقديم الدعم اللازم للفئات التي هي في أمسّ الحاجة إليه.
✅ نؤمن بأنّ التعليم أساس، لذلك ندعم الفئات الأشدّ حاجة.
*Fired:* A1 (nominalisation → verb, verb-chain collapse) · doublet (محورياً وهاماً) ·
heavy→light (يلعب دوراً — صحيحة, but heavy here) · relative-clause compression (التي هي في أمسّ الحاجة → الأشدّ حاجة).

## 7. Conflicts with the rest of this skill — resolved

| Tension | Resolution |
|---|---|
| Vary vocabulary (style §8) vs. one term per concept | **Consistency wins for terms of art**, always. Variation applies only to connectives, framing verbs, and general adjectives. |
| Verbal-sentence preference vs. fronted-topic nominal | Both are fuṣḥā — no grammar conflict. Falsifiable rule: **>4 words between verb and فاعل → recast as nominal or split.** Prefer fronting for leads, headings, and instructional steps; verbal order inside narrative sequences. |
| Full i'rab vs. forms readers misread | **Correctness wins.** Mitigate with partial tashkeel on the misread form (أبٍ/أبا، الممنوع من الصرف), or recast into a simpler frame that is equally correct. Never with an error. |
| Morphological passive (mandated) vs. unvocalised ambiguity | Passive stays the default. Recast active **only when both** the bare form is ambiguous **and** the agent is recoverable. Agent genuinely unknown → keep the passive, add tashkeel (عُقِد، تُناقَش). |
| Burstiness vs. a readability cap | Both hold. Vary **below** the cap: mix 5–10 word sentences with some of 26–30. The cap is never the thing that gets broken for rhythm. |

**Contested — not defects, house style:**
- **«تمّ» + مصدر.** Against: a foreign-calqued substitute for the morphological passive; تمّ properly
  means كَمُل. For: ركيك but not a grammatical error; معجم اللغة العربية المعاصر lists تمّ = تحقّق/حدث.
  *معجم الصواب اللغوي* (أحمد مختار عمر، 2008) has no entry condemning it, and itself marks «تَمَّ تعيين
  ثمانين خرّيجاً» as فصيحة in a model answer (entry «تمييز ألفاظ العقود»).
  **Position: avoid for lightness; do not flag as a grammar error.** The hybrid «تمّ … من قِبَل»
  remains a defect on its own terms.
- **«هناك» as existential.** *معجم الصواب اللغوي* rules on it directly: «هناك إجراءات يجب استكمالها» is
  فصيحة (entry «هناك ثمّة»), and existential «هناك شبهٌ بينهما» is صحيحة — a modern sense absent from the
  old lexicons but recorded in المعجم الأساسي. It is legitimately both اسم إشارة and ظرف مكان. **Position: usually deletable filler — prefer
  restructuring (هناك أسباب كثيرة → للأمر أسبابٌ كثيرة) — but a style preference, not a defect.**
- **Numeral system.** Genuine regional split; both correct.

## 8. Measuring it

| Metric | How to compute | By-eye proxy |
|---|---|---|
| Sentence length | Split on `. ؟ ! :` and paragraph breaks; count orthographic words (clitics with host: وبالكتاب = 1) | Any sentence spanning more than ~2 phone lines |
| Clause nuclei | Count finite verbs + kana/inna heads + explicit خبر; و/ف/ثم joining two finite verbs = +1 | More than two "and then" beats |
| Embedding depth | Max nesting of الذي/التي، أنّ، ما، لأنّ، حتى، كي، لو، إذا on any path | A second الذي inside the first |
| Verb–subject distance | Words between verb and فاعل in a verbal sentence | You reached the subject after a comma |
| Idafa chain | Consecutive nouns in construct — مدير→إدارة→شؤون→الموظفين = 4 | Three أل-less nouns in a row |
| Vocabulary tier | SAMER lexicon lookup by lemma | Would a bright 17-year-old need a dictionary? |
| Readability band | BAREC-trained scorer; document level = its hardest sentence | The single worst sentence, not the average |

Staged rollout: (1) delete-list + verb-over-maṣdar as a manual lint — no tooling needed;
(2) script the surface metrics and wire SAMER lookup; (3) score a sample with BAREC/OSMAN and
**recalibrate rows 1–3, 14, 16 to the observed distribution**, then lock them.

## 9. Sources and confidence

**Solid:** أحمد مختار عمر، *معجم الصواب اللغوي: دليل المثقف العربي* (عالم الكتب، 2008) — verdict scale فصيحة/صحيحة/مقبولة/مرفوضة, read via usul.ai · Badawi, *مستويات العربية المعاصرة في مصر* (دار المعارف, 1973) — the level taxonomy ·
Mitchell, "What Is Educated Spoken Arabic?" (1986) · Ryding, "Proficiency Despite Diglossia" (1991)
· BAREC — Elmadani, Habash & Taha-Thomure, ACL Findings 2025, 68,182 sentences / 1M+ words /
19 levels / QWK 81.3% (the arXiv preprint reports 69,441 and 81.8%) · SAMER lexicon — Al Khalil,
Habash & Jiang, LREC 2020 (v1 26k lemmas, v2 40k) · SAMER parallel corpus — Alhafni et al.,
LREC-COLING 2024 · OSMAN — El-Haj & Rayson 2016 · Al Jazeera Media Institute,
*دليل الإيجاز في الكتابة الصحافية*.

**Do not cite without primary verification:** the BBC Arabic "اللاءات الثلاث" (reached only
second-hand); any WHO/UNICEF Arabic plain-language rule (**no such document was located**); and any
specific numeric mandate attributed to the Al Jazeera, Reuters, or UN Arabic style guides — a
second research pass sourced these to an unrelated blog. Saudi Aramco's *دليل التحرير العربي* and
the UAE Government's *دليل الكتابة باللغة العربية* (Nov 2022) surfaced as promising and unverified.

**Known limits:** BAREC's levels derive from a children's-book scale (Taha-Thomure 2017) and SAMER's
corpus is 1865–1955 fiction; mapping either onto adult expository prose is reasonable but
**not validated**. Every absolute threshold in §3 is editorial until calibrated locally.
