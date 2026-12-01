# Deep Research Task: Translating Into Arabic Without Producing Translationese

> **Not a reference file.** Research brief, pasted into a deep-research tool. Not
> linked from SKILL.md so it is never loaded as skill content.

## Objective

Produce an operational rule set for producing Arabic translations (primarily from
English, secondarily from French) that read as **originally written Arabic** — not as
correct Arabic wearing English syntax. Output must be rules with testable triggers,
❌/✅ Arabic examples, and sources; not an essay on translation theory.

## The specific problem

A translated text can pass every existing check I have — no calques from my banned
list, correct agreement and i'rab, no formulaic openings — and still be unmistakably
translated, because the *shape* of the source survives: its sentence order, its
information structure, its cohesion habits, its paragraph rhythm, its explicitness.
Word-level calque tables do not catch this. I need the structural layer.

## Do not re-derive

My existing standard already covers: Arabic grammar defects (agreement, i'rab, broken
plurals, transitivity, passive, negation, existential «هناك»); a word-level English
calque table (X is king, at the end of the day, when it comes to, think outside the
box…); banned formulaic openings/closings; transition-density budgets; sentence-length
variation. Assume all of that and go past it.

## Research questions

### A. What translationese in Arabic actually consists of

1. Survey corpus-based research on **translated vs. originally-written Arabic**. Test
   the standard translation universals (explicitation, simplification, normalisation,
   source-language interference, unique-items under-representation) against Arabic
   specifically. Which are empirically supported for Arabic, and with what evidence?
2. Catalogue the **structural** traces of an English source in Arabic output, with
   diagnostics a reviewer can apply without seeing the source text. Expected families:
   - SVO word order imported where a verbal sentence is natural
   - over-explicit subject pronouns and repeated antecedents where Arabic drops them
   - English paragraph and sentence segmentation preserved 1:1
   - English cohesion (however / moreover / therefore) mapped 1:1 onto Arabic
     connectives instead of Arabic's own الفصل والوصل logic
   - punctuation-carried structure (dashes, semicolons, parentheticals) that Arabic
     would carry with الجملة الاعتراضية, واو الحال, or a new sentence
   - abstract-noun density and nominalisation stacks inherited from English
   - definiteness mismatches from the English article system
3. For each trace: how do you detect it, and what is the repair move?

### B. English→Arabic construction mapping

4. Build mapping tables for the constructions that most reliably break. At minimum:
   English relative clauses (restrictive vs. non-restrictive → الذي / صفة / حال / new
   sentence); present and past participles used adjectivally; gerunds; cleft and
   pseudo-cleft sentences ("It is X that…", "What matters is…"); "the fact that";
   stacked possessives ("the company's board's decision"); modality (may / might /
   should / would / could) and its Arabic equivalents with their real force; English
   perfect and progressive aspects mapped to Arabic tense/aspect; conditional types;
   negation scope; "there is/are" beyond the simple «هناك» case; passive with a
   retained agent; multi-adjective noun phrases.
5. Punctuation and typography transfer: what does an English source impose that Arabic
   should refuse (em dashes, semicolons, Oxford-comma lists, title case, quotation
   nesting, parenthetical asides)?

### C. Terminology decisions

6. When a source term has no settled Arabic equivalent, what is the decision procedure
   among: borrow and transliterate (نقحرة), calque, use an existing مجمع اللغة العربية
   coinage, coin new, or borrow-with-gloss on first mention? What determines the choice
   — audience, field, frequency of the term in the text, existing usage evidence?
7. Where do the **academy coinages diverge from actual usage** (حاسوب vs. كمبيوتر,
   برمجية, هاتف محمول/جوال, تطبيق, خوارزمية…)? Which academy terms genuinely won, which
   never did, and what evidence settles it? How should a writer choose when the correct
   term is the unfamiliar one?
8. Term consistency across a document: what do professional practice and standards
   (ISO 17100, termbase practice) require, and how does that interact with a
   stylistic preference for lexical variation?

### D. Transcreation and register

9. When should donor-facing, marketing, or campaign copy be **transcreated** rather
   than translated — and what is the decision test? What changes: appeals, metaphors,
   humour, cultural references, numbers/units, names, calls to action?
10. Institutional Arabic (UN, WHO, EU, World Bank, INGO) is both the largest available
    parallel corpus and a notoriously heavy register. Characterise "UN-ese Arabic"
    mechanically, and state clearly which of its conventions are worth adopting
    (terminology, precision) and which must be avoided (nominalisation, sentence
    length, agentless passives, formulaic connectives).
11. Cross-cultural pitfalls in humanitarian and charity translation: religious
    register, dignity in describing beneficiaries, emotional appeals that work in
    English and misfire in Arabic, gendered address, formality of the second person.

### E. Detection and QA

12. How can translationese be **measured**, not just felt? Report any published
    metrics or feature sets (n-gram divergence from native corpora, connective
    density, POS distribution shifts, sentence-length distribution vs. native
    baselines) and whether they are usable in practice.
13. What error taxonomies do professional Arabic translation QA frameworks use
    (MQM, DQF, or Arabic-specific rubrics)? Map their categories onto my rule set.

## Deliverables

1. **Diagnostic list** — 15–25 structural translationese symptoms, each with a
   detection test applicable without the source text, and a repair move.
2. **Mapping tables** — English construction → natural Arabic renderings, with the
   condition selecting each rendering. This is the highest-value output; maximise
   coverage.
3. **Term-decision procedure** — a flowchart or ordered test for the borrow / calque /
   coinage / gloss choice, plus a table of high-frequency contested terms with a
   recommendation and evidence.
4. **Transcreation decision test** — when to leave translation behind, and what may
   and may not change.
5. **Three worked before/after translations**, 150–250 words each (one technical, one
   institutional/report, one donor appeal): English source, a "correct but translated"
   Arabic version, the repaired Arabic version, and an annotated list of which
   diagnostic fired where.
6. **Integration recommendation** — proposed filename and outline for a new reference
   in the arabic-writing skill, plus which existing rules must be amended.

## Method and quality constraints

- Prioritise Arabic-language and Arabic-corpus sources; search in Arabic. Arabic
  translation-studies literature outranks English blog posts about Arabic.
- Cite everything with a resolvable URL or full bibliographic reference. Never invent a
  source, corpus, metric, statistic, or quotation. Label editorial judgement
  `[judgement]`.
- Every rule must be falsifiable by inspection.
- No recommendation may weaken grammatical correctness.
- Flag contested claims and present the competing positions rather than flattening them.
- State explicitly where the evidence is thin and what would settle it.
