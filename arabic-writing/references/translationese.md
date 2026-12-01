# Structural Translationese

Word-level calque tables (style §4) catch *vocabulary* borrowed from English. This file catches the
**shape**: text that passes every grammar and calque check and is still unmistakably translated,
because the source's sentence architecture, information order, and cohesion habits survived.

Applies to translated text **and** to originally-drafted Arabic that thinks in English — which
includes most LLM Arabic, since the pre-training skews to translated web news.

## 1. What the evidence actually supports

| Universal | Status for Arabic |
|---|---|
| **Interference** (source structure showing through) | **Best supported.** Weight this most heavily |
| Normalisation | Some support |
| Explicitation | **Contested — and not in the direction you'd assume.** See below |
| Simplification | Weak; rests on one small elicited study |
| Levelling-out, unique-items under-representation | Little direct Arabic evidence |

**The counter-intuitive finding.** Alasmri & Kruger (2018, *Perspectives* 26(5):767–788) built a
comparable corpus of translated vs. non-translated Arabic and found *"conjunctions were used more
often in non-translated Arabic texts than in translated Arabic texts, which is opposite to the
explicitation hypothesis."* All effects were **strongly conditioned by register.**

So: **native Arabic is heavily conjoined — but with و and ف, not with multi-word connectives.**
Translators under-use the native coordination while over-using heavy transitions. The repair is to
**change the type of connection, not to cut connection.** Stripping و out of Arabic to make it look
"tight" is itself a translationese move.

Explicitation is real at the *reference and paraphrase* level (El-Nashar 2016, on a 21,937-word
policy manual and its Arabic translation) — and notably it does **not** lengthen the text; the Arabic
came out slightly shorter.

## 2. The governing principle

محمد عناني, *فن الترجمة*: **«قارئ العربية لا يستطيع الصبر انتظارًا للفعل، أو انتظارًا للخبر»** — the
Arabic reader cannot wait for the verb. Reach a finite verb fast, convert agentful English passives to
active, and dissolve English adjective/participle/parenthetical pile-ups into حال and جملة اعتراضية.
Reorder; don't preserve English architecture.

This is the same finding the corpus audit reached from the other direction: original Arabic runs
~68% verb-initial, translated Arabic ~42–48% — **as a direction, not a threshold.** Those figures count
clauses in news and speech corpora; native Arabic *web* prose measures 46% per clause on the same
definition, so a borrowed cut-off misfires. Compare like with like:
[measuring-arabic-style.md §1, §6](measuring-arabic-style.md).

## 3. Diagnostics — detectable without the source text

