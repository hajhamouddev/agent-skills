# Arabic Grammar Rules for AI Writing

Quick-reference grammar targeting the specific failure patterns AI produces in Modern Standard Arabic. Each section pairs the rule with the wrong/right examples AI most often gets wrong. **All items here are defects — fix before output.**

Severity: agreement, i'rab, plurals, passive, negation, and tense errors are **critical/high** — they must be fixed. Treat everything in this file as mandatory, not stylistic, **except** where a section says otherwise: §10 (existential «هناك»), the coordinated-head note in §7, the «أكلوني البراغيث» note in §1.1 (a weaker variant, never generated, but not a grammar defect), and the alternative plural adjectives in §3. Those are labelled.

## 1. Agreement

### 1.1 Verb–subject

Word order decides how much the verb agrees.

- **Verb before an explicit subject (VSO): the verb is singular** and agrees in gender only.
- **Verb after the subject (SVO): full agreement** in gender and number — the verb carries the pronoun.

| Subject | Verb first (VSO) | Subject first (SVO) |
|---|---|---|
| Masc sing | **كتبَ** الطالبُ | الطالبُ **كتبَ** |
| Fem sing | **كتبتِ** الطالبةُ | الطالبةُ **كتبتْ** |
| Masc dual | **كتبَ** الطالبانِ | الطالبانِ **كتبا** |
| Fem dual | **كتبتِ** الطالبتانِ | الطالبتانِ **كتبتا** |
| Masc plural (human) | **كتبَ** الطلابُ / المعلّمونَ | الطلابُ **كتبوا** |
| Fem plural (human) | **كتبتِ** الطالباتُ | الطالباتُ **كتبنَ** |
| Non-human plural (sound or broken) | **ظهرتِ** النتائجُ / الفرصُ | النتائجُ **ظهرتْ** |

❌ **كتبوا الطلابُ / كتبا الطالبانِ** — dual/plural marking on a verb before its explicit subject is the
لغة «أكلوني البراغيث». It is attested (﴿وأسرّوا النجوى الذين ظلموا﴾) and *معجم الصواب اللغوي* ranks it
صحيحة, below the فصيحة singular — but the Cairo Academy refused to make it a productive rule. Never
generate it; in review it is S3, not a grammar defect. A human masculine broken
plural after the verb may take either gender (قال الرجالُ / قالتِ الرجالُ); prefer the masculine.

The AI failure zone is verbs separated from their subject by a relative clause or prepositional phrase — trace back to the true subject.

| Wrong | Right |
|---|---|
| إنّ المبادرات التي أطلقتها الوزارة **يهدفُ** إلى… | إنّ المبادرات … **تهدفُ** إلى… |
| الفرص التي توفّرها التكنولوجيا **يمكّنُ** الطلاب | الفرص … **تُمكّنُ** الطلاب |
| التحديات التي نواجهها **يتطلّبُ** حلولاً | التحديات … **تتطلّبُ** حلولاً |

### 1.2 Noun–adjective

Adjectives match the head noun in **definiteness, gender, number, and case**. Agreement "decays" toward the end of a chain — the 2nd/3rd adjective drifts to default masculine nominative. Check every adjective.

| Wrong | Right |
|---|---|
| قدّمت الحكومة حلولاً **مبتكرٌ** | حلولاً **مبتكرةً** |
| القضايا السياسيةَ الراهنةَ وال**معقّدُ** | …وال**معقّدةَ** |
| حلولاً مبتكرةً و**سريع** | …و**سريعةً** |

## 2. I'rab (case marking)

| Case | Function | Sing | Dual | Sound masc pl |
|---|---|---|---|---|
| Nominative (رفع) | subject, khabar inna | ـُ | انِ | ونَ |
| Accusative (نصب) | object, khabar kana | ـَ | ينِ | ينَ |
| Genitive (جر) | after preposition, mudaf ilayh | ـِ | ينِ | ينَ |

