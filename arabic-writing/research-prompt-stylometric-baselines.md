# Deep Research Task: Empirical Stylometric Baselines for Arabic Prose

> **Not a reference file.** Research brief, pasted into a deep-research tool. Not
> linked from SKILL.md so it is never loaded as skill content.

## Objective

Replace the unsourced numeric targets in my Arabic writing standard with
**corpus-grounded baselines**, and give each one a measurement method — both a tooling
recipe and a proxy a human reviewer can apply by eye. Where a number turns out to have
no empirical basis, say so and propose either a defensible replacement or its deletion.

> **Update (after the accessible-fuṣḥā research landed):** the sentence-length and paragraph rows
> below have since been revised to mean 12–18 / p90 ≤25 / hard max 30 and ≤4 sentences per
> paragraph — but those replacements are themselves labelled *convention*, not measured. Audit the
> new numbers as well as the old ones.

## The numbers currently in the standard, all unsourced

These are stated as targets in my style reference. I do not know where any of them came
from. Audit each:

| Current claim | Status to determine |
|---|---|
| ~50–60% verbal sentences (جمل فعلية), ~40–50% nominal | grounded / convention / wrong |
| ~80% active voice | grounded / convention / wrong |
| ≤2 formal transitions per 300 words (scaled table up to 4–5 per 800+ words) | " |
| "Delete ~60% of the transitions you first drafted" | **unmeasurable at review time** — needs restating as an absolute density |
| Sentence length: avg 15–20 words, range 5–35 | " |
| Per 5-sentence paragraph: ≥1 under 10 words, ≥1 over 20 | " |
| Paragraph 2–5 sentences, max ~6 lines | " |
| Don't reuse a transition or adjective more than twice per ~300 words | " |
| Section 200–400 words per H2; article 1200–2500 words | " |
| A visual every 300–400 words | " |

## Research questions

### A. Corpora of human Arabic prose

1. What corpora of **originally-written** (not translated) Arabic are available and
   usable, broken out by genre — news, long-form journalism, blogs, technical writing,
   academic, literary, institutional? Assess at minimum: arTenTen, Arabic Gigaword,
   OSIAN, KSUCCA, the Hindawi books corpus, Shamela (classical, for contrast),
   AraBench/OSACT resources, and any Arabic blog or web-genre corpus. For each: size,
   genre composition, whether translated text is filtered out, licensing, accessibility.
2. Which of these separate **translated** from **original** Arabic? A baseline computed
   over translated news is not a baseline for native style.

### B. Published measurements

3. What has actually been measured on human Arabic prose, with citations? Seek published
   figures for: verbal vs. nominal sentence ratio by genre; active vs. passive rates
   (and how the analytic «تمّ» construction is counted); connective and discourse-marker
   density; sentence-length distributions (mean, median, spread) by genre; paragraph
   length; lexical richness (TTR, MATTR, MTLD) and how Arabic morphology distorts it;
   frequency of the maṣdar construction; idafa chain lengths.
4. Where a figure exists, report the corpus, genre, sample size, tokenisation choices,
   and the year — Arabic prose style has changed measurably across the last century, so
   a figure from classical or mid-century text is not a target for a 2026 blog.
5. Where **no** figure exists, say so plainly rather than estimating.

### C. Do the AI-detection premises hold for Arabic?

6. My standard leans on "burstiness" and "perplexity" as detectable signals. Assess
   whether these transfer to Arabic: how do rich morphology, clitic attachment, and
   orthographic ambiguity (unvocalised text) affect per-token perplexity and
   sentence-length variance as discriminators? Is there published work on detecting
   machine-generated or machine-translated **Arabic** specifically, and what feature
   sets does it find discriminative?
7. Which features actually separate LLM Arabic from human Arabic in the literature —
   and do they match my rule set, contradict it, or point at things I'm missing?

### D. Measurement method

8. For each metric worth keeping, give a **concrete measurement recipe** using tools
   that exist and run: CAMeL Tools, MADAMIRA, Farasa, Stanza, UD Arabic treebanks
   (PADT/NYUAD), or plain regex where sufficient. Specify: how to segment sentences in
   Arabic reliably (a hard problem — no full stop discipline in much Arabic text), how
   to classify a sentence as verbal vs. nominal automatically, how to detect passive in
   unvocalised text, how to count connectives without false positives on «و».
9. Note where automated measurement is unreliable and manual judgement is required.
10. For every metric, give a **reviewer proxy**: what a human editor can check by eye in
    under a minute, without tooling, that approximates the metric.

### E. Verdicts

11. For each row in the table above: keep as-is / revise to X / restate as measurable /
    delete. Give the reasoning and the source for every verdict.
12. Propose any metric I am **missing** that the literature says matters more than the
    ones I have.

## Deliverables

1. **Baseline table** — metric × genre × value × corpus/source × confidence. Confidence
   must be one of: empirically grounded, professional convention, or unsupported.
2. **Verdict table** — the audit of my ten existing numbers, with replacements.
3. **Measurement spec** — for each retained metric: the tool, the procedure, known
   failure modes, and the by-eye reviewer proxy. Include a runnable script sketch
   (Python + CAMeL Tools or equivalent) for the metrics that automate cleanly.
4. **A revised numeric acceptance gate** for a general adult-audience Arabic article,
   with every number sourced or explicitly labelled as convention.
5. **A short honest section** on what could not be established and what data collection
   would be needed to settle it.

## Method and quality constraints

- Cite everything with a resolvable URL or full bibliographic reference. **Do not
  invent a corpus, a metric, a percentage, or a citation.** This brief is specifically
  about replacing made-up numbers; a fabricated number here is a total failure of the
  task.
- Any figure presented without a source must be labelled `[judgement]` or
  `[unsupported]`.
- Distinguish clearly between: measured on a corpus / recommended by a style guide /
  your own editorial inference.
- Prefer Arabic-language linguistics and corpus literature; search in Arabic.
- Where sources disagree, report the range and the reason for divergence.
- No recommendation may weaken grammatical correctness.