| # | Symptom | Test | Repair |
|---|---|---|---|
| 1 | SVO imported where a verbal sentence is natural | Sentences opening subject-then-verb **as a default** — fronting a topic is fuṣḥā ([accessible §7](accessible-fusha.md)); the tell is SVO everywhere | ❌ الحكومةُ أصدرت قرارًا (in a news lead) ✅ أصدرت الحكومةُ قرارًا |
| 2 | Over-explicit subject pronouns | هو/هي/هم where the verb already inflects | ❌ هو قال إنه سوف يحضر ✅ قال إنه سيحضر |
| 3 | Repeated full antecedents | Same proper noun in adjacent clauses | ❌ قدّمت الشركةُ التقرير ثم نشرت الشركةُ البيان ✅ …ثم نشرت البيان |
| 4 | 1:1 sentence segmentation | Choppy short sentences mirroring English full stops | Merge with و/ف where the propositions genuinely connect |
| 5 | 1:1 paragraph segmentation | English paragraph rhythm | Re-chunk to Arabic flow |
| 6 | however/moreover/therefore mapped 1:1 | مع ذلك / علاوة على ذلك / لذلك at sentence heads | ❌ ينمو الاقتصاد. علاوةً على ذلك، تنخفض البطالة ✅ ينمو الاقتصادُ وتنخفض البطالة |
| 7 | Punctuation-carried structure | Em dashes, semicolons, bracketed asides | ❌ القرار — الذي صدر أمس — أثار جدلًا ✅ أثار القرارُ الذي صدر أمس جدلًا |
| 8 | Nominalisation stacks | Chains of مصدر in إضافة | ❌ تمّت عمليةُ مراجعةِ تقييمِ الأداء ✅ روجِع تقييمُ الأداء |
| 9 | تمّ + مصدر | Light-verb passive habit | ❌ تمّ القبضُ على المشتبه به ✅ قُبِض عليه / ألقت الشرطةُ القبضَ عليه |
| 10 | Retained-agent passive | مبني للمجهول + من قِبَل/بواسطة | ❌ صِيغَ التقريرُ من قِبَل اللجنة ✅ صاغت اللجنةُ التقريرَ |
| 11 | Existential هناك | Clause-opening هناك/يوجد | ❌ هناك حاجةٌ إلى إصلاح ✅ ثمّة حاجةٌ / لا بدّ من إصلاح |
| 12 | الذي for every English relative | الذي after an **indefinite** head (ungrammatical), or for non-restrictive asides | ❌ رجلٌ الذي جاء ✅ رجلٌ جاء. Non-restrictive → new sentence or واو الحال |
| 13 | "the fact that" | حقيقة أنّ / كون أنّ (native rate: ≤2% of documents; كون أنّ never) | ❌ رغم حقيقة أنّ الصادرات انخفضت ✅ رغم انخفاض الصادرات |
| 14 | Stacked possessives | 3+ noun إضافة chain | ❌ قرارُ مجلسِ إدارةِ الشركةِ ✅ قرارُ مجلس الإدارة في الشركة |
| 15 | Multi-adjective stacks in English order | Adjective strings | ❌ خطة اقتصادية مالية تنموية شاملة ✅ خطة شاملة للتنمية الاقتصادية والمالية |
| 16 | Aspect mapped mechanically | كان + يفعل for simple past; قد everywhere | ❌ هو كان يذهب إلى المكتب أمس ✅ ذهب إلى المكتب أمس |
| 17 | Modals over-literalised | من الممكن أن / ربما / سوف clustering | ❌ قد يمكن أن يكون صحيحًا ✅ قد يكون صحيحًا |
| 18 | Definiteness mismatch | Generic nouns left indefinite | ❌ طفلٌ يحتاج إلى تعليم (generic) ✅ الطفلُ يحتاج إلى تعليم |
| 19 | Copular يكون in the present | يكون in equative sentences | ❌ أحمدُ يكون مهندسًا ✅ أحمدُ مهندسٌ |
| 20 | **Sentence-initial و avoided** | No sentence begins with و — the English "never start with And" habit | Restore واو العطف where the discourse is continuous. Its absence is a tell **in continuous prose** (natives: religious ~⅓, opinion ~⅕ of sentences) — but native tech prose opens only ~5% of sentences with و, so do not apply it to technical writing |
| 21 | Calqued discourse framing | من الجدير بالذكر / فيما يتعلق بـ | Trim or restructure. Both occur in native prose — من الجدير بالذكر in 6% of tech articles, فيما يتعلق in 3% of opinion pieces — so one is not evidence of translation; a cluster is |
| 22 | Cleft "It is X that" | إنّه لـ… / ما يهمّ هو… | ✅ Arabic fronting: إنما يهمّ الاقتصادُ |
| 23 | **Negation scope from English "all…not"** | كل + negation, which is ambiguous in Arabic | ❌ كل المشاريع لم تنجح ✅ لم ينجح أيٌّ من المشاريع |
| 24 | بشكل/بصورة + adjective for English -ly adverbs | بشكل كبير، بطريقة متزايدة | ✅ مفعول مطلق or حال: ارتفعت الأسعار ارتفاعًا كبيرًا |

## 4. Construction mapping

**Relative clauses**

| English | Condition | Arabic |
|---|---|---|
| Restrictive, definite head | head معرفة | الذي/التي — الرجلُ الذي جاء |
| Restrictive, **indefinite** head | head نكرة | **No الذي** — صفة or جملة صفة: رجلٌ جاء |
| Non-restrictive aside | parenthetical | New sentence or واو الحال: جاء المديرُ، وكان قد سافر أمس |
| Reduced ("the man standing") | participle | اسم فاعل as صفة/حال: الرجلُ الواقفُ |

