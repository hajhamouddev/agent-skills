# Arabic Style & De-Fingerprinting

How to make grammatically-correct Arabic stop reading as machine-written. (For general, language-agnostic anti-AI principles, also apply **humanize-writing** — this file is the Arabic-specific layer.)

## 1. Forbidden openings (never use)

- في عالمنا المعاصر… / في عصر الرقمية… / في ظلّ التطورات المتسارعة…
- في عصر الثورة الرقمية… / في ظلّ العولمة وثورة الاتصالات…
- يُعدّ [الموضوع] من أهمّ القضايا/التحديات التي تواجه…
- شهد العالم/المجتمع العربي في السنوات الأخيرة… / مع التطور المتسارع في مجال…
- لا يخفى على أحد أنّ… / لا يخفى أنّ…

**Open instead from inside the idea:** a bold claim (الكتابة الممتازة لا تحتاج إلى موهبة، بل إلى ممارسة مدروسة)، a concrete scenario، a provocative question (لماذا يميّز القارئ النصّ الآلي من أول فقرة رغم خلوّه من الأخطاء؟)، a verified quote، or a specific detail.

**Confirmed and sharpened by measurement** `(94 docs native Arabic tech prose)`: only **4 of 94**
articles contained any banned opening phrase anywhere in the text. And the most common first words of a
native article are **interrogatives and conditionals** — هل، كيف، ما، عندما، إذا، قبل — plus يُعدّ.
Natives open by **asking the reader's question or setting a condition**, not by scene-setting. That is
a more useful instruction than the ban alone: start with the question the reader arrived with.

**Re-audited across all four registers** `audited 2026-10-15 across four native registers — tech, religious, donor, opinion; ~420k words; corpus-baseline/ban_audit.py`: the scene-setting openings (في عالمنا المعاصر، في
العصر الرقمي، في ظلّ التطورات المتسارعة، في ظلّ العولمة، مع التطور المتسارع) occur **zero times** in any of
them — a ban with evidence. One exception: «لا يخفى» is a fatwa idiom (3% of religious answers) and is
legitimate in that register.

## 2. Forbidden closings (never use)

- في الختام… / ختاماً… / وفي الختام، يمكن القول إنّ…
- ومن ثمّ، فإنّ… / وبالتالي، فإنّ الحل يكمن في… (restating the intro)
- في النهاية، يجب علينا أن… / وعلى هذا الأساس، يمكننا القول…

**Measured** `audited 2026-10-15 across four native registers — tech, religious, donor, opinion; ~420k words; corpus-baseline/ban_audit.py`: «في الختام/ختاماً» appears in ≤1% of native documents in every register — real
but rare; «يمكن القول» in 2–3% of tech and opinion pieces. Rationed, not forbidden: the defect is using
them as the default exit.

**Close instead with** a forward-looking line، a question that keeps the reader thinking، a specific call to action، a genuine synthesis (not restatement)، or circling back to the opening with a new angle.

## 3. Transition overuse (the loudest fingerprint)

Over-use of explicit multi-word connectives — where a native writer would coordinate with clitic و/ف or
just start the next sentence — is one of the few features that genuinely does track machine-written
Arabic. Most drafted transitions are scaffolding the reader doesn't need.

**Measure it as an absolute density, not as a fraction of what you drafted** (a reviewer never sees your
first draft): **≤1 paragraph-initial connective per paragraph**, and the per-1,000-word caps below. Count only 3+ word connectors; never count و. `[convention — the Leeds Arabic
Discourse Treebank gives connective counts but no published per-100-word norm]`

**Measured, not guessed.** Native Arabic technical writers use heavy multi-word connectives far less
often than this skill assumed: **median 0.0 per 1,000 words, p90 2.6.** Over half of native technical
articles contain **none at all**. The old budget allowed ~7 per 1,000. Revised to the measured p90:

| Text length | Max formal transitions |
|---|---|
| 500 words | 1 |
| 1,000 words | 2 |
| 2,000 words | 4 |

`grounded (own corpus, 94 docs / 84,788 tokens / 9 sources, Arabic technical web prose, 2026-08)` — see
[measuring-arabic-style.md](measuring-arabic-style.md). In donor, marketing, or conversational copy,
allow somewhat more; this figure is from technical prose.

### Which connectives natives actually use