AI pattern: starts a phrase with correct case, "loses momentum," reverts to nominative by the end; mishandles coordinated adjectives and dual forms. After any sentence with kana/inna or an extended adjective chain, verify each word's case.

| Wrong | Right |
|---|---|
| كان المهندسونَ **المشرفينَ** على الموقعِ حاضرينَ | كان المهندسونَ **المشرفونَ** على الموقعِ حاضرينَ |

## 3. Plurals

| Type | Formation | Grammatical gender |
|---|---|---|
| Sound masculine | + ونَ/ينَ | masculine plural |
| Sound feminine | + ات | feminine plural |
| **Broken, non-human** | internal pattern change | **feminine singular** |
| **Broken, human** | internal pattern change | **plural** in modern prose (feminine singular is classical but marked) |
| Dual | + انِ/ينِ | matches original |

**The single most common AI plural error: masculine agreement with a non-human plural instead of feminine singular.** كتب، بلاد/بلدان، بيوت، شوارع، مدن، أسباب، طرق، مشاكل، مشاريع → all feminine singular for agreement.

**Human broken plurals are the exception.** رجال، طلاب، علماء، أطباء take plural agreement in modern
prose: الرجالُ المجتهدونَ، الأطباءُ الماهرونَ، الطلابُ حضروا. The feminine singular (رجالٌ كثيرةٌ، تلك
الرجالُ) is defensible in classical grammar but reads as an error today — never generate «الأطباءُ
الماهرةُ» or «الطلابُ الذكيةُ».

| Wrong | Right |
|---|---|
| الكتبُ الجديدُ متاحٌ | الكتبُ الجديدةُ متاحةٌ |
| المشاريعُ الناجحُ | المشاريعُ الناجحةُ |
| الرجالُ المجتهدُ | الرجالُ المجتهدونَ |

Non-human broken plurals also accept a sound feminine plural or a broken-plural adjective (كتبٌ قيّماتٌ،
عظامٌ رميمٌ — both فصيحة in *معجم الصواب اللغوي*). Default to the feminine singular, but do not "correct"
the others.

Sound masculine plural **loses its final nun in idafa**: حضر **معلّمو** المدرسةِ, not المعلّمونَ المدرسةِ.

### 3.1 Numbers and the counted noun (العدد والمعدود)

Only 3–10 take a plural noun. **From 11 up the counted noun is singular** — the most frequent AI
number error is a plural noun after 11–99.

| Number | Counted noun | Gender of the number | Example |
|---|---|---|---|
| 1, 2 | the noun itself; the number follows as an adjective | agrees | مشروعٌ واحدٌ، مشروعان |
| 3–10 | **plural, genitive** | opposite | ثلاثةُ مشاريعَ، ثلاثُ دولٍ |
| 11, 12 | **singular, accusative** | both parts agree | أحدَ عشرَ مشروعاً، إحدى عشرةَ دولةً، اثنا عشرَ شهراً |
| 13–19 | **singular, accusative** | units opposite, عشر agrees | خمسةَ عشرَ مشروعاً، خمسَ عشرةَ دولةً |
| 20–99 | **singular, accusative** | decades invariable; units 3–9 opposite | ثلاثونَ دولةً، خمسةٌ وعشرونَ مشروعاً |
| 100, 1000 and multiples | **singular, genitive** | مئة invariable; آلاف after 3–10 | مئةُ عامٍ، ألفُ مستخدمٍ، ثلاثةُ آلافِ مستخدمٍ |

| Wrong | Right |
|---|---|
| خمسة عشر **مشاريع** | خمسةَ عشرَ **مشروعاً** |
| عشرون **دول** | عشرونَ **دولةً** |
| مئة **أعوام** | مئةُ **عامٍ** |
| 20 **دول** / 150 **مستخدمين** | 20 **دولةً** / 150 **مستخدماً** |