**Participles and gerunds**

| English | Arabic |
|---|---|
| -ing attributive (a growing economy) | اسم فاعل — اقتصادٌ نامٍ |
| Past participle attributive (a written report) | اسم مفعول — تقريرٌ مكتوب |
| Participle adverbial (he left smiling) | حال منصوب — غادر مبتسمًا |
| Gerund subject/object | مصدر, or أنْ + verb when action-like — يحبّ السباحة |
| Gerund after preposition (before leaving) | قبل أن يغادر / قبل مغادرته |

**Clefts, complementation, possessives**

| English | Arabic |
|---|---|
| It is X that… | تقديم or إنما — إنما المالُ هو الفيصل |
| What matters is X | المهمُّ هو الصحّة |
| the fact that S | plain أنّ, or the مصدر — رغم أنّه غادر / رغم مغادرته |
| given the fact that | بما أنّ / نظرًا لأنّ |
| A's B's C | Break with لـ or a relative clause |

**Modality — translate the force, not the word**

| English | Arabic | Force |
|---|---|---|
| may / might | قد + مضارع, ربّما | epistemic possibility |
| may | يجوز / يُسمح | permission |
| must / have to | يجب / يتعيّن / لا بدّ | obligation |
| should | ينبغي / من الأفضل | recommendation |
| would (conditional) | لـ + جواب الشرط — لذهب | |
| could (past ability) | كان يستطيع / تمكّن | |
| will | سـ / سوف | future |

**Aspect, conditionals, negation**

| English | Arabic |
|---|---|
| Present perfect (result now) | ماضٍ (+ قد) — قد وصل |
| Present perfect (since/for) | مضارع + منذ — يعيش هنا منذ سنوات |
| Past progressive | كان + مضارع |
| Present progressive | bare مضارع — يكتب الآن |
| used to | كان + مضارع |
| Real condition | إذا / إنْ + ماضٍ |
| Unreal | لو + ماضٍ … لـ |
| unless | إنْ لم / إذا لم |
| not + present | لا يعرف |
| did not | لم + مجزوم |
| will never | لن |
| no + noun (categorical) | لا النافية للجنس — لا شكّ |

**Comparatives**

| English | Condition | Arabic |
|---|---|---|
| more X / -er | verb is triliteral and gradable | أفعل directly — أدقّ، أوضح، أسرع |
| more X | non-triliteral, colour/defect, or no أفعل exists | **أكثر / أشدّ / أقلّ + مصدر منصوب (تمييز)** — أكثر تعقيداً ودقّةً |

❌ أكثر **معقّد** ودقيق — a participle or adjective after أكثر is an English *more + adjective* calque
and ungrammatical. The tamyīz must be a maṣdar: أكثر **تعقيداً**، أشدّ **وضوحاً**، أقلّ **كلفةً**.

**Two heads, one complement ("collecting and analysing data")**

| English | Calque | Arabic |
|---|---|---|
| X-ing and Y-ing the Z | جمع وتحليل البيانات | **جمعُ البياناتِ وتحليلُها** |
| developing and updating systems | تطوير وتحديث الأنظمة | **تطويرُ الأنظمةِ وتحديثُها** |

The calque coordinates two مضاف with one مضاف إليه. *معجم الصواب اللغوي* rates it «مرفوضة عند الأكثرين»
but still صحيحة, and the **Cairo Academy approved it in its 49th session** as below the most eloquent,
on the authority of الزمخشري، ابن يعيش and ابن مالك (بين ذراعَي وجبهةِ الأسد). So it is **not a grammar
defect** — but it is the English shape, and the native one annexes the first
head and attaches a pronoun to the second. Native writers use the calque occasionally (3 times in
99k words of the corpus, e.g. «جمع وتحليل البيانات»), so it is a weak signal alone: prefer the native
shape when drafting, flag it at S4 in review, and worry only when it clusters.

**"there is/are"**