Counted across the 94-document corpus (99,479 words). This replaces the old flat ban-list with tiers
grounded in what native technical writers demonstrably do.

| Tier | Connective | Rate / 100k words | Articles using it |
|---|---|---|---|
| **A — the workhorse** | **لكن** | **227** | **64 / 94** |
| B — used, sparingly | وبالتالي | 19 | 9 / 94 |
| | على صعيد | 11 | 4 / 94 |
| | الأمر الذي | 9 | 7 / 94 |
| | في إطار | 8 | 4 / 94 |
| | من الجدير بالذكر · ومع ذلك | 6 | 5 / 94 · 4 / 94 |
| | من ناحية أخرى · في هذا السياق · تجدر الإشارة | 3 | 3 / 94 each |
| **C — absent from native tech prose (99k words); ≤1% of documents in every register except opinion** | **علاوة على ذلك · في هذا الصدد · مما لا شك فيه · من هذا المنطلق · من شأنه أن · نتيجة لذلك · بيد أنّ** | **0** | **0 / 94** |

**لكن carries the load — twelve times the next most common connective, in two-thirds of all articles.**
When you need an adversative, that is the native choice.

**Tier C is the strongest finding here.** Seven phrases the skill bans on stylistic grounds appear
**exactly zero times** in 99,479 words of native technical Arabic. They are not merely overused; they
are not part of this register at all. Their presence is a positive signal of machine or translated
origin, not a matter of taste.

**Re-audited across four registers** `audited 2026-10-15 across four native registers — tech, religious, donor, opinion; ~420k words; corpus-baseline/ban_audit.py`: Tier C holds — each phrase appears in ≤1% of native
documents everywhere — **with two exceptions in opinion columns:** «بيد أنّ» (3% of articles) and «من
شأنه أن» (4%) belong to the formal-opinion register. Flag them in tech, donor and accessible text; do not
flag them in a column. Register-specific too: «من الجدير بالذكر» appears in 6% of tech articles and nowhere
else, «بناءً على ما سبق» in 3% of fatwa answers and nowhere else.

Tier B is the useful nuance: several phrases the skill's heavy→light table tells you to replace *are*
used by natives — just rarely, and clustered in a handful of articles. Treat them as rationed, not
forbidden.

Otherwise prefer و / ف, أيضاً، كذلك، لذلك، مثلاً — or **no transition at all** (direct flow, pronoun
reference). Never start 3 consecutive paragraphs the same way.

**Change the type of connection, not the amount.** A comparable-corpus study (Alasmri & Kruger 2018)
found conjunctions used **more** in non-translated Arabic than in translated Arabic — the opposite of
what "explicitation" predicts. Native Arabic is heavily conjoined, but with **و and ف**, not with
multi-word transitions. So trim the heavy connectives *and restore the light ones*: ✅ ينمو الاقتصادُ
وتنخفض البطالة ❌ ينمو الاقتصاد. علاوةً على ذلك، تنخفض البطالة. Choose by relation (الفصل والوصل), not
by 1:1 mapping from *however / moreover / therefore*.

Corollary: **a text where no sentence begins with و is showing an English habit.** Arabic starts
sentences with واو العطف when the discourse is continuous; its total absence is itself a tell.
**Register matters:** natives open about a third of sentences with و in religious prose and a fifth
in opinion writing; donor copy varies by house (9–33%); technical web prose runs only ~5% ([measuring §6](measuring-arabic-style.md)). Apply this tell to
continuous prose, not to step-by-step technical writing.

## 4. English calques (literal translations — instant giveaways)

| English | Wrong literal | Natural Arabic |
|---|---|---|
| X is king | X هو الملك | X يتصدّر / يحتلّ المرتبة الأولى |
| the bottom line | الخط السفلي | الخلاصة / المهم أن |
| at the end of the day | في نهاية اليوم | في المحصلة / في النهاية (sparingly) — note «في نهاية المطاف» is **native** in opinion writing (5% of columns), not a calque |
| when it comes to | عندما يتعلق الأمر بـ (overused) | فيما يخصّ / في مجال / بخصوص |
| let's dive into | لنغوص في / لننغمس في | لنتناول / سنتحدّث عن |
| game changer | مغيّر اللعبة | نقطة تحوّل / حدث فارق |
| in a nutshell | في قشرة جوز | باختصار / في جملة واحدة |
| think outside the box | التفكير خارج الصندوق | التفكير الإبداعي / الخروج عن المألوف |
| take it to the next level | الرفع إلى المستوى التالي | الارتقاء بـ / تطوير |
| on the other hand | من الجانب الآخر | من ناحية أخرى |
| these days | في هذه الأيام | حالياً / في الوقت الحاضر — «في هذه الأيام» itself is ordinary Arabic; flag it only as a padding opener |