**Digits hide the number, not the noun.** The counted noun still takes the form the spoken number
demands; read the figure aloud and inflect the noun for it. For compound numbers, the last spoken
element governs: ١٠٣ = مئة وثلاثة → كتبٍ; ١١٥ = مئة وخمسة عشر → كتاباً. Spelling 3–10 out in careful
prose is covered in [orthography-and-rtl.md §D2](orthography-and-rtl.md).

## 4. Kana and its sisters

Members: كان، أصبح، أضحى، أمسى، ظلّ، بات، صار، ليس، ما زال، ما برح، ما فتئ، ما انفك، ما دام.
Effect: subject (ism) stays **nominative**; predicate (khabar) becomes **accusative**, and **every word** of a multi-word predicate stays accusative.

| Wrong | Right |
|---|---|
| ما زالت هذه القضيةُ عقبةً **كؤودٌ** | …عقبةً **كؤودَ** |
| أصبحت النتيجة واضحةً **جليّةٌ** | …واضحةً **جليّةً** |

## 5. Inna and its sisters

Members: إنّ، أنّ، كأنّ، لكنّ، ليت، لعلّ.
Effect: subject (ism) becomes **accusative**; predicate (khabar) is **nominative**.

| Wrong | Right |
|---|---|
| إنّ **الطالبانِ** … **مبدعينِ** | إنّ **الطالبينِ** … **مبدعانِ** |

(إنّ العلمَ نورٌ — subject accusative, predicate nominative — is correct.)

## 6. Prepositions & transitivity

Transitive verbs take a direct object with **no** preposition. AI inserts في/من/عن on the English pattern.

| Verb | Right | Common AI error |
|---|---|---|
| قرأ / كتب / درس | قرأ الكتابَ | قرأ **في** الكتاب |
| فهم | فهم المشكلةَ | فهم **من** المشكلة |
| بدأ | بدأ العملَ | بدأ **في** العمل |
| أنهى | أنهى المشروعَ | أنهى **من** المشروع |
| عرض | عرض الفكرةَ | عرض **عن** الفكرة |
| مناقشة (masdar) | مناقشة النتائج | مناقشة **في** النتائج |
| تحسين (masdar) | تحسين المهارات | تحسين **من** المهارات |

Verbs that **require** a specific preposition: اهتمّ **بـ**، عاش **في**، ذهب/سعى **إلى**، اعتمد **على**، يحتاج/استمع **إلى**، يؤثر **في** (formal) / على (common). Prefer idafa over a wordy prepositional phrase: كتابُ التاريخِ over كتاب في التاريخ; وزيرُ التعليمِ over وزير من التعليم.

## 7. Idafa (construct state)

First term (mudaf): no alif-lam, no tanween. Second term (mudaf ilayh): always **genitive**. The adjective follows and agrees with the **second** term's grammatical role: كتابُ **الطالبِ** الممتازِ; بيتُ **المدرسةِ** الكبيرةِ.

Two heads sharing one complement («جمع وتحليل البيانات») is a translationese pattern, not a defect — see [translationese.md §4](translationese.md).

## 8. Passive voice

Arabic has an **internal morphological passive** (vowel change inside the verb). AI imports the English analytic passive "تمّ/يتمّ + مصدر + من قِبَل/بواسطة" — grammatically tolerable but a glaring fingerprint. Forbid it.

| Active | Morphological passive |
|---|---|
| كتبَ | **كُتِبَ** |
| اعتمدَ | **اعْتُمِدَ** — waṣl hamza, voiced with ḍamma (اُخْتُتِمَ، اُسْتُخْدِمَ per *معجم الصواب اللغوي*), never written أُ |
| سرقَ | **سُرِقَ** |
| نفّذَ | **نُفِّذَ** |

Rule: agent known → **active** (أعلن الوزيرُ القرارَ). Agent unknown/irrelevant → **morphological passive** (أُعلِنَ عن القرارِ). Never "تمّ اعتماد القرار من قبل الإدارة".