| Sense | Arabic |
|---|---|
| Neutral existential | هناك/يوجد — sparingly |
| **Better: fronted predicate** | على الطاولة كتابٌ |
| Existential of need | ثمّة حاجة / لا بدّ من |
| Event ("there was unrest") | A verb — وقعت اضطرابات |

**Punctuation the source imposes and Arabic should refuse:** em dash and structural semicolon →
جملة اعتراضية / واو الحال / new sentence · Oxford-comma lists → repeat و · title case → doesn't exist ·
Latin , ; ? → ، ؛ ؟ · nested quotes → «…». Details in [orthography-and-rtl.md §B](orthography-and-rtl.md).

## 5. Terminology

**Ordered test — usage evidence outranks academy status:**

1. **Settled dominant usage in the field and register?** Use it.
2. **An academy coinage that genuinely entered usage?** Use it, matching register.
3. **A transparent, idiomatic calque?** Use it if it reads natively.
4. **Coin** only with strong morphological justification, and only if 1–3 fail.
5. **Borrow with a gloss on first mention:** «الحوسبة الطرفية (edge computing)», Arabic thereafter.
6. **Transliterate** last — or deliberately, for proper nouns, brands, and load-bearing religious terms
   (زكاة kept distinct from صدقة).

| Term | Academy | Reality | Use |
|---|---|---|---|
| computer | حاسوب / حاسب | حاسوب formal, كمبيوتر spoken | **حاسوب** in formal writing |
| mobile phone | محمول/نقال/جوّال/موبيل (all approved 2002) | جوّال Gulf, محمول Egypt, نقال Maghreb; **corpus: موبايل 18, جوال 13, bare الهاتف 16, الهاتف المحمول 4** | **الهاتف** for a mixed audience; the audience's word when known — see the corpus note below |
| software | برمجيات | established | برمجيات |
| application | تطبيق | won decisively | تطبيق |
| algorithm | خوارزمية | won (Arabic-origin) | خوارزمية |
| internet | الإنترنت / الشابكة | **الشابكة never won** | الإنترنت |
| laptop | حاسوب محمول | **حاسوب محمول 0, لابتوب 9** in 99k words of native tech prose | **لابتوب** — the coinage lost |
| hashtag | وسمة/توسيم (2016) | **coinage did not displace هاشتاغ** | وسم in edited MSA; هاشتاغ if audience-led |

### Checked against the corpus (94 docs / 99,479 words native Arabic tech prose, 2026-08)

Eight recommendations confirmed, three contradicted. Raw counts, recommended term first:

| Confirmed | Counts | Contradicted | Counts |
|---|---|---|---|
| تطبيق vs أبلكيشن | 558 / 0 | **لابتوب** beats حاسوب محمول | 0 / 9 |
| البيانات vs الداتا | 336 / 0 | **جوال** beats الهاتف المحمول | 4 / 9 (whole word; 13 with suffixes) |
| برمجيات vs سوفتوير | 85 / 0 | **موبايل** beats جوال | 13 / 18 (incl. suffixed forms) |
| الشبكة vs النتورك | 35 / 0 | | |
| الإنترنت vs الشابكة | 29 / 0 | | |
| خوارزمية vs ألجوريثم | 27 / 0 | | |
| نموذج vs استمارة | 36 / 7 | | |
| حاسوب vs كمبيوتر | 43 / 32 — **closer than expected** | | |

**What this changes.** The Arabised technical vocabulary is genuinely settled — أبلكيشن، سوفتوير،
الداتا، النتورك، الشابكة، ألجوريثم each appear **zero** times. Those recommendations are safe.
But **حاسوب only narrowly beats كمبيوتر (43 to 32)**, so treat كمبيوتر as acceptable rather than wrong,
and the phone and laptop recommendations are contradicted outright — native technical writers say
لابتوب and جوال/موبايل, not حاسوب محمول and الهاتف المحمول.

**Regional caveat:** this corpus leans Saudi and Gulf (tech-wd, harmash), so the جوال preference may be
regional rather than pan-Arab. The لابتوب finding is harder to explain away — حاسوب محمول scored a flat
zero. Where a term is genuinely contested, prefer your audience's usage over the academy's coinage;
that is the ordered test above, applied to its own output.