Also calqued English **syntax**: من المهم جداً أن نأخذ في الاعتبار أن → نُدرك أن / يجب أن نعتبر أن. بكل صراحة → بصراحة. على الرغم من حقيقة أن → على الرغم من أن.

Test: "Would a native speaker say this in normal conversation?" If no, rewrite.

**Measured** `audited 2026-10-15 across four native registers — tech, religious, donor, opinion; ~420k words; corpus-baseline/ban_audit.py`: the true calques — هو الملك، في نهاية اليوم، المستوى التالي، على الرغم من حقيقة أنّ —
occur **zero times** in native prose. خارج الصندوق، عندما يتعلق الأمر، قواعد اللعبة each appear in 1–2% of
documents in one register: borrowed idioms that have started to settle, worth avoiding but not proof of
translation.

**This table only catches borrowed vocabulary.** A text can pass every row and still be structurally
English — imported SVO order, 1:1 segmentation, over-explicit pronouns, nominalisation stacks,
الذي after indefinite heads. When a text feels translated but no calque is findable, escalate to
[translationese.md](translationese.md).

## 5. Hollow verbs, empty adjectives, spatial metaphors

**Hollow verbs** (theatrical inflation of simple actions): يغوص في → يستكشف؛ يسخّر/يستفيد → يستخدم؛ يعزّز (vague) → يبني/يطوّر؛ يشعل → يبدأ/يطلق؛ يُمكّن → يُتيح/يُسهّل؛ يُطلق العنان → يُطلق.

**Empty adjectives** — replace with evidence: ثوري/متطور، قوي/متين، سلس، ديناميكي، متعدد الأوجه، محوري. ❌ "نظام ثوري" → ✅ "نظام يُقلّل وقت المعالجة 50٪".
The test is **praise or description?** «سلس» (10% of native tech articles) and «ديناميكي» (5%) are
technical terms when they describe behaviour — «تمرير سلس»، «صفحات ديناميكية» — and empty only as praise.
«متعدد الأوجه» and «سيمفونية» occur zero times in native prose; «ثوري» in 1% of opinion pieces.

**Spatial metaphors** for abstractions: نسيج، سيمفونية، مشهد، عالم/مجال، منارة، رحلة، خارطة طريق → use the literal noun (إطار، نظام، سوق، قطاع، مثال، عملية، خطة). Literal uses are fine: «رحلة» in donor copy is usually a real journey (displacement, travel to treatment), and «رحلة المستخدم» is a UX term of art.

**Emotional inflation — «الرومانتيكيّة».** Feeling poured over a text that exists to inform or persuade,
so that the reader is told what to feel instead of shown why. Hadeel Ahmad's diagnosis (*ثلاث أساليب
تدوينية أحاول الابتعاد عنها*، hadealahmad.com، 2020): these phrases never carry the idea, at best they do
nothing for the reader's understanding and often push them to misread it, and «صاحب المشاعر الأقوى
والصرخات الأعلى سينتصر في النهاية» instead of the better argument. Two families, his examples:

| Family | Examples | What to write instead |
|---|---|---|
| Exhortation — shouting at the reader | «قل لي بربك»، «توقفوا عن هذا الهراء أرجوكم»، «هل سنبقى هكذا للأبد»، «علينا أن نستيقظ» | the claim and its reason; let the reader reach the conclusion |
| Felt-but-empty praise | «يداعب القلب»، «يدفع الدفء في أطرافك»، «يشعرك بعظمة الأداء الفني» | the specific thing that produces the feeling: which scene, which decision, which number |

**Test: delete the phrase. If the reader loses no fact, it was inflation.** Then ask what caused the
feeling and write *that*. This is not a ban on emotion — fiction and memoir run on it, and donor copy
needs it — but the emotion has to come from facts the reader can see: «ترك سامر المدرسة ليقف مكان
أبيه خلف العربة» moves a reader; «قلوبنا تتفطّر على حاله» tells them to be moved. Most dangerous in donor
appeals and opinion columns, where it is easiest to write and hardest to notice.

