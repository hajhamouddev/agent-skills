# Deep Research Task: Defining "Modern Accessible Fuṣḥā" as an Operational Writing Standard

> **Not a reference file.** This is a research brief to be pasted into a deep-research
> tool. It is deliberately not linked from SKILL.md so it is never loaded as skill
> content. Its output is intended to become a new reference in this skill.

## Objective

Produce a research-grounded, **operational** specification for writing Modern Standard
Arabic that is simultaneously (a) unambiguously فصيح — correct i'rab, correct
agreement, no dialect bleed, publishable in a serious outlet — and (b) immediately
understandable to an average educated Arab reader (secondary-school level, any Arab
country, reading on a phone, not a linguist and not a classicist).

The output must be usable as rules a writer or a language model can *follow and be
audited against* — not an essay about what good Arabic is. Every recommendation must
be stated as a rule with a testable trigger, a wrong example, a right example, and a
source.

## Context: what already exists (do not re-derive this)

I maintain an Arabic-writing standard that already covers three layers, and this
research must NOT duplicate them:

1. **Grammar defects** — verb/subject and noun/adjective agreement, i'rab and case,
   broken plurals treated as feminine singular, kāna/inna sisters, transitivity and
   preposition misuse, idafa, morphological vs. analytic passive, negation particles
   (لم/لن/لا/ليس), existential «هناك», academic tense, orthography (ة/ه, hamza,
   tashkeel, Arabic punctuation, no em dash).
2. **AI fingerprints** — banned formulaic openings («في عالمنا المعاصر»، «في ظلّ
   التطورات المتسارعة») and closings («في الختام»، «يمكن القول إنّ»), transition
   overuse budgets, English calques, hollow verbs (يغوص، يسخّر، يُمكّن), empty
   adjectives, spatial metaphors (نسيج، رحلة، مشهد), burstiness and sentence-length
   variation, verbal/nominal ratio, active/passive ratio, vocabulary variation.
3. **Article structure** — hooks, section depth, paragraph length, sourcing.

**The gap I am trying to close is different and specific:** text can pass all three
layers above and still be *heavy* — correct, unfingerprinted, well-structured فصحى
that an average reader finds tiring, archaic, over-formal, or bureaucratic. I need
the missing layer: **what makes فصحى light without making it less فصيح.**

Scope boundary: this must be a **language-general** layer usable for any Arabic text
(articles, donor copy, UX microcopy, translations). Site-specific or author-specific
voice is owned elsewhere and is out of scope.

## Core research questions

### A. The register itself — is there a defensible standard here?

1. How do Arabic linguists, editors, and translators actually name and delimit this
   register? Investigate and distinguish, with sources: العربية البيضاء / اللغة
   الوسطى / المستوى الثالث / لغة الصحافة / فصحى العصر / Educated Spoken Arabic (ESA)
   / Formal Spoken Arabic / "Modern Literary Arabic". Which of these are genuine
   descriptive categories, which are journalistic coinages, and which involve
   *spoken* varieties that must be excluded from a written-fuṣḥā standard?
2. What is the actual, defensible boundary between "simplified fuṣḥā" and
   "dialect-influenced Arabic"? Give concrete diagnostics — which simplifications
   preserve fuṣḥā status and which cross the line (e.g. syntactic simplification and
   lexical choice vs. dialectal particles, dialectal word order, loss of case).
3. Where do the pan-Arab intelligibility problems actually sit — Maghrebi vs. Levantine
   vs. Gulf vs. Egyptian lexical divergence *within written MSA*? Which words are
   silently regional (المحمول/الجوال/الموبايل/النقّال, هاتف, حاسوب/كمبيوتر/حاسب,
   سيارة terms, administrative and legal vocabulary) and what is the pan-Arab-safe
   choice for each? Build the largest defensible table of these you can.

### B. Measurable readability for Arabic

4. Survey the empirical work on Arabic readability and text simplification and report
   what is actually usable as a threshold. Cover at minimum: the OSMAN readability
   metric; Al-Khalifa & Al-Ajlan and successor work; the SAMER project (Simplification
   of Arabic Masterpieces for Extensive Reading) lexicon and its readability levels;
   the BAREC corpus and its levelled sentence annotations; Arabic Learner Corpus work;
   any Arabic adaptation of Flesch/Dale-Chall. For each: what it measures, what its
   levels mean, whether the resource is publicly usable, and what its known
   limitations are.
5. Convert this into concrete thresholds for a general adult reader: target and maximum
   **words per sentence**, **clauses per sentence**, **depth of embedding**, use of
   الجمل الاعتراضية, distance between a verb and its subject, chain length of idafa
   constructions (كتاب مدير إدارة شؤون الموظفين …), and how many تراكيب مركّبة per
   paragraph. Say explicitly where the number is empirically grounded and where it is
   an editorial convention.
6. Word frequency: what frequency resources exist for Arabic (Aralex, the
   Buckwalter–Parkinson frequency dictionary, KELLY, arTenTen-derived lists, SAMER's
   levelled lexicon), and can they be used to define a "tier" system — a core tier
   every educated reader knows, a middle tier acceptable with context, and a
   high/archaic tier to avoid unless the topic requires it? Give the method, not just
   the resource names.

### C. The craft — what practitioners actually do