**Consistency:** ISO 17100 requires documented terminology management. **One concept, one term** for
defined terminology, whole document. Elegant variation applies only to non-terminological vocabulary —
never vary a defined term for style. (Same rule as style §8 and accessible-fusha §4E.)

## 6. Transcreation

**Trigger test.** (a) Is the purpose persuasion, emotion, or branding rather than information?
(b) Does the effect depend on wordplay, idiom, humour, metaphor, cultural reference, or a CTA?
(c) Would a faithful translation read odd, flat, or offensive? **Two or more yes → transcreate.**

| May change | Must not change |
|---|---|
| Appeals, metaphors, humour, cultural references | Core factual claims |
| Examples, imagery, slogans, calls to action | Legal and medical facts |
| Units (miles → km), names, formality of address | Brand-identity constraints, quantitative promises |

## 7. UN-ese: the biggest parallel corpus and the wrong model

Mechanically: very long sentences with deep subordination mirroring the source segmentation ·
nominalisation stacks and تمّ + مصدر · agentless and retained-agent passives · formulaic connectives
(وفي هذا الصدد، ومن هذا المنطلق، وعليه) · 1:1 clause preservation · «على التوالي» calqued from
*respectively* and usually deletable.

Measured in native prose `audited 2026-10-15, four native registers; corpus-baseline/ban_audit2.py`: «وفي هذا الصدد» and «ومن هذا المنطلق» sit at ≤1% of documents in
every register — UN-ese indeed. **«وعليه» is not**: it opens a ruling in 23% of native fatwa answers
(«وعليه فإنّ…») and appears in 5% of opinion columns. Flag it in tech and donor text, never in a fatwa.
«على التوالي» is rare everywhere (≤1%).

**Take from it:** terminological precision, standardised organisation and country names, consistency.
**Refuse:** everything in the paragraph above.

## 8. Humanitarian and donor translation

- **Religious register:** Arabic giving sits inside زكاة / صدقة / صدقة جارية / أجر. Ignoring that
  register flattens the appeal; the wording itself is governed by **ngo-communications**, whose glossary
  and dignity rules win over anything here.
- **Dignity:** no saviour framing, no pity language, no describing people as passive cases.
- **Emotional appeal:** English guilt and individual-sympathy framing often misfires. Communal
  obligation, أجر, and dignity carry more weight.
- **Never paraphrase scripture into a donor appeal.** If a verse or hadith is quoted it must be exact,
  attributed, and verified — a near-miss quotation is worse than none. (One research source proposed a
  worked example built on a misquoted آية; it was rejected for this reason.)
- **Address:** choose أنت / أنتم / حضرتك deliberately, and hold it. See
  [register-and-variety.md §2](register-and-variety.md).

## 9. Detecting it

Translationese is measurable in principle — classifiers reach 95–100% on Europarl using POS-trigrams
and function words (Volansky, Ordan & Wintner 2015; Rabinovich & Wintner 2015) — but those are
**English/French targets, and cross-domain accuracy falls sharply.** No Arabic-target classifier of
that quality was located. Treat the counts below as **red flags, not verdicts**.

Reviewer proxies, per 1,000 words, against a native baseline:

| Signal | Direction |
|---|---|
| Verb-initial ratio (per clause) | Well below its **own register's** p10 → strong flag (tech 13%, opinion 21%, donor 36%, religious 38%; [measuring §6](measuring-arabic-style.md)). Near 100% → over-correction |
| تمّ / جرى + مصدر | Any concentration |
| Independent subject pronouns | Elevated |
| هناك / يوجد | Elevated |
| Multi-word connective density | Elevated **while** و/ف density is low — the diagnostic pair |
| Mean إضافة chain depth | Above ~2 |
| Lexical diversity (MTLD on lemmas) | Below baseline |

