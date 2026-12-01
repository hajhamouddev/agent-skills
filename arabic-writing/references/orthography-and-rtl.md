# Arabic Orthography, Punctuation & Digital Rendering

Everything about **how Arabic is spelled, punctuated, numbered, dated, and rendered** — the layer
below grammar and style. Replaces the four-line §12 that used to live in the grammar reference.

**House defaults for a pan-Arab web article** (each justified below): Western digits · transliterated
month names (يناير) · guillemets «» · the waw hamza seat (مسؤول) · selective tashkeel · `text-align: start`.

## A. Orthography

### A1. همزة الوصل vs. همزة القطع

قطع is always pronounced and carries a written hamza (أ/إ). وصل is pronounced only utterance-initially
and is a bare alif (ا).

**Verbs**

| Form | Ruling | Examples |
|---|---|---|
| Triliteral past beginning with hamza | **قطع** | أخذ، أكل، أمر |
| Triliteral imperative | **وصل** | اكتب، اقرأ، العب |
| Quadriliteral (أفعل) — past, imperative, maṣdar | **قطع** | أكرم، إكرام؛ أرسل، إرسال |
| Five-letter (انفعل، افتعل) — past, imperative, maṣdar | **وصل** | انطلق، انطلاق؛ استمع، استماع |
| Six-letter (استفعل) — past, imperative, maṣdar | **وصل** | استخدم، استخدام |

**Nouns** — all take قطع (أب، أمل، إبراهيم، ألمانيا) **except** the fixed list:
اسم، ابن، ابنة، ابنم، امرؤ، امرأة، اثنان، اثنتان، ايمن الله، است — plus the maṣdars of five- and
six-letter verbs, which are وصل.

**Particles** — all قطع (إنّ، أنّ، إلى، إذا، أو، أم) **except** the definite article الـ.

**Diagnostic.** Prefix وَ or فَ and read in connected speech: hamza still heard → قطع (وَأخذ);
hamza drops → وصل (وَاستخدام). For a verb, bring the present tense: if the ياء المضارعة carries fatḥa
(يَجتهد), the past is وصل (اجتهد).

| ❌ | ✅ | Rule |
|---|---|---|
| أستخدام / إستخدام | استخدام | maṣdar of a six-letter verb → وصل |
| أنطلاق / إنطلاق | انطلاق | maṣdar of a five-letter verb → وصل |
| إسم | اسم | one of the fixed nouns → وصل |
| أبن / أثنان | ابن / اثنان | fixed nouns → وصل |
| قال ان | قال إنَّ | إنّ is a particle: قطع, and kasra after قال |
| على احمد | على أحمد | proper noun → قطع |

- **أن vs. إن** — both قطع, never interchangeable. أنْ subordinates; إنْ is conditional, إنَّ emphatic.
- **ابن vs. بن** — write **بن** only between two proper names on one line in a direct patrilineal
  chain (محمد بن عبد الله). Write **ابن** at the start of a line or phrase, after an interrogative
  hamza, when the second name is maternal, and whenever it does not stand between two names (ابن خلدون).
- **أخذ** (verb, قطع) vs. **آخذ** (participle, madda). Alif + hamza colliding → madda: قرآن، آدم، مبدآن.

### A2. ألف مقصورة (ى) vs. ياء (ي)

Final ى is the long /aː/; final ي is a real consonantal yāʾ or long /iː/. **The distinction is absolute.**

- **Four letters or more:** always ى (مصطفى، مستشفى، أهدى، كبرى) — **unless** the preceding letter is
  a yāʾ, then ا (دنيا، هدايا، أحيا، استحيا). يحيى (the name) is a deliberate exception, to separate it
  from the verb يحيا.
- **Three letters:** trace the root. Waw-origin → ا (دعا ← دعوت، عصا ← عصوان). Yāʾ-origin → ى
  (رمى ← رميت، فتى ← فتيان).
- **Particles** take ا **except four**: على، إلى، حتى، بلى.
- **Conventional ى in names:** موسى، عيسى، متى، كسرى، بخارى.

**The Egyptian dotless convention** (writing final ي as ى: على for علي، فى for في) is a regional print
habit, **not a sanctioned spelling**. It collapses على/علي، سلمى/سلمي، ليلى/ليلي, and it breaks stemming
and search indexing. **Always dot a real yāʾ; always leave ى undotted.**

### A3. Hamza seating

