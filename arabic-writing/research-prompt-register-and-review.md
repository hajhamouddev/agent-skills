# Deep Research Task: Arabic Register Taxonomy, Variety Selection, and the Review Workflow

> **Not a reference file.** Research brief, pasted into a deep-research tool. Not
> linked from SKILL.md so it is never loaded as skill content.

## Objective

Three connected outputs:

1. A **register specification** covering the genres actually written today — including
   technical documentation, UX microcopy, video script, and donor appeal — not the
   generic academic/news/blog trio.
2. A **variety-selection rule**: when fuṣḥā is right, and when a dialect is the correct
   professional choice rather than a defect.
3. A **review workflow** — how Arabic text is professionally checked, in what order,
   against what error taxonomy, reported in what form.

All three as operational rules with testable triggers, ❌/✅ Arabic examples, and sources.

## Do not re-derive

My existing standard covers grammar defects, AI fingerprints (openings, transitions,
calques, hollow verbs, burstiness), and article structure. Its register section is a
five-row table — Academic / News / Blog / Social / Professional email — with tone,
sentence-length, and vocabulary columns, plus the instruction "pick a register and hold
it." That table is too coarse and omits the genres I write most. Treat it as the thing
being replaced.

Also note: my standard currently treats **all** dialect presence as "dialect bleed," a
defect. Question that.

## Research questions

### A. Register taxonomy

1. Build a genre list that covers, at minimum: long-form explanatory/technical article;
   software and API documentation; UI strings and UX microcopy; error and empty states;
   video script / narration; news report; opinion and analysis; academic paper;
   legal/contractual text; donor appeal and fundraising email; newsletter; social post;
   professional email. For each, source the actual conventions rather than inferring:
   - sentence length and structure norms
   - **person and address**: أنت vs. أنتم vs. المستخدم vs. impersonal vs. passive —
     and gendered address (أنتِ), which Arabic UI writing must decide and English does
     not
   - imperative vs. maṣdar for instructions (احفظ vs. الحفظ vs. حفظ) — what do the
     published guides mandate?
   - terminology policy (fixed term per concept vs. varied)
   - formality markers, honorifics, and how they scale by audience
2. Mine the **published Arabic style guides** that actually exist and are rarely used:
   the Microsoft Arabic Style Guide, Google's Arabic style/localisation guidance, Apple's
   Arabic guidelines, Mozilla/MDN Arabic localisation conventions, دليل الجزيرة للأسلوب,
   BBC Arabic guidance, UN Arabic translation guidance, and Arabic technical-writing
   practice at Hsoub Academy and similar. Quote their specific mandates. Where they
   conflict, say so and recommend.
3. Arabic broadcast and script writing (الإلقاء): what changes when Arabic is written to
   be **heard** rather than read — sentence length, unvocalised ambiguity that only
   matters aloud, numbers, foreign names, breath units?
4. Legal and contractual Arabic: what conventions are genuinely required (fixed
   terminology, definite structures, enumerations) versus inherited ornament that could
   be dropped?

### B. Variety selection — when dialect is correct

5. Map the real practice: in which contexts do Arab brands, publishers, NGOs, and
   government campaigns use dialect, and which dialect? What evidence exists on
   audience response to MSA vs. dialect in advertising, social content, and public-health
   or humanitarian messaging? Report actual studies and campaign data, not assertions.
6. The common claim that "MSA reads cold and distant to ordinary readers" — is it
   supported? By what evidence, and does it hold across genres and countries?
7. If dialect is chosen, how is it written **well**? Which orthographic conventions for
   Egyptian, Levantine, Gulf, and Maghrebi writing are stable enough to follow, and what
   are the consistency rules (a single dialect, consistent spelling of function words,
   no MSA/dialect drift mid-sentence)?
8. Pan-Arab reach: a single MSA version, an MSA version plus dialect social variants, or
   per-market localisation? What is the cost/benefit and what do multinational and
   INGO practitioners actually do?
9. Where is dialect a **risk**? Religious content, charity and zakat appeals, legal
   text, formal correspondence, anything carrying an institutional signature. Give the
   hard exclusions.

### C. The review workflow

10. How is professional Arabic text-checking actually structured? Distinguish and define,
    with sources: تدقيق لغوي / تدقيق إملائي / مراجعة أسلوبية / تحرير / مراجعة الترجمة.
    Who does what, in what order, and why does that order exist?
11. What do international standards say about revision roles and passes (ISO 17100
    translate–revise–review; editorial standards from publishing bodies), and how does
    that map onto reviewing an original Arabic text rather than a translation?
12. What **error taxonomies** are in use for Arabic quality assessment — MQM/DQF
    categories, Arabic proofreading checklists, academic Arabic writing rubrics, QALB or
    Arabic grammatical-error-correction datasets and their error typologies? Extract a
    category list I can adopt.
13. **Severity classification**: what makes an issue blocking versus advisory? Establish
    a defensible severity scale for Arabic (e.g. meaning-changing error > grammatical
    defect > register mismatch > stylistic preference) with the criteria for each level.
14. Pass order for review: is it more efficient to fix grammar before style, or style
    before grammar, and is there any evidence or established practice behind the answer?
    (My assumption is grammar → fingerprints → register → structure, because restyling
    a sentence that must be regrammared is wasted work. Confirm or refute.)
15. What should a review **report** look like — what does the writer need to act, and
    what should be silently fixed versus surfaced?

## Deliverables

1. **Register specification table** — genre × sentence norms × person/address policy ×
   instruction form × terminology policy × formality, every row sourced. Replaces my
   five-row table.
2. **A person-and-address policy** for Arabic UI and instructional text, resolving the
   gendered-address problem explicitly with what the major localisation guides do.
3. **Variety-selection decision tree** — fuṣḥā / accessible fuṣḥā / dialect, with the
   deciding questions, the hard exclusions, and the evidence behind each branch.
4. **Dialect-writing rules** for the case where dialect is chosen: consistency
   requirements and orthographic conventions per major dialect.
5. **Review workflow** — the passes in order, what each pass looks for, the adopted
   error taxonomy, the severity scale, and a report template. Include a fix-silently vs.
   surface-to-author rule.
6. **Three worked review examples** — a short Arabic passage reviewed end to end at each
   severity level, showing the report output, for: a technical article, a UI string set,
   and a donor appeal.
7. **Integration recommendation** — proposed reference filename(s) and outline, and
   exactly which parts of the existing style reference §8 (register) to replace.

## Method and quality constraints

- Cite everything with a resolvable URL or full bibliographic reference. Never invent a
  style guide, a standard, a study, or a statistic. Label editorial judgement
  `[judgement]`.
- For the dialect questions specifically: distinguish **evidence** (studies, campaign
  data, platform analytics) from **practitioner opinion**, and do not present the latter
  as the former.
- Where guides conflict (they will, especially on address and imperative form), present
  the positions and recommend one with reasoning.
- Prioritise Arabic-language sources; search in Arabic. Localisation style guides should
  be consulted in their Arabic editions where they exist.
- Every rule must be falsifiable by inspection.
- No recommendation may weaken grammatical correctness.
