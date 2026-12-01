---
name: arabic-writing
description: Use when writing, editing, or reviewing any Arabic-language text — articles, blog posts, essays, marketing or donor copy, social posts, emails, UX microcopy, or translations into Arabic — or when Arabic output reads stiff, machine-translated, or "AI-generated" (formulaic openings like "في عالمنا المعاصر", overused transitions like "علاوة على ذلك", English calques, broken verb/adjective agreement or i'rab) — or reads heavy, bureaucratic, archaic, or hard for an ordinary reader to follow. Covers Modern Standard Arabic grammar (agreement, i'rab, broken plurals, idafa, prepositions, passive, negation, existential, tense), the accessible-fuṣḥā register (الفصحى الميسّرة) with its readability gate, natural style, Arabic article structure, orthography, punctuation, RTL/bidi web rendering, genre register and UI address policy (masdar vs. imperative, gendered address), fuṣḥā vs. dialect selection, structural translationese with English→Arabic construction mapping and terminology decisions, and a staged review workflow with error taxonomy and severity scale.
---

# Arabic Writing

Arabic AI output fails in five ways at once, and they are **separate problems**: it is grammatically wrong (agreement, i'rab, broken plurals, prepositions — errors a native reader catches instantly), it is *fingerprinted* (formulaic openings, transition overuse, English calques, the "تمّ … من قِبَل" passive), it is *mis-registered* (academic stiffness in a blog, dialect bleed in formal text), it is *heavy* — correct, unfingerprinted, well-structured فصحى that still exhausts the reader through maṣdar stacking, filler, long verb–subject distances, and archaic lexis — and it is *composed*: clean, light, correctly registered prose that is still recognisably machine-made because it is shaped to be performed rather than said (§6 of the style reference). Grammar errors are non-negotiable defects; the rest is what makes correct Arabic still read as machine-written or feel like work to read.

**This skill owns Arabic-language quality only.** It deliberately does **not** re-cover what you already have:
- **humanize-writing** — general anti-AI prose principles (applies to any language). Apply it alongside this skill.
- **nonprofit-seo** — owns SEO, schema, keywords, hreflang, Arabic/multilingual search. Do not put SEO rules here; defer to it.
- **ngo-communications** — owns Islamic-giving terminology (zakat/sadaqah/qurbani), the EN/AR/FR glossary, and donor-facing register. Its glossary wins on any term choice.
- **syrian-arabic** — owns Syrian/Damascene dialect entirely: its orthography standard, function words, morphology, fuṣḥā-interference diagnosis and regional drift markers. **This skill decides *whether* a text should be dialect (see register-and-variety.md §3); `syrian-arabic` takes over once Syrian dialect is chosen.**

When asked to "write an Arabic article," this skill handles grammar + style + structure; pull SEO from nonprofit-seo and any charity/Islamic vocabulary from ngo-communications.

## How to use this skill

| Task | Read |
|---|---|
| Verifying grammar: verb/adjective agreement, i'rab/case, broken plurals, numbers and the counted noun, kana/inna, prepositions & transitivity, idafa, passive, negation, existential "هناك", academic tense | [references/grammar.md](references/grammar.md) |
| Killing the AI fingerprint: formulaic openings/closings, transition overuse, English calques, hollow verbs, spatial metaphors, **الصياغة المصنوعة (§6) — the sentence that is composed rather than said**, sentence-length burstiness, vocabulary richness, register, marketing & UX tone | [references/style-and-fingerprints.md](references/style-and-fingerprints.md) |
| Making correct Arabic **light**: the accessible-fuṣḥā register, verb-over-maṣdar, the filler delete-list, structural caps (sentence length, verb–subject distance, idafa chains), lexical tiers, pan-Arab vocabulary, selective tashkeel, the numeric acceptance gate | [references/accessible-fusha.md](references/accessible-fusha.md) |
| Spelling it right and shipping it on the web: همزة وصل/قطع, ألف مقصورة, hamza seating, ة/ت/ه, punctuation, selective tashkeel, numerals, dates, نقحرة, bidi, Unicode hygiene, RTL typography | [references/orthography-and-rtl.md](references/orthography-and-rtl.md) |
| **Translating into Arabic**, or fixing text that reads translated: the 24 structural diagnostics, English→Arabic construction mapping, terminology decision procedure, transcreation test, UN-ese avoid-list | [references/translationese.md](references/translationese.md) |
| Choosing the register and how to address the reader: the 13-genre spec, UI person/address policy (masdar vs. imperative, the gender problem), fuṣḥā vs. dialect, broadcast and legal Arabic | [references/register-and-variety.md](references/register-and-variety.md) |
| **Reviewing** Arabic (yours or someone else's): pass order, error taxonomy, severity scale, fix-silently rule, report template | [references/review-workflow.md](references/review-workflow.md) |
| Structuring an Arabic article/post: choosing the shape the idea needs (no universal template), openings, paragraph rules, endings, sourcing | [references/article-structure.md](references/article-structure.md) |
| **Whether a number in this skill is real:** the corpus audit (what's grounded vs. convention), measurement recipes and by-eye proxies, why burstiness/perplexity don't work for Arabic, how to build your own baselines | [references/measuring-arabic-style.md](references/measuring-arabic-style.md) |
| Constraining output at generation time (paste-in Arabic system-prompt block) | [references/system-prompt.md](references/system-prompt.md) |

## Non-negotiables (fix before output — these are defects, not style)

| Defect | Wrong | Right |
|---|---|---|
| Broken/non-human plural agreement | المبادرات … **يهدفُ** | المبادرات … **تهدفُ** (fem sing/pl) |
| Adjective decay in a chain | حلولاً **مبتكرٌ** | حلولاً **مبتكرةً** |
| Frankenstein passive | **تمّ** اعتماد القرار **من قِبَل** الإدارة | اعتمدت الإدارةُ القرارَ / اعتُمِدَ القرارُ |
| Double future negation | **سوف لن** نشارك | **لن** نشارك |
| Unneeded preposition after transitive verb | تحسين **من** المهارات | تحسين المهارات |
| English em dash (—) | جملة — جملة | use ، : () or restructure |

**«هناك» was demoted out of this table.** *معجم الصواب اللغوي* rates «هناك إجراءات…» فصيحة and
existential «هناك شبهٌ بينهما» صحيحة; it is legitimately both اسم إشارة and ظرف مكان. It is usually deletable filler — prefer restructuring
(«هناك أسباب كثيرة» → «للأمر أسبابٌ كثيرة») — but that is a style preference, not a defect.
Likewise bare «تمّ + مصدر» is ركيك, not ungrammatical; the hybrid «تمّ … من قِبَل» above stays a defect.
See [accessible-fusha.md §7](references/accessible-fusha.md).

**Reviewing rather than writing?** Go to [review-workflow.md](references/review-workflow.md) first — it
sets the pass order (meaning → grammar → fingerprints → lightness → register → structure → proof), the
error taxonomy, the severity scale, and what to fix silently vs. surface. The checklist below is the
write-side pass.

## Quick pre-output checklist

**Measure, don't eyeball.** For any draft over ~300 words, save it as UTF-8 text (blank line between
paragraphs) and run, from this skill's directory:

```bash
python3 scripts/measure.py draft.txt -b scripts/baselines/accessible.json   # the register's own targets
python3 scripts/measure.py draft.txt -b scripts/baselines/donor.json        # native range: tech | religious | donor | opinion
```

Standard library only. Every flag is two-sided — "below target" is a failure too (the 2026-10-15 test
drafts passed every density check and still missed the sentence band). Fix what it flags, re-run, then do
the by-eye items below that no script can check.


- [ ] **Non-human** plurals (sound or broken) take **feminine singular** verb + adjective agreement; human plurals take plural agreement (الطلابُ المجتهدونَ); a verb **before** its explicit subject stays singular (حضرَ الطلابُ, never حضروا الطلابُ)
- [ ] Every adjective in a chain matches noun in gender, number, definiteness, **and case**
- [ ] **Numbers:** 3–10 + plural genitive; 11–99 + **singular accusative** (عشرون دولةً, never عشرون دول); 100/1000 + singular genitive — also when written in digits
- [ ] No "تمّ/يتمّ + من قِبَل/بواسطة"; use active (agent known) or morphological passive (agent unknown)
- [ ] Future negation is "لن" alone; «هناك» restructured away wherever it is filler
- [ ] No formulaic opening ("في عالمنا المعاصر…", "في ظلّ التطورات…") or closing ("في الختام…", "يمكن القول إنّ…")
- [ ] **Judge against the right genre:** tech, religious, donor and opinion prose have different native densities and verb-initial rates — use the matching column in [accessible-fusha §3 «Gates by genre»](references/accessible-fusha.md), not the tech defaults
- [ ] **Heavy connectives ≤ 2.6 per 1,000 words** in tech prose (other genres: the gate table) — the native median is zero; ≤1 paragraph-initial connective per paragraph; و never counts
- [ ] **Sentence length in the band:** mean 12–18, nothing over 30, at least 1 sentence in 10 at **26–30**, short ones (≤10 words) under a third. **Count after drafting** — the 2026-10-15 test drafts missed the floor while following this list. Join with و/ف to build the long ones; split only past 30. Natives write longer (23 in tech, more elsewhere); this register is tighter on purpose — [accessible §3](references/accessible-fusha.md)
- [ ] **Verb-initial is common, not universal:** natives open about half of their clauses (a third of punctuation-sentences) with a verb — 45–60% per clause by register, never near 100%. Far below its register reads translated; near 100% is over-correction (the test appeal hit 86%). Front a topic now and then — [measuring §6](references/measuring-arabic-style.md)
- [ ] **Not structurally English:** no SVO by default, no over-explicit pronouns, no الذي after an indefinite head, no nominalisation stacks. In continuous prose some sentences open with و/ف — their total absence is a tell; in technical prose natives rarely do it (~5%)
- [ ] **Lightness:** قام بـ + مصدر recast by default (natives use it — it is صحيحة — but it is the heaviest common construction); تمّ/جرى + مصدر recast by default (a rare residual is native, ≤1/1k); no delete-list filler (تجدر الإشارة، يمكن القول، في ضوء ما تقدّم، وفي هذا الصدد)
- [ ] **Structural caps:** verb–subject distance ≤4 words; idafa chain ≤3 nouns; no chained الذي/التي
- [ ] **Terms of art held constant** — this overrides the vary-your-vocabulary rule
- [ ] Tashkeel is selective (ambiguity only), not all-or-nothing
- [ ] No English calques (see style ref), no hollow verbs (يغوص/يسخّر/يُمكّن), no spatial metaphors (نسيج/رحلة/مشهد), no emotional inflation (يداعب القلب/علينا أن نستيقظ — delete it; if no fact is lost, it was inflation), no religiously loaded terms as figures («الثالوث» → «الثلاثية»)
- [ ] Register matches the genre and holds throughout; Arabic punctuation (، ؛ ؟ «») and RTL
- [ ] **Variety is deliberate:** fuṣḥā / accessible fuṣḥā / dialect chosen on purpose, consistent, and never dialect for religious, legal, signed, or cross-border text
- [ ] **UI text:** no gendered address in status strings; one convention (masdar or imperative) held across all controls
- [ ] **Orthography:** همزة وصل/قطع correct (استخدام، انطلاق، اسم); final ى vs. ي dotted correctly; proclitics attached (والكتاب, not و الكتاب)
- [ ] **No Oxford comma** — Arabic repeats و: حضر أحمدُ ومحمدٌ وعليٌّ
- [ ] **Web output:** one digit system throughout; Latin runs, URLs, and version strings isolated (`<bdi>`); no `letter-spacing`; `text-align: start`
- [ ] Academic text: past tense for completed methods/studies, present for established facts
- [ ] Every statistic, date, event, and quote is sourced (carry over from article-structure)
- [ ] **Read the last sentence again.** Closings are where maxims and balanced pairs collect — both 2026-10-15 test drafts failed here and nowhere else.
- [ ] **قيلت أم صيغت؟** No maxim inserted to license a particular claim; no balanced pair closing a factual statement where one limb says it all; no clause chain that cannot be stopped in the middle. Every word can pass the pub test and the arrangement still fail it — [style §6](references/style-and-fingerprints.md)
- [ ] Pub test: would an educated native speaker say this sentence to a peer over coffee?
