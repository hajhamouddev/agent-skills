# Measuring Arabic Style

What the numbers in this skill are actually worth, how to measure each one, and what a reviewer can
check by eye. **Read this before quoting any target in this skill as a fact.**

## 1. The honest status of every number

Audited against the corpus literature. Three labels: **grounded** (a published measurement exists),
**convention** (defensible editorial practice, no Arabic corpus behind it), **unsupported** (asserted
without basis, or unmeasurable as written).

| Target | Status | What the literature actually says |
|---|---|---|
| Verb-initial ~60–67% | **grounded but NOT portable** | The figure counts *clauses* in news/book/speech corpora. Own corpora: 46% per clause (web technical), 45–60% across four registers (§6); 32% per punctuation-sentence. Never move a threshold between units. Al-Khuli 1982: 64.21% verbal across magazines/newspapers/textbooks. Alqassas et al. 2020: VSO 67% / SVO 24% / other 9% on a 100k-word MSA corpus. arTenTen: VSO ≈ 3× SVO. Headlines run far higher (92–100%) |
| ~80% active voice | **convention** | **No published MSA-wide active/passive figure exists.** The only clean corpus number is Quranic — ≈5% of 19,356 verbs passive (Abu Qub'a et al. 2025, *HSSC* 12:473). Directionally right; not a measurement |
| Heavy connective density | **grounded (own corpus)** | Median **0.0 / 1,000 words**, p90 **2.6** — over half of native technical articles contain none. The old "≤2 per 300 words" allowed ~7/1,000. Budget revised |
| Delete-list filler density | **grounded (own corpus)** | Median **0.0**, **p90 also 0.0**. The top decile of native articles contains none. Ban confirmed |
| Existential هناك / يوجد density | **grounded (own corpus)** | Median **0.74 / 1,000**, p90 3.3. Natives *do* use it; demoting it from "defect" to style was correct |
| Analytic passive تمّ / جرى density | **grounded (own corpus)** | Median **1.06 / 1,000**, p90 9.7. The absolute ban is stricter than native practice — minimise, don't eliminate |
| Independent pronoun density | **grounded (own corpus)** | Median **5.7 / 1,000**, p90 12.2 |
| بشكل / بصورة + adjective density | **grounded (own corpus)** | Median **2.7 / 1,000**, p90 10.0 |
| Ban-lists (openings, closings, calques, hollow/empty words, heavy constructions, archaic) | **audited 2026-10-15** | ~90 items counted across four native registers (`corpus-baseline/ban_audit.py`, `ban_audit.json`). Three outcomes: **absent everywhere** (scene-setting openings, true calques, أدّى إلى حدوث، قطع شوطاً، لكنّما — real tells); **register tools** (بيد أنّ، من شأنه أن، آنذاك، ثمّة in opinion; لا يخفى، بناءً على ما سبق in fatwas); **ordinary native Arabic** (من خلال، العديد من، قام بـ، بالنسبة لـ — 22–49% of tech articles, rated correct by *معجم الصواب اللغوي*). The lists now say which is which. A second pass (`ban_audit2.py`) covered translationese diagnostics, UN-ese and dialect words: «وعليه» is a fatwa idiom (23% of answers), dialect appears only inside quotation, and «فهلّا» is a native donor ask (28% of appeals). Two patterns («إنه لـ»، «كل … لم») were discarded as unmeasurable by regex — they collide with «إنه لم» and «كل من لم» |
| "Delete ~60% of drafted transitions" | **unsupported and unmeasurable** | A reviewer never sees the first draft. Replaced with an absolute density |
| Sentence mean 12–18, p90 ≤25, max 30 | **convention** | Genre dominates completely: Penn Arabic Treebank (news) 37.57 tokens/sentence; a travel treebank 9.31. No general-MSA distribution published |
| ≥1 short + ≥1 long per 5 sentences | **convention** | Encodes desirable variance; no Arabic basis |
| Paragraph ~30 words / 1–2 sentences | **grounded (own corpus)** | Median 1 punctuation-sentence, 62% single-sentence, median 31 words, p90 60. The old "2–5 sentences" was an English web norm and is wrong for Arabic web prose |
| No adjective/transition >2× per 300 words | **convention** | Reasonable heuristic, unmeasured |
| Section 200–400 words; article 1200–2500 | **convention** | English SEO/style-guide norm |
| A visual every 300–400 words | **convention** | Layout norm, no linguistic basis |

**Nothing here is invalidated by being "convention."** Editorial conventions are how publishing works.
What matters is not presenting them as measurements — and knowing which ones would change if you
measured your own corpus.

### What measurement changed (2026-08, 94 docs / 84,788 tokens / 9 sources)

A corpus of native-authored Arabic technical web prose was built and measured
(`Desktop/Projects/Skills - Projects/Arabic writing/corpus-baseline/`). Six density metrics converged and moved from
`convention` to `grounded`; the length and word-order metrics did not — **and doubling the corpus from
47 to 94 documents did not narrow them**, which rules out sample size as the cause.

**The over-correction finding.** Writing one article in strict compliance with this skill produced a
mean of 10 words per sentence against the skill's own 12–18 target, 59% of sentences under ten words
(native p90 is 15%), and **zero** over 25 words (native median is 35%). Every rule in the skill
pushes one direction; without a floor they compound. Floors added to accessible-fusha.md section 3.

Related tool defect, now fixed: the gates in measure.py were **one-sided**, flagging only the direction
the skill dislikes. The over-corrected article scored ok on all 16 metrics; with two-sided gates it
fails 8. A gate that cannot detect over-correction is not a gate.

Two robustness results worth keeping:
- **Source composition barely matters.** Measured at 60% single-source and again at 32%, every density
  figure moved less than 15%. These describe Arabic, not one publication.
- **Sub-genre composition matters enormously.** Length ranges stay wide however many documents you add,
  because tutorials, hardware analysis, and startup commentary genuinely differ. The fix is separate
  baselines per sub-genre, not a larger pooled corpus.

- **The transition budget was far too loose** (~7 per 1,000 allowed vs. a measured p90 of 2.6) and has been tightened to the measured p90.
- **The filler ban is confirmed** — native writers use delete-list phrases at a median of zero.
- **Two absolute bans are stricter than native practice.** Real Arabic technical prose contains
  «تمّ» and «هناك» at low but non-zero density. Minimise them; don't treat their presence as a defect.
- **Sentence length and verb-initial ratio stayed `convention`** — not for lack of data alone, but
  because pooling tutorials, hardware deep-dives, and startup analysis mixes sub-genres whose lengths
  genuinely differ, giving a range too wide to gate. Split by sub-genre before retrying.
- **Unit warning:** the corpus measures verb-initial per *punctuation block*, and Arabic blocks average
  2.65 finite verbs — they are merged clauses. Never compare that figure to the published clause-level
  60–67%. See §5.

### What a test of the skill itself showed (2026-10-15)

**Tooling fix first.** `measure.py` split sentences on every full stop, including those inside
`example.com`, `93.184.215.14` and `v2.1`. In a 400-word DNS article that manufactured 14 fake one-to-four
word "sentences" out of 39. Fixed (a full stop followed directly by a Latin letter or digit is not a
boundary) and every baseline re-measured. Tech moved most — short-sentence p90 21.5% → 15%, mean 22.0 →
22.7, over-25-words 31% → 35%; the other registers barely moved. Any number quoted before this date for
tech prose came from the buggy segmenter.

**Then the test.** One donor appeal (244 words) and one DNS explainer (401 words) were written with this
skill and measured against their own registers. Densities were clean in both — zero filler, zero heavy
connectives, no تمّ. Three over-corrections were not:

| Failure | Appeal | Article | Skill's own rule |
|---|---|---|---|
| Sentences over 25 words | 6.7% | 4% | ≥ 10% |
| Verb-initial clauses | **86%** (donor p90 73%) | 50% | judged by eye — no ceiling stated |
| Sentences opening with و | 27% | **36%** (tech p90 25%) | «absence is a tell» — over-applied in tech |
| Sentences per paragraph | 1.9 | **2.5** (tech p90 1.9) | one idea, ~30 words |

And two closings failed «قيلت أم صيغت» that no metric sees: the article ended on a maxim («ولا تراه إلا
حين يتعطّل») and the appeal on a rhythm-driven pair («إلى عربته، وسامر إلى مدرسته»).

**The lesson is the same as the 2026-08 over-correction finding:** every rule pushes one way, and a floor
stated once in a checklist does not hold at generation time. The checklist now carries explicit
post-draft counts and a verb-initial ceiling. Test texts: `corpus-baseline/skill-test-2026-10-15/`.

**Revision under the new checks** fixed every failure above — appeal: 17% of sentences over 25 words (but 8% over the 30-word cap — the same overshoot, milder),
verb-initial 50%, و-openings 8%; article: paragraphs 1.3 sentences, و-openings 0%, verb-initial 44% — and
then overshot: the revised article averaged 22 words with **29% of sentences over the 30-word cap**.
Native-length, wrong register. The accessible register's numbers leave a narrow band — mean 12–18, at
least 10% over 25, none over 30 — so every «long» sentence must land at 26–30 words. «Join two» without
that band swings the text from fragmented to native-length in one pass.

## 2. Verb-initial ratio is also a translationese detector

The most useful finding in the audit. Verb-initial share, measured on the same genre:

| Text type | Verb-initial |
|---|---|
| Original Arabic speeches and formal media | ~68% |
| Original news and editorials | ~62–70% |
| **Translated news and speeches** | **~42–48%** |
| General web expository prose | ~50–58% |

*(Single-source — a corpus study of interpreted, translated, and original speeches. Treat the
direction as reliable and the exact figures as provisional.)*

A text well below its OWN genre baseline on verb-initial order is either translated, translated-in-spirit, or LLM output trained
on translated web news. This is a **cheap, countable** diagnostic that the skill did not previously have,
and it corroborates the structural-translationese layer in the translation brief.

## 3. Burstiness and perplexity do not transfer to Arabic

The skill's old framing — "AI text has low burstiness and low perplexity, both detectable" — is
**wrong for Arabic**, and the Arabic detection literature does not use either.

- The working Arabic detectors are **fine-tuned classifiers**, not statistical-feature tests: the
  AraGPT2 discriminator (Antoun, Baly & Hajj, WANLP 2021) reports 98% accuracy; AIRABIC (Alshammari &
  El-Sayed 2024, *BDCC* 8(3):32) fine-tunes AraELECTRA/XLM-R.
- Off-the-shelf perplexity detectors **fail on Arabic**: on AIRABIC, purpose-built classifiers hit 81%
  where **GPTZero managed 63% and the OpenAI Text Classifier 50% — chance.**
- Mechanically: clitic attachment produces a huge surface vocabulary per lemma, and unvocalised
  orthography adds homograph ambiguity. Both inflate per-token perplexity and type counts, degrading
  exactly the two signals the old framing relied on. AraGPT2-Mega fooled ~60% of human evaluators.
- What *does* separate machine Arabic from human Arabic: **lower lexical diversity** (MTLD/MATTR on
  lemmas), **over-use of explicit multi-word connectives** where native writers coordinate with clitic
  و/ف, an **SVO/nominal skew** from translated pre-training data, and diacritic-consistency patterns.

**Consequence for this skill:** keep varying sentence length — it is good prose, and the readability
gate wants it. Just stop justifying it as AI-detection. The rules that actually track machine Arabic
are the connective-density cap, the term/lexical-diversity rules, and the verb-initial ratio.

## 4. Corpora — and the translation confounder

| Corpus | Size | Genre | Can you exclude translations? |
|---|---|---|---|
| **Hindawi Arabic E-Book Corpus** (Hallberg 2025) | 81.5M words, 1,745 books | Multi-genre books | **Yes — original language is in the metadata** |
| BAREC (2025) | ~1M words, 69,441 sentences, 19 levels | Balanced multi-genre, annotated | Curated |
| arTenTen | 5.8–6.5B tokens | Web MSA | No — crawl includes translated pages |
| Arabic Gigaword 5 (LDC2011T11) | Newswire 1994–2010 | Wire news | No — AFP/Xinhua copy is often translated |
| OSIAN | ~1B tokens, 3.5M articles | International news | No — includes un.org, euronews, reuters |
| KSUCCA / Shamela | 50.6M / ~1B | Classical | N/A — not a target for modern prose |
| SAMER | 159k words, 15 novels 1865–1955 | Fiction + readability levels | Original, but a literary and dated skew |
| Leeds Arabic Discourse Treebank | 537 news texts | Connective annotation | Original MSA newswire |

**The trap:** a baseline computed naively over arTenTen, OSIAN, or Gigaword is partly a baseline for
*translationese*, not native Arabic style — so tuning your rules to it would train writers to imitate
translated text. Only **Hindawi** reliably filters by original language.

## 5. Measuring each metric

**Sentence segmentation is the hard prerequisite.** Arabic punctuation discipline is inconsistent and
و chains independent clauses, so splitting on full stops is unreliable. Use CAMeL Tools or Stanza as a
first pass, treat every boundary as provisional, and define a sentence operationally as *a clause
headed by an independent predicate*.

| Metric | Automated | Failure mode | Reviewer proxy (under a minute, no tooling) |
|---|---|---|---|
| Verb-initial ratio | CAMeL Tools POS of the first content token after clitic tokenisation, skipping و/ف/ثم | Fronted adverbials; إنّ/كان clauses | Read the first two words of each sentence in a 300-word block. Expect ~3 in 10 to open with a verb (≈ half of clauses, since sentences merge clauses); far fewer suggests translation, nearly all suggests over-correction |
| Passive rate | CAMeL Tools `vox` feature (`act`/`pas`) **plus a regex for تمّ/يتمّ/جرى + مصدر** | Unvocalised synthetic passives get tagged active | Scan for تمّ/يتمّ/جرى. Native p90 is ~9 per 1,000 words (≈3 per page) |
| Connective density | Match a closed connective list; **exclude sentence-internal و** | و is massively overloaded | Count 3+ word connectors only. **Native p90 is ~2 per 1,000 words** — roughly one per two pages |
| Sentence length | Tokenise, count per segmented sentence, report mean and p90 | Segmenter merges a whole paragraph | Any sentence past ~3 editor lines needs splitting |
| Lexical diversity | MATTR (window 500) or MTLD **on lemmas** | OOV proper nouns fall back to surface forms | Same content word 4+ times in one paragraph |
| Idafa chain / maṣdar load | Pattern match N+N+N; count maṣdar POS | — | Three أل-less nouns in a row |

**Never compute TTR on raw Arabic tokens.** Morphology inflates type counts — parallel-text data shows
Arabic TTR 0.29 against English 0.19 on the same content. Lemmatise first, then use MATTR or MTLD.

```python
from camel_tools.disambig.mle import MLEDisambiguator
from camel_tools.tokenizers.word import simple_word_tokenize
import re

d = MLEDisambiguator.pretrained()          # calima-msa-r13
ANALYTIC_PASSIVE = re.compile(r'\b(تم|تمّ|يتم|يتمّ|جرى|يجري)\b')

def analyze(sentence):
    toks = simple_word_tokenize(sentence)
    disamb = d.disambiguate(toks)
    feats = [x.analyses[0].analysis for x in disamb if x.analyses]
    return {
        'len': len(toks),
        'verb_initial': (feats[0].get('pos') == 'verb') if feats else None,
        'passive': sum(1 for f in feats if f.get('vox') == 'pas')
                   + len(ANALYTIC_PASSIVE.findall(sentence)),
    }
```

## 6. How to get real numbers

The tooling is free; the missing piece is data. To promote any row in §1 from *convention* to *grounded*:

1. **Build a reference set** of 200–500 documents of **native-authored** MSA in your target genre —
   Hindawi non-fiction filtered to original-Arabic, plus hand-picked contemporary long-form.
2. **Run the script** above across it.
3. **Set gate thresholds at the 10th and 90th percentiles** of your own distribution, and relabel those
   rows `grounded (own corpus)`.

Until that exists, every threshold in this skill is an editorial choice that happens to be reasonable.
Say so when asked.

### Sub-genre baselines (2026-10)

Medians, with p90 in brackets. Same `measure.py`, same definitions, native-authored text only.

| Metric | Tech web prose | Religious (fatwa answers) | Donor (stories + appeals) | Opinion |
|---|---|---|---|---|
| Documents | 94 | 260 | 82 | 218 |
| Mean sentence length | 22.7 (33.0) | 23.9 (41.4) | 27.7 (40.4) | 32.5 (64.2)* |
| % sentences over 25 words | 35 (61) | 38 (61) | 46 (75) | 57 (93)* |
| % sentences under 10 words | 7.5 (15) | 31 (48) | 10 (29) | 11 (40) |
| Sentences per paragraph | 1.3 (1.9) | 2.8 (14) | 1.9 (3.1) | n/a — source flattened |
| % sentences opening with و | **5** (25) | **34** (55) | **13** (40) | **20** (50) |
| Heavy connectives /1k | 0.0 (2.6) | 0.0 (0.45) | 0.0 (2.8) | 0.0 (2.4) |
| Delete-list filler /1k | 0.0 (0.0) | 0.0 (0.0) | 0.0 (0.0) | 0.0 (0.0) |
| تمّ / جرى + مصدر /1k | 1.06 (9.7) | 0.0 (2.5) | 0.0 (4.9) | 0.0 (4.7) |
| هناك / يوجد /1k | 0.74 (3.3) | 0.0 (1.7) | 0.0 (3.2) | 0.0 (3.5) |
| **Tier 2 (CAMeL Tools)** | | | | |
| Verb-initial, per clause (median, p10–p90) | 46 (13–71) | **60** (38–77) | **56** (36–73) | 45 (21–69) |
| Finite verbs per punctuation-sentence | 2.6 | 4.8 | 4.0 | 3.7 |
| Synthetic passive /1k | 4.8 (10.9) | 6.8 (15.5) | 4.8 (10.8) | 4.1 (9.4) |
| All passive (synthetic + تمّ/جرى) /1k | 7.5 (17.8) | 7.4 (17.0) | 5.7 (12.7) | 5.7 (11.4) |
| MTLD on lemmas | 92 | 69 | 157† | 145 |
| % iḍāfa chains over 3 nouns | 9 (18) | 6 (15) | 10 (23) | 9 (17) |

\* Opinion sentence lengths are an upper bound: OPINAR stores each article as one block with no
paragraph breaks, and columnists punctuate loosely with commas, so some "sentences" are merged periods.

† Inflated: each donor measurement document joins five unrelated appeals, which mixes topics. Do not
gate on it. Religious MTLD is genuinely low — fatwa answers reuse a fixed formulaic vocabulary.

Tier 2 was run on Linux (camel-tools 1.6.0, `disambig-mle-calima-msa-r13`, `.venv-linux`) and
re-validated on the two sample texts (14.3% vs 75.0% verb-initial). The tech corpus reproduces its
earlier 44% (45.5% after the segmentation fix below).

**What holds across all four registers:** zero filler at p90, a median of zero heavy connectives, and
low تمّ/هناك density. These are properties of native Arabic, not of one genre — the strongest rules in
the skill survive every register measured.

**What does not:** sentence length, و-initial rate, and verb-initial share. Verb-initial clauses run
45–60% depending on register, so the translationese test in §2 must compare a draft to **its own**
register's row, never to another's. Natives also exceed the 3-noun iḍāfa cap in ~1 chain in 10 — the cap
is a readability rule, stricter than native practice. Native writers in every register write longer
than this skill's 12–18 target, which stays a deliberate accessibility choice (§1). And the
و-initial corollary in [style §3](style-and-fingerprints.md) — «a text where no sentence begins with و
is showing an English habit» — holds for religious prose (~⅓ of sentences) and opinion writing (~⅕); donor copy varies by house
(9–33%); and it does **not** hold for technical prose, where natives open only 5% of sentences with و. Judge it against the register.

Sources and limits:
- **Opinion:** OPINAR (Elghamry, Mendeley Data, doi:10.17632/nbmys7wnm2.1, CC BY 4.0) — 220 sampled,
  218 measurable; 2010–2022, 300–3,000 words, translation markers rejected; ≤6 per outlet and ≤45 per
  country → 56 outlets in 14 Arab countries (Morocco 37, Egypt 31, Palestine 28, KSA 21 …).
  **Excluded:** aljazeera.net (its terms forbid text mining) and outlets likely to carry translated
  opinion (dw, bbc, cnn, cnnbusiness, independentarabia, al-vefagh, mehrnews, turkeyalaan, ethiomonitor).
- **Religious:** Fatwaset (Alyemny, Al-Khalifa & Mirza, *Data* 8(10):155, 2023; github.com/ohoud/Fatwaset —
  no licence file in the repo; used for counts only). Written sources only: islamweb 120, دار الإفتاء
  المصرية 60, دائرة الإفتاء الأردنية 40, IslamQA 40; answers ≥300 words, dated ≤2022; Qur'anic text in
  ﴿…﴾ removed. Densities agree across all four sources; sentence length varies by institution (Egypt
  18, Jordan 31) — house style again.
- **Donor:** two sources, 82 measurement documents. Qatar Charity success stories (32, IDs ≤16908,
  first archived 2019–2020 per the Wayback Machine; newer undated stories excluded) and Molham Team
  appeals (250 cases dated 2017–2022 from molhamteam.com/cases, grouped five per document because each
  appeal is 50–150 words). The sources agree on every density (zero filler, zero heavy connectives) but
  differ in house style: Qatar Charity's media office writes 34-word sentences and opens 33% of them
  with و; Molham's volunteers write 25-word sentences and open 9% with و.
- Builder scripts and manifests: `corpus-baseline/external/`, `corpus-religious/`, `corpus-donor/`.

## 7. What's still missing

- **No published MSA active/passive rate.** The ~80% target stands on convention alone.
- **No published general-MSA sentence-length distribution.** Two treebank figures 4× apart show genre
  swamps everything.
- **Paragraph baselines exist for tech, religious and donor prose** (§6). Opinion text is the gap: OPINAR stores each article without paragraph breaks.
- **Saad Masloh, *الأسلوب: دراسة لغوية إحصائية*** almost certainly contains modern-prose figures and was
  not extractable. It is the obvious next source for anyone continuing this.
- Two promising leads the audit surfaced but did not exhaust: the **Alasmari** thesis on periphrastic
  passive grammaticalisation in MSA, and the **original-vs-translated speeches** corpus study behind §2.