**A direct ask is not inflation.** Native donor appeals close on the classical urging particle —
«فهلّا خفّفتم عنه؟»، «فهلّا كنّا سنداً لها» (28% of measured Molham appeals) — straight after the facts of
the need. The ask is tied to something concrete the reader can do; that is native practice. Inflation is
the feeling with nothing behind it.

**Religiously loaded terms as figures of speech** — never. «الثالوث» (a Christian doctrinal term) must not name a trio of measures/ideas → «الثلاثية» or simply enumerate the three items. Apply the same caution to any doctrinal vocabulary borrowed as rhetoric.

## 6. الصياغة المصنوعة — the composed sentence

A sentence can be grammatically clean, free of every fingerprint above, light, correctly
registered — and still be unmistakably machine-written, because it has the shape of a thing
**performed** rather than **said**. This is the hardest fingerprint here to see, because each of
its parts is a legitimate Arabic device. The tell is that they arrive together, and at a moment
that did not call for any of them.

The worked example is **this skill's own output**, from the rights page of a book, written by the
author in the first person about his own cover:

> ✗ ويخرج الغلاف وحده من ذلك. فهو مولَّدٌ بالذكاء الاصطناعيّ، وما وَلَّده برنامجٌ بلا يدٍ بشريّة
>   لا يقوم عليه حقُّ مؤلّفٍ في الأصل، فلا أدّعي فيه حقّاً ولا أمنح فيه رخصة.
>
> ✓ أمّا الغلاف فلا. صورته مولَّدةٌ بالذكاء الاصطناعيّ، والأرجح أنّه لا حقّ لأحدٍ عليها،
>   فلا أمنح فيها شيئاً.

Nothing in the ✗ is ungrammatical, heavy, calqued, or over-long. It is 30 words against 19, and it
is still the wrong sentence.

### 6.1 الحكمة المقحَمة — the inserted maxim

The writer states a **general law** in order to license a **particular act**.

«وما وَلَّده برنامجٌ بلا يدٍ بشريّة لا يقوم عليه حقُّ مؤلّفٍ في الأصل» is a sentence about copyright
doctrine, dropped into one man's statement about one book. Nobody writing his own rights page
stops to teach the reader the general rule; he says what he is doing.

**The test is not «is there a reason here» — a reason is welcome. It is «is the reason phrased as
a universal».**

| | |
|---|---|
| ✗ the maxim | وما وَلَّده برنامجٌ بلا يدٍ بشريّة **لا يقوم عليه حقُّ مؤلّفٍ في الأصل** — true of all images ever generated |
| ✓ the reason | **والأرجح أنّه لا حقّ لأحدٍ عليها** — true of this one, and hedged, because that is the honest state of it |

The universal is also where the overclaiming hides: the ✗ asserts a settled doctrine, and the ✓
says «الأرجح», which is what the writer actually knows.

### 6.2 الازدواج الختاميّ — the balanced close

«فلا أدّعي فيه حقّاً ولا أمنح فيه رخصة»: two negations in one shape — فـلا + verb + فيه + indefinite
accusative. The second limb is the first limb in a different costume. Claiming no right and
granting no licence are **the same act counted twice**, and the pair is there for cadence.

**This is not a ban on الازدواج.** It is native, old, and good; the finest Arabic prose is built on
it. The defect is *where it sits*: a symmetry landing on the last beat of a factual statement, doing
rhythm where meaning should be. Ask of the second limb: what does it add? If the answer is
«balance», delete it.

The same tell in its other dresses: a parallel triplet where two items would do, and the
«ليس X بل Y» frame used where plain Y is the whole claim.

### 6.3 الجملة الدوريّة — the periodic chain

statement ← فـ cause ← و law ← فـ conclusion, all on one breath, each clause owing its existence to
the one before. The sentence cannot be stopped anywhere without sounding unfinished.

This is the over-correction of a rule in SKILL.md: «when tempted to split, join with و/ف». That rule
is right and guards against fragmenting — but و/ف joining turns into this the moment every clause is
a *consequence* of the last, and the sentence is held open until the cadence lands.

**Test: read it aloud and try to stop in the middle.** A said sentence can be interrupted; a
composed one cannot.

### 6.4 And two smaller ones in the same sentence