7. **السهل الممتنع** as a technique, not a compliment: extract the concrete moves from
   Arabic writing pedagogy and from writers held up as exemplars of accessible fuṣḥā
   (candidates to assess: طه حسين، أحمد أمين، زكي نجيب محمود، محمد حسنين هيكل، أنيس
   منصور، جبران خليل جبران، غسان كنفاني، سمير أمين, plus contemporary Arabic technical
   writing at Hsoub Academy and similar). For each exemplar, characterise *mechanically*
   what makes the prose light — sentence shape, verb choice, connective habits, ratio
   of concrete to abstract nouns — and note where their style is dated and should not
   be imitated today.
8. Newsroom and institutional style guides: what do دليل الجزيرة للأسلوب, BBC Arabic,
   Reuters Arabic, UN/Arabic translation style guides, and major Arabic publishers'
   guides actually mandate about simplicity — sentence length, تكلّف, غريب الألفاظ,
   الحشو, preferring the verb over the maṣdar, avoiding nominalisation stacks? Quote
   the specific rules.
9. **الحشو والتكلّف**: catalogue the specific inflated constructions that make modern
   Arabic prose heavy and their light equivalents. I expect things in the family of:
   maṣdar stacking (قام بعملية تحليل → حلّل), عملية/قضية/مسألة as empty carrier nouns,
   في ما يتعلق بـ / بخصوص chains, من شأنه أن, يُعتبر بمثابة, وذلك من أجل, على صعيد,
   في إطار, بشكل/بصورة + adjective, redundant doublets (الشروط والأحكام style
   pairs used as ornament). Build this as a large substitution table with the
   grammatical reason each is heavy.
10. Where does **tashkeel** genuinely help comprehension for an average reader
    (disambiguating homographs, passive vs. active, rare words) versus where it is
    decoration? Give a rule for selective tashkeel.
11. Numbers, dates, transliteration of foreign names and technical terms, acronyms, and
    Latin-script insertions in Arabic body text: what is the pan-Arab-readable
    convention? (Arabic-Indic vs. Western numerals, تعريب vs. نقحرة vs. leaving the
    Latin term, first-mention gloss patterns.)

### D. The tension to resolve explicitly

12. Identify every place where "more accessible" **conflicts** with the existing
    standard I described above, and adjudicate each with reasoning. Known candidates:
    - Vocabulary *variation* (an anti-AI rule) vs. term *consistency* (an accessibility
      rule). When does each win?
    - The preference for the verbal sentence vs. readers finding fronted-topic nominal
      sentences easier on a phone.
    - Full i'rab correctness vs. constructions whose correct form (dual accusatives,
      الممنوع من الصرف, أسماء الخمسة) looks wrong to readers who half-remember the rule.
    - Morphological passive (correct, mandated) vs. genuine ambiguity when unvocalised —
      when should the sentence be recast active instead?
    - Sentence-length *variation* for burstiness vs. an upper bound for readability.
13. What must **never** be sacrificed for accessibility? Draw the hard floor.

## Deliverables — produce all of these

1. **A definition** of the target register in one paragraph, plus a named list of what
   it is not, with the sources that justify the boundary.
2. **A rule set** of 25–40 numbered rules, each with: trigger (when it applies), a
   ❌ wrong Arabic example, a ✅ right Arabic example, a one-line reason, and a source.
   Arabic examples must be real Arabic, not glosses.
3. **Substitution tables** — heavy→light phrasing; regional→pan-Arab lexicon; archaic/
   ornamental→current vocabulary. Maximise coverage; these tables are the highest-value
   output.
4. **Numeric acceptance gate** — a short checklist of measurable targets (sentence
   length distribution, embedding depth, idafa chain length, % of maṣdar constructions,
   % of core-tier vocabulary, tashkeel policy) that a text must pass, with the
   justification for each number and an honest note where the number is convention.
5. **Three worked before/after rewrites**, each 150–250 words: one technical/explanatory
   passage, one journalistic/analytical passage, one persuasive/donor-facing passage.
   Show the original heavy fuṣḥā, the rewritten accessible fuṣḥā, and an annotated list
   of which rule fired where.
6. **A conflict-resolution section** answering §D item by item.
7. **An integration recommendation**: whether this belongs as a new reference file in
   the arabic-writing skill (proposed filename and outline) or as edits to the existing
   grammar/style references — and exactly which existing rules must be amended to
   remove contradictions.

## Method and quality constraints

- **Prioritise Arabic-language sources.** Arabic linguistics literature, Arabic style
  guides, Arabic writing pedagogy, and Arabic corpora outrank English-language blog
  posts about Arabic. Search in Arabic.
- **Cite everything with a resolvable URL or full bibliographic reference.** Do not
  invent a source, a corpus, a metric, a statistic, or an attributed quotation. If a
  claim is your editorial judgement rather than a sourced finding, label it
  `[judgement]`.
- **Flag contested claims.** Where Arabic editors genuinely disagree (e.g. acceptability
  of «هناك», of «تمّ», of Western numerals, of ESA features in writing), present the
  positions and the strongest case for each rather than flattening it.
- **Every rule must be falsifiable by inspection.** "Write clearly" is not a rule;
  "no more than two coordinated clauses before the main verb" is.
- **No recommendation may weaken grammatical correctness.** Accessibility is achieved
  through syntax, lexis, and information order — never through tolerating an error.
- Note explicitly where evidence is thin, and say what would be needed to settle it.