**Ambiguity exception.** Unvocalised, a morphological passive can read as active (عُقِد/عَقَد، سُجِّل/سجَّل، عُلِم/عَلِم). Recast active **only when both** the bare form is genuinely ambiguous **and** the agent is recoverable. If the agent is truly unknown, keep the passive and add partial tashkeel (عُقِدَ، تُناقَش) rather than inventing an agent.

## 9. Negation

| Particle | Tense | Example |
|---|---|---|
| لا | present/imperative | لا أكتبُ / لا تكتبْ |
| لم | past (jussive) | لم أكتبْ |
| لن | future (subjunctive) | لن أكتبَ |
| ليس | nominal | ليس الكتابُ صعباً |

**"لن" already encodes future + negation. Never write "سوف لن".** Wrong: سوف لن نشارك → Right: لن نشارك.
*معجم الصواب اللغوي* gives «لن» as the only correct form: سوف marks the affirmative future, so «سوف لن» and
«سوف لا» are padding.

## 10. Existential clauses

**Style, not a defect — this section is the one exception in this file.** English "there is/are" has
no direct Arabic equivalent, and «هناك» calqued onto it is limp. But «هناك» is legitimately both
اسم إشارة and ظرف مكان, and no named style authority was found ruling against the existential use.
Treat it as filler to restructure away, not as an error to flag.

| Weak | Better |
|---|---|
| **هناك** فرق كبير | **يوجد** فرق / **يبرز** فرق |
| **هناك** أسباب عدة | **تتعدّد** الأسباب / **للأزمة** أسبابٌ عدّةٌ |

Use يوجد/توجد/يتوفر, a dynamic verb (يبرز، يظهر), or predicate-fronting.

## 11. Tense in academic writing

Past tense for completed methods, data collection, analyses, and prior studies. Present for established facts and current-study objectives. Future for forward-looking implications.

| Wrong (completed study) | Right |
|---|---|
| **يجمع** الباحثون العينات | **جمع** الباحثون العينات |
| **تستخدم** الدراسة المنهج | **استخدمت** الدراسة المنهج |
| أظهرت الأبحاث أن الماء يغلي (general truth) | **تُظهر** الأبحاث أن الماء يغلي |

## 12. Orthography & punctuation

**Full treatment lives in [orthography-and-rtl.md](orthography-and-rtl.md)** — decision procedures for همزة الوصل/القطع and ألف مقصورة, the hamza-seating rule with the Cairo/Damascus split, ة/ت/ه diagnostics, the proclitic contractions, the punctuation inventory with codepoints, selective tashkeel, numerals, dates, نقحرة, bidi, Unicode hygiene, and RTL typography. The defects most worth catching in a grammar pass:

- **ة vs ه:** الحضارة not الحضاره; الطالبة not الطالبه. Pause test: if it sounds /t/ in liaison, it is ة.
- **همزة وصل/قطع:** استخدام، انطلاق، اسم، ابن take a bare alif (وصل); إرسال، أحمد، إنّ take قطع. Diagnostic: prefix وَ and listen for the hamza.
- **ألف مقصورة vs ياء:** مستشفى، مصطفى، على، إلى with ى; a real yāʾ always dotted. Never merge the two.
- **Hamza seat:** أقوى الحركات — kasra → ئ, ḍamma → ؤ, fatḥa → أ, sukūn → ء. House choice: مسؤول، شؤون، يقرؤون.
- **Proclitics attach:** والكتاب, not و الكتاب. Mandatory contractions: ممّا، عمّا، ألّا، لئلّا.
- **Tashkeel: selective, never all-or-nothing** — only to resolve real ambiguity; the shadda is never optional.
- Arabic comma (،), semicolon (؛), question mark (؟ U+061F — never the Latin ?), «» quotes; space after punctuation, none before.
- **Never use the em dash (—)** — it is English punctuation. Use ، : () or restructure.
- **No Oxford comma** — Arabic repeats the conjunction: حضر أحمدُ ومحمدٌ وعليٌّ.