- **الاستعارة في مقام الخبر.** «بلا يدٍ بشريّة» — a hand, for authorship. §5 bans spatial metaphors
  for abstractions; the bodily ones are the same move. In a rights page: «بلا إنسان» or name the
  thing.
- **الصياغة الإداريّة حيث تكفي الكلمة.** «ويخرج الغلاف وحده من ذلك» is the shape of a regulation.
  «أمّا الغلاف فلا» is a man talking about his book — and «من ذلك» pointed at nothing a reader can
  name, which is the usual company this construction keeps.

### The one question

**هل هذه جملةٌ قيلت أم جملةٌ صيغت؟** Was it said, or was it composed?

It is the Pub Test (§11) aimed at the *shape* of the sentence rather than its vocabulary, and it
catches what the Pub Test misses: every word in the ✗ above is a word an educated speaker uses. It
is the arrangement that no one would produce out loud.

## 7. Sentence structure & variation

Uniform sentence length is dull to read. Vary it — **for the reader, not to defeat a detector.**

> The old justification here ("AI text has low burstiness and perplexity, both detectable") does **not
> hold for Arabic.** Rich morphology and unvocalised orthography inflate per-token perplexity and type
> counts, degrading exactly those two signals; off-the-shelf perplexity detectors score at or near
> chance on Arabic benchmarks. What actually tracks machine Arabic is lexical diversity, connective
> over-use, and a nominal/SVO skew. See [measuring-arabic-style.md §3](measuring-arabic-style.md).

| Type | Words | Use |
|---|---|---|
| Punchy | 3–7 | emphasis, rhythm |
| Short | 8–12 | clarity |
| Medium | 13–20 | standard explanation |
| Long | 21–30 | nuance, complex ideas |

Rule of thumb per **5 consecutive sentences** (not per paragraph — native paragraphs are usually one or two sentences, see below): ≥1 short (<10 words), ≥1 long (>20), the rest medium.

**Vary below the cap, never through it.** Mean sentence length 12–18 words, 90th percentile 25–30, and
30 words is the accessibility cap — a sentence past it gets split.

**But there is a floor, and it is easy to fall through.** Variation needs long sentences as much as
short ones. Measured native Arabic technical prose runs a **mean of 23 words with 35% of sentences over
25** — this register deliberately writes tighter than that, but a text with *no* long sentences and a
mean under 12 has stopped simplifying and started fragmenting. Keep at least one sentence in ten above
25 words, hold short sentences under about a third of the total, and when you feel the urge to split,
**join with و or ف instead.** See [accessible-fusha.md §3](accessible-fusha.md).

- **Verb-initial word order is the Arabic default.** الكتابةُ فنٌّ مهمٌّ → تُعدّ الكتابة فناً مهماً.
  The direction is well established — original Arabic is markedly more verb-initial than translated
  Arabic, which is why it works as a translationese signal.
  > **Do not apply an absolute percentage.** The published 60–67% (Al-Khuli 1982: 64.21%; Alqassas et
  > al. 2020: 67% VSO) counts *linguistic clauses* in news, book and speech corpora. Measured on
  > verified-native Arabic **web technical** prose, the same idea comes out at **46% per clause and 32%
  > per punctuation-sentence** — because Arabic web paragraphs merge ~2.6 clauses per punctuation mark.
  > A threshold borrowed across those units flags good native writing as translated. Judge by eye
  > (does the sentence open with a verb after any و/ف?) or against a corpus you measured the same way.
  > [measuring-arabic-style.md §1, §6](measuring-arabic-style.md)
- **Active voice ~80%** `[convention — no published MSA figure exists]`. Count «تمّ/جرى + مصدر» as
  passive when you measure, or you will undercount badly.
- **Paragraphs: one idea, ~30 words** `grounded (own corpus, 94 docs)` — native web technical prose runs
  a median of 1 punctuation-sentence per paragraph, 62% of them single-sentence. Vary opening type
  (direct / question / abrupt / reference-back / concrete detail). Use direct address (أنت): يمكنك أن،
  not من الممكن للشخص أن.

## 8. Vocabulary richness

**Decide the scope first — this rule does not apply to everything.**