**MQM mapping** (current core: Terminology · Accuracy · Linguistic Conventions · Style · Locale ·
Audience appropriateness · Design): §5 is Terminology; §3–4 are Linguistic Conventions; the الفصل والوصل
and nominalisation rules are Style; §4 punctuation is Locale; §6 is Audience appropriateness. An
Arabic MQM annotation found style/unidiomatic errors the second-largest cluster after mistranslation —
which is the case for a dedicated structural rubric rather than folding this into "fluency."

## 10. Worked repairs

**Technical.** ❌ Translated: «يُقدّمُ الإصدارُ الجديدُ لوحةَ تحكّمٍ مُعادَ تصميمُها والتي تسمحُ
للمستخدمين بأنْ يراقبوا الأداءَ في الوقتِ الحقيقي. مِن المُوصى به أنْ يقومَ المسؤولون بتحديثِ أنظمتِهم
قبلَ تثبيتِ الإضافةِ. هناك أيضًا دعمٌ مُحسَّنٌ للأجهزةِ المحمولة.»
✅ «يأتي الإصدارُ الجديدُ بلوحةِ تحكّمٍ أُعيد تصميمُها لتتيح للمستخدمين متابعةَ الأداء لحظةً بلحظة.
وننصح المسؤولين بتحديث أنظمتهم قبل تثبيت الإضافة. كما حسّنّا دعم
الأجهزة المحمولة.»
*Fired:* 12 (الذي after indefinite) · 9/10 (passive → active) · 17 (من الموصى به → ننصح) ·
11 (هناك → كما + verb) · 6 (connectives → و/ف) · 2 (pronouns dropped).

**Institutional.** ❌ «تقرّر من قِبَل اللجنةِ أنه ينبغي أن يتمَّ الاضطلاعُ بمراجعةٍ شاملةٍ لتنفيذِ
التوصياتِ. وفي هذا الصدد، تُشجَّع الدولُ الأعضاءُ على أن تقومَ بتقديمِ تقاريرِها الوطنيةِ، على التوالي،
في موعدٍ لا يتجاوز 30 يونيو.»
✅ «قرّرت اللجنةُ إجراءَ مراجعةٍ شاملةٍ لتنفيذ التوصيات، وتدعو الدولَ الأعضاءَ إلى تقديم تقاريرها
الوطنية في موعدٍ أقصاه 30 يونيو.»
*Fired:* 10 · 9 · 8 · 6/21 (وفي هذا الصدد deleted) · 4 (merged) · «على التوالي» deleted as empty.

**Donor.** ❌ «في كلِّ يومٍ، يذهبُ الأطفالُ إلى الفراشِ جائعين. لكنْ أنتَ تستطيعُ أنْ تُغيّرَ ذلك.
مقابلَ 50 دولارًا فقط، تستطيعُ أنْ تُزوّدَ عائلةً بالطعامِ لمدةِ شهرٍ. لا تنتظرْ — هديّتُكَ اليومَ سوف
تُنقذُ أرواحًا غدًا.»
✅ «ينام أطفالٌ كلَّ ليلةٍ على الجوع، وبيدك أن تغيّر ذلك. بخمسين دولارًا فقط تُطعم أسرةً شهرًا كاملًا.
لا تتردّد؛ فما تتصدّق به اليوم يبلغ أثره غدًا.»
*Fired:* 2 (أنت dropped) · 16 + idiom (go to bed hungry → ينام على الجوع) · 7 (dash → فاء) ·
transcreation trigger met. **No scripture inserted** — see §8.

## Confidence

**Sourced:** Alasmri & Kruger 2018 · El-Nashar 2016 · عناني, *فن الترجمة* · Volansky/Ordan/Wintner 2015 ·
Rabinovich & Wintner 2015 · ISO 17100 · MQM core typology · Cairo Academy coinage dates.

**`[judgement]`:** the transcreation test · the reviewer-proxy thresholds · the contested-terms
recommendations, which rest on usage commentary rather than a frequency corpus (Arabic Ngram coverage
is poor — do not claim otherwise).

**Thin:** simplification for Arabic (one small elicited study) · levelling-out and unique-items
(almost no Arabic evidence) · **no Arabic-target translationese classifier** of the quality reported
for English and French.