**قاعدة أقوى الحركات** — the seat follows the stronger of (the hamza's own vowel, the preceding vowel):
**kasra → nabra ئ > ḍamma → waw ؤ > fatḥa → alif أ > sukūn → on the line ء.**

**The one genuine academy split.** For a medial hamza followed by a waw, the two waws (توالي الأمثال)
are the problem:
- **Cairo Academy**, 46th session (1979/80), *corrected* its earlier position: write the hamza on a
  **nabra** where the preceding letter joins forward — مسئول، شئون — and **on the line** where it does
  not — رءوس.
- **Damascus Academy** kept the classical productive rule: **waw** — مسؤول، شؤون، رؤوس.

**Recommendation: the waw seat (مسؤول، شؤون، مسؤولية).** It follows the productive rule, dominates Gulf
and Levantine publishing, and is what NLP dictionaries and search indexes expect. Accept مسئول/شئون in
Egyptian-sourced copy rather than "correcting" it. *(Sources disagree on whether the nabra option dates
to 1960 or the 1979/80 correction; both spellings are defensible.)*

| Word | Correct | Why |
|---|---|---|
| يقرؤون | not يقرأون | ḍamma on the hamza beats fatḥa before it → waw |
| رئيس | uncontested | kasra → nabra |
| أسئلة | uncontested | medial kasra → nabra |
| بطيء | on the line | final hamza after a mad letter |
| هيئة | not هيأة | preceding sākin yāʾ acts with the force of kasra |
| مسؤولية | not مسؤلية / مسئولية | the long waw cannot be dropped |

**Final hamza + accusative tanwīn:** preceding letter does not join forward → alif stays detached
(جزءاً). Preceding letter joins → hamza takes a nabra to connect (بطئاً). **Preceded by an alif →
no tanwīn alif at all**; the fatḥatān sits on the hamza: ✅ بناءً، سماءً، أداءً، استثناءً، ابتداءً —
❌ بناءاً، سماءاً، أداءاً. Check «بناءً على» in particular — the misspelling is frequent.

### A4. ة / ت / ه

- **ة** — feminine singular nouns and adjectives: مدرسة، شجرة، عائلة. Also broken plurals of the
  قاضٍ → قضاة type.
- **ت** — sound feminine plurals (معلمات), verbs ending in ت (كتبتْ، كتبتَ), radical ت (بيت، وقت، بنت).
- **ه** — pronoun suffixes (كتابه، بيته) and genuine hāʾ (وجه، فقه، مياه).

**Pause test:** stop on the final letter. Sounds /h/ → ة or ه; sounds /t/ → ت.
**Continuity test:** run it into the next word. مياه النهر stays /h/ → ه. مدينة القاهرة shifts to /t/ → ة.

**الأسماء الخمسة** follow case, not spelling habit: جاء أبو بكرٍ / رأيت أبا بكرٍ / مررت بأبي بكرٍ.

### A5. Prefix attachment and mandatory contractions

Single-letter proclitics attach with **no space**: ❌ و الكتاب ✅ والكتاب. Same for فـ، بـ، كـ، لـ، سـ.
With لـ + الـ the alif drops: للمدير.

Mandatory assimilations — writing these apart is an error:

| Components | Written |
|---|---|
| من + ما / من + من | ممّا / ممّن |
| عن + ما / عن + من | عمّا / عمّن |
| أنْ + لا | ألّا |
| إنْ + لا | إلّا |
| لـِ + أنْ + لا | لئلّا |
| كي + لا | كيلا |

Also: ❌ إنشاء الله ✅ **إن شاء الله** · ❌ حين إذ ✅ **حينئذٍ** · plural relative is الذين, never اللذين.

### A6. The rest of the frequent-error list

ض/ظ confusion (ظابط for ضابط، ضهر for ظهر) · رضى for رضا، عصي for عصا · tanwīn written as a nūn ·
مائة where مئة is preferred · مبروك where مبارك is correct · قائلوا for قائلو (sound masculine plural
in idafa drops the nūn and takes **no** protective alif — الألف الفارقة belongs only to plural verbs).

## B. Punctuation

Modern Arabic punctuation was introduced by **أحمد زكي باشا** in *«الترقيم وعلاماته في اللغة العربية»*
(1912), commissioned by the Egyptian Ministry of Education and modelled partly on French practice.

| Mark | Codepoint | Use |
|---|---|---|
| ، | U+060C | clauses and list items; sits tight against the preceding word |
| ؛ | U+061B | between two clauses where the second is the cause or result of the first |
| ؟ | U+061F | direct questions (**never** the Latin ? U+003F) |
| : | U+003A | before lists, explanations, quoted speech — no space before, one after |
| «» | U+00AB / U+00BB | primary quotation marks; « opens |
| … | U+2026 | one character, never three typed periods |
| ( ) | U+0028 / U+0029 | glosses, foreign originals, parentheticals |

**Nesting:** guillemets outside, curly quotes inside — «قال: "لا أعرف" ثم صمت».

**Spacing:** no space before a mark, one space after. French-influenced Levantine typesetting puts a
thin space before : ؛ ؟ — don't; it opens visible gaps in justified text.

**English habits to refuse:**
- **The Oxford comma is wrong in Arabic.** Arabic repeats the conjunction instead of separating with
  commas. ❌ حضر أحمدُ، محمدٌ، وعليٌّ ✅ **حضر أحمدُ ومحمدٌ وعليٌّ**
- **Em dash (—)** — banned in body text. Use ( ) or a comma. En-dash only for numeric ranges.
- **Semicolon overuse** — Arabic carries flow on و/ف/ثم. Reserve ؛ for cause and result.
- **Title case** — does not exist. Hierarchy comes from weight, size, and colour.
- **Latin , and ?** inside Arabic — always ، and ؟, which are different codepoints.

## C. Tashkeel — selective, never binary

"Fully vocalise or omit entirely" is **wrong**, and the documented common error is treating tashkeel as
all-or-nothing. Partial vocalisation (التشكيل الوظيفي / الجزئي) is standard professional practice.

**The rule.** Vocalise only where a genuine reading ambiguity exists:

1. **Homographs** — عَقْد / عِقْد · عَلَم / عِلْم / عُلِمَ · قَدْر / قَدَر
2. **Passive vs. active** where context does not force it — كُتِب vs. كَتَب · يُستخدَم vs. يستخدِم
3. **Rare words, proper nouns, foreign terms** on first mention
4. **Case endings** only where the syntax is genuinely ambiguous (inverted clauses, object vs. subject)
5. **The shadda is always kept where it is phonemic** — عَلَّم vs. عَلِم — it is never optional

Full tashkeel is for Qurʾān, poetry, children's and L2 material, and dictionary head-words.
**Never leave a word half-vocalised in a way that implies the wrong reading.**

**Rendering reality.** Many common fonts position diacritics badly, stacked vowel+shadda breaks in
Arial/Times and in PDF export, and screen readers either skip diacritics or read them aloud
("fatḥa", "ḍammatān"), which makes fully-vocalised text unusable in TTS. Fonts that handle vowelled
text well: **Scheherazade New**, **Lateef**, **Amiri**, **Noto Naskh Arabic**.

## D. Numbers, dates, transliteration

### D1. Which digits

Mashriq print predominantly uses Arabic-Indic ٠١٢٣; the Maghreb uses Western 0123 (the ghubār forms
Europe inherited). **Both are correct Arabic.**

**Default: Western digits.** Universally readable, avoids the bidi separator traps below, and matches
technical content. Use Arabic-Indic only for Mashriq-targeted editorial, applied consistently.
**Never mix both systems in one document.**

- `font-variant-numeric` does **not** switch Arabic-Indic ↔ Western — that is locale/script digit
  substitution, not a numeric variant. Control it at the font/locale level or in JS:
  `new Intl.NumberFormat('ar-SA').format(1234.5)` → Arabic-Indic; pass `{numberingSystem:'latn'}` for Western.
- **Bidi trap:** European digits U+0030–U+0039 are Bidi_Class **EN**; Arabic-Indic U+0660–U+0669 are
  **AN**; Extended Arabic-Indic U+06F0–U+06F9 are **EN** — the last behaves unlike its visual siblings
  and changes how adjacent separators resolve (UAX #9).

### D2. Formatting

| Item | Convention |
|---|---|
| Decimal separator | ٫ U+066B with Arabic-Indic digits; period with Western |
| Thousands separator | ٬ U+066C with Arabic-Indic; comma or thin space U+2009 with Western |
| Percent | ٪ U+066A or %, **after** the number (٢٥٪) |
| Ranges | en-dash, wrapped in an LTR isolate when near Latin |
| Units | non-breaking space U+00A0 between number and unit |

**The 3–10 gender polarity** still applies when digits hide it: numbers 3–10 take the **opposite**
gender of the counted noun — ثلاثةُ كتبٍ (masc. noun, fem. number), ثلاثُ بناتٍ. A reader supplies the
polarity aloud, so **spell 3–10 out in careful prose** where the noun's gender is at stake.

### D3. Dates

- **Levant/Iraq:** كانون الثاني، شباط، آذار، نيسان…
- **Egypt/Gulf/Sudan:** يناير، فبراير، مارس، أبريل…
- **Maghreb:** its own variants — يناير، فبراير، مارس، أبريل، ماي، يونيو، يوليوز، غشت، شتنبر…

**Default: the transliterated set (يناير).** It is the most widely recognised across the Arab world;
use the Levantine set only for Levant-targeted content, or dual-notate for formal publications
(15 يناير / كانون الثاني 2024).

Order is day month year. Dual dating: `15 يناير 2024 م / 3 رجب 1445 هـ`, with **م = ميلادي** and
**هـ = هجري**. In a year span the earlier year sits on the right (2024–2026); isolate the span if it
abuts Latin.

### D4. Foreign names and terms (نقحرة)

**There is no binding standard.** ISO 233, ISO 233-2, and ALA-LC all romanize **Arabic → Latin** — they
do not govern writing foreign names *into* Arabic. Practice is house style.

**The /g/ problem** has six regional renderings: **ج** (Egypt), **ق** (Yemen/Sudan/Gulf), **ڨ**
(Tunisia/Algeria), **غ** (Levant, and older loans), **ڭ** (Morocco/Mauritania), **گ** (Iraq). The Cairo
Academy recommended گ in its 25th session, keeping غ in established loans (يوغسلافيا، غانا، جغرافيا) —
**the resolution was never implemented.**

**Procedure:**
1. If a conventional Arabic form exists, use it — لندن، نيويورك، غوغل.
2. Otherwise transliterate by pronunciation: **/g/ → غ** for pan-Arab copy (ج reads as /j/),
   **/v/ → ف**, **/p/ → ب**.
3. **First mention only:** Arabic form, Latin original in parentheses — غوغل (Google). Arabic alone thereafter.
4. **Acronyms:** translate where a standard Arabic name exists (UN → الأمم المتحدة); transliterate
   globally-known ones as a single token (يونسكو، ناتو); keep technical strings in Latin inside an
   isolate (HTTP، CSS، API).

## E. Bidi and rendering

### E1. Why it breaks

UAX #9 gives each character a Bidi_Class: strong **L** (Latin), **R/AL** (Arabic), weak **EN/AN**
(digits), and **neutral** (whitespace, most punctuation). A neutral between two strong characters of the
same direction joins that run; **between opposite directions it takes the paragraph's base direction** —
which is the root of nearly every bidi bug. Prefer **isolates over embeddings**: isolates were added in
Unicode 6.3 precisely because embeddings leak.

| Codepoint | Name | Use |
|---|---|---|
| U+200E / U+200F | LRM / RLM | zero-width strong marks |
| U+061C | ALM | Arabic-strength mark, forces neutrals to resolve RTL |
| U+2066 / U+2067 | LRI / RLI | open an isolate |
| U+2068 | FSI | isolate, direction from first strong character |
| U+2069 | PDI | close the isolate |

In markup prefer `<bdi>` (which defaults to `unicode-bidi: isolate`), `dir="auto"`, and
`unicode-bidi: isolate | plaintext` — MDN advises the element/attribute over CSS, because browsers are
permitted to ignore CSS styling.

| Symptom | Cause | Fix |
|---|---|---|
| Comma after a Latin item jumps into the Arabic run | neutral between L and R takes base direction | `<bdi>EGYPT</bdi>، <bdi>KUWAIT</bdi>` or append `&lrm;` after each Latin item |
| `!` or `؟` lands on the wrong side | neutral on a direction boundary | `&rlm;` after the mark, or wrap in `<bdi dir="rtl">` |
| `v2.1` renders as `2.1v` | LTR token + weak digits | `<bdi>v2.1</bdi>` or U+2066 … U+2069 |
| URL scrambles: `com.example//:https` | slashes and dots are neutral | `<bdi dir="ltr">https://example.com/path</bdi>` |
| Inline code `x + y = z` flips | operators are neutral | `<code style="unicode-bidi:isolate; direction:ltr">` |
| Parenthesis "faces the wrong way" | — | nothing to fix: always type `(` U+0028; the UBA mirrors at display time |

Strip or escape **U+202A–U+202E** in untrusted text — bidi overrides are a spoofing vector.

### E2. Pre-publish normalisation (scriptable)

1. Normalise to **NFC**
2. Convert **Presentation Forms-A U+FB50–U+FDFF** and **Forms-B U+FE70–U+FEFF** to base letters —
   legacy glyphs that break search, TTS, and layout
3. Strip **tatweel U+0640** — decorative, never semantic; it corrupts string lengths and queries
4. Audit **ZWNJ U+200C / ZWJ U+200D**, removing strays
5. Replace **bidi overrides U+202A–U+202E** with isolates, or remove
6. Decompose the **Allah ligature U+FDF2** to ا ل ل ه — OpenType shapes it anyway
7. **NBSP U+00A0** between number and unit, and inside names that must not wrap
8. **Enforce one digit system** — U+0660–U+0669 *or* U+06F0–U+06F9 *or* U+0030–U+0039, never mixed

```js
text.normalize('NFC')
    .replace(/\u0640/g, '')            // tatweel
    .replace(/[\u202A-\u202E]/g, '')  // bidi overrides
    .replace(/[\u200C\u200D]/g, '')   // ZWNJ / ZWJ, keep only where required
    .replace(/\uFDF2/g, '\u0627\u0644\u0644\u0647')  // Allah ligature to component letters
```

**Search-index only, never for display** — the standard Arabic NLP fold:
`.replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')` plus stripping U+064B–U+065F and U+0670.

### E3. Web typography

| Property | Value | Why |
|---|---|---|
| `line-height` | **1.7–1.9** (never below 1.6) | stacked diacritics and deep descenders clip |
| effective size | **+10–20%** over the Latin counterpart | Arabic reads smaller at equal px |
| `letter-spacing` | **never** | breaks cursive joins; words fracture into isolated letters |
| `text-align` | `start`, not `justify` | see below |
| logical properties | `margin-inline-start`, `padding-inline-end`, `dir="rtl"` on root | layout mirrors automatically |

**CSS kashida justification is dead.** The `kashida` value of `text-justify` shipped only in IE/EdgeHTML
and was formally removed in the W3C CSS Text Working Draft of **14 November 2013**. No modern browser
implements it; `text-align: justify` silently falls back to inter-word spacing and opens rivers.

Fonts: Scheherazade New, Lateef, Amiri, Noto Naskh Arabic, IBM Plex Sans Arabic, Noto Sans Arabic.
Avoid Arial/Tahoma for vowelled text.

```css
:lang(ar), [dir="rtl"] {
  font-family: "Noto Sans Arabic", "IBM Plex Sans Arabic", system-ui, sans-serif;
  font-size: 1.15rem;
  line-height: 1.75;
  text-align: start;
}
```

**RTL mirroring.** Mirror: overall layout, navigation and drawers, back/forward arrows, list numbering,
table column order, progress and multi-step indicators, and anything depicting time left-to-right.
**Do not mirror:** text and numbers themselves, clocks, media playback controls, logos, and technical
tables or code that must match an external API. For charts, reverse the axis through the charting
library's RTL option — SVG has no logical properties.

## Confidence

**Well sourced:** Unicode UAX #9 and the codepoints above · W3C alreq and the CSS Text WD kashida
removal · MDN on `<bdi>`/`dir`/`unicode-bidi` · the Cairo/Damascus hamza split (المجمع's published
resolutions, via *مجموعة القرارات العلمية في خمسين عاماً* pp. 308–312) · أحمد زكي باشا 1912 ·
the ISO 233 / ALA-LC direction point.

**[judgement] — editorial, not decreed:** Western digits as the pan-Arab default · transliterated month
names · the waw hamza seat · /g/ → غ · the percent-sign position · the line-height and font-size numbers.

**Weakly sourced, verify before relying on:** the claim that any specific style guide "mandates"
selective tashkeel (the practice is real and documented in tooling; the mandate attribution is not) ·
the transliteration examples, which describe prevailing press practice rather than a codified list ·
مبروك/مبارك and مائة/مئة, which are prescriptivist positions rather than settled rulings.