| Word type | Rule |
|---|---|
| **Terms of art** — the domain concepts, entities, and variables the text is about (الخوارزمية، التضخّم، الذكاء الاصطناعي، الزكاة) | **Never vary. One term per concept, whole document.** A shifting label costs the reader more than repetition ever does. This holds in *any* genre, not just technical text. |
| Connectives, framing verbs, general adjectives, filler nouns | Vary — the rule below |

With that settled: AI repeats a small active lexicon. Don't reuse a transition, or an adjective more than twice, within ~300 words.

| Overused | Vary with |
|---|---|
| مهمّ | أساسي، ضروري، بالغ الأهمية — or say *why* it matters |
| تطوير | تحسين، ترقية، تنمية، تقدّم |
| تحديات | عقبات، صعوبات، معوّقات، مشكلات |
| يساهم في | يدعم، يُساعد على، يُسهّل، يُتيح |
| كبير | واسع، ضخم — or give the number |
| واضح | ظاهر، صريح، بيّن |

The alternatives never include a §5 word. محوري، يُعزّز، يُمكّن are **rationed, not banned** — natives
do use them, rarely: in 99,479 words of native technical prose, محوري 6 times (5/94 docs), يعزّز/تعزيز
30 (≈10 docs), enabling يُمكّن/تمكين ≈20 — against أساسي 155 (68 docs), يتيح 64, يساعد 63. Reaching for
them as *upgrades* is the fingerprint. جليّ (2 in 99k) is archaic-tier; see accessible-fusha §5.

**Intensifiers:** Arabic emphasizes through structure, not adverbs. مهمّ **جداً** → بالغ الأهمية؛ صعب **بشكل كبير** → أشدّ صعوبةً؛ replace "بشكل + adj" with a direct adverb (بوضوح، بفعالية، سريعاً).

In precise/technical/legal text the term-consistency rule above extends further — treat most content nouns as fixed, not just the headline concepts. Use standard collocations (القوة القاهرة, not "فعل الرب"); choose polysemous words by field (فريق = rank vs group; هيكل = structure vs corpse), not by a wish to avoid repetition.

## 9. Register

**Full genre specification is in [register-and-variety.md](register-and-variety.md)** — thirteen genres
against sentence norms, person/address, instruction form, terminology policy, and formality, plus the
person-and-address policy for UI and the fuṣḥā/dialect decision tree.

The two rules that belong here:

- **Pick a register and hold it.** Don't drift academic→colloquial mid-paragraph. Signs of the wrong
  one: every sentence fully grammatical with explicit structure and uniform length (too formal);
  missing endings and colloquial function words (too casual).
- **Distinguish dialect *bleed* from dialect *choice*.** Colloquial leaking into an MSA text is a
  defect. Deliberate, consistent dialect in a single-market social or advertising asset is a legitimate
  professional choice — with hard exclusions for anything religious, legal, signed, or cross-border.
  The decision tree and the exclusion list are in the register file.

## 10. Marketing & UX copy

- **No synthetic emotion / cold openers:** not "هذا المنتج رفيق رائع في رحلتك!", "يا إلهي، إنه مذهل!", or "مرحباً، تحقّق من هذه الخدمة". Open with a real pain point, a striking fact, or a micro-story; emotional resonance from line one — carried by the facts, never by emotional phrasing (see «الرومانتيكيّة», §5).
- One specific CTA: "احجز استشارتك المجانية الآن", not "تواصل معنا". Delete every sentence that doesn't advance persuasion.
- **UX microcopy** needs empathy: خطأ في الإدخال. حاول مرة أخرى → يبدو أن هناك مشكلة بسيطة، لنحاول مرة أخرى. Match tone to user state (welcoming for first-time, reassuring on error, warm on success). Never blame the user, and never address them with a gendered verb — status text is impersonal: ✅ تعذّر الاتصال ❌ أنتِ غير متصلة. Address and instruction-form rules: [register-and-variety.md §2](register-and-variety.md).
- (Charity/Islamic-giving wording: defer to **ngo-communications** — its glossary and dignity rules govern.)

## 11. The Pub Test

Before finalizing any sentence: *Would an educated native speaker say this to a peer over coffee?* If no, rewrite to be grounded and conversational. If a word belongs in a corporate press release rather than a conversation, delete it.

Avoid too: hypothetical framing (تخيّل أنك… / لنفترض أن…) — use real cases; "both sides" hedging without a data-backed stance; stacked "Not X but Y" symmetry and parallel triplets.
