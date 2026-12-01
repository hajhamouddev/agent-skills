# Arabic Article & Post Structure

How to structure a long-form Arabic article or post. This covers **content and structure**; for SEO mechanics (keywords, meta, schema, internal links, hreflang, Arabic search) defer to **nonprofit-seo** — don't duplicate them here. For grammar/style, see the sibling references.

## Workflow

1. **Intent** — identify search intent (informational / commercial / transactional) and audience before writing.
2. **Outline for semantic coverage** — map subtopics and the related questions a reader will have, not just keyword slots.
3. **Draft with depth** — original insight, concrete examples, real data; not a rephrase of the top-ranking competitor.
4. **Reader-first, then optimize** — readability and genuine value first; weave SEO in without disrupting flow (mechanics: nonprofit-seo).
5. **Verify** — run the grammar + style checklists before output.

Human-in-the-loop is what keeps quality: a human defines the angle and information-gain strategy, AI drafts, a human edits hard (cuts clichés, adds real examples, verifies facts).

## E-E-A-T (mandatory)

| Component | How it shows up |
|---|---|
| Experience | first-hand insight, case studies, original examples |
| Expertise | accurate, deep, professional coverage |
| Authoritativeness | credible sources, named author, external validation |
| Trustworthiness | honest, balanced, transparently sourced |

**YMYL topics (medical, financial, legal, and — for charities — religious rulings):** align with established expert/scholarly consensus; do not deviate without substantial evidence. (For zakat/Islamic rulings specifically, the relevant domain skills govern.)

**Information gain** — add value competitors don't have: original data, a fresh perspective backed by evidence, practical real-world examples, updated figures, novel synthesis, SME input. Avoid content that merely rephrases existing articles.

## Structure follows the idea — there is no universal template

A fixed shape — hook, problem, promise, three H2s, forward-looking close — is recognisable as
machine-made at the level of the whole document, exactly as [style §6](style-and-fingerprints.md)'s
composed sentence is at the level of one sentence. Hadeel Ahmad names it «الهيكليّة المطلقة»: templates
handed to new writers that harden into a way of thinking, until «لو كان نصّك قابلاً للتخليق من قبل آلة،
فكل ما تعلّمته عن الكتابة هو هياكل خاوية» (*ملاحظات حول تعلّم الكتابة*، hadealahmad.com، 2021).

**Decide what kind of idea this is first, then take the shape that idea needs.** These are tools, each
with a use and a known way to fail — not a menu to rotate through:

| Kind of idea | Shape | Opens with | Fails when |
|---|---|---|---|
| **How something works** (DNS, zakat on stocks) | the mechanism in the order it happens; each step causes the next | the reader's own situation, or the question the mechanism answers | it becomes a list of facts with no causal thread |
| **A claim** the reader may reject | claim → the strongest case against it → why the claim survives | the claim, stated plainly | the counter-case is missing or a straw man |
| **A person or event** (appeal, case study) | what happened, in order, with one concrete detail per beat | a fact about the person, not a feeling about them | the story is decoration for a general lesson (the inserted maxim) |
| **Steps** someone will follow | numbered steps, one action each | what the reader will have at the end | steps are buried in paragraphs, or prose is chopped into a list |
| **A choice** between options | the criterion that decides, then each option against it | the decision the reader faces | balanced pros and cons when the writer actually has a view |
| **A position** (essay, column) | where the writer stands and how they got there | the position, or the moment it formed | it argues by feeling — see «الرومانتيكيّة» in [style §5](style-and-fingerprints.md) |

Long pieces combine shapes — an explainer may contain a set of steps — but each section still belongs to
one of them.

**Template check:** if the outline could be reused unchanged for a different topic, it is a template.
Rebuild it from the idea.

### Openings

Start inside the subject. No fixed length and no hook menu — the first sentence is whatever the reader
needs first for *this* kind of idea (the column above). **Never** the forbidden templates (في عالمنا
المعاصر…، مع التطور المتسارع…) — [style §1](style-and-fingerprints.md).

### Body

Each section does one job and opens with its most important point. Paragraph rules:

- **One main idea per paragraph, ~30 words** (median native web technical prose is a single punctuation-sentence; see below). Never stack three or four separate sentences into one block.
- Sentence length varies within the register's band — [accessible-fusha §3](accessible-fusha.md).

### Endings

Stop when the last idea is complete. If something must follow it, make it a fact or a step the reader
can take. Not a summary, not «في الختام», not a closing maxim, not a balanced pair — closings are where
those collect ([style §6](style-and-fingerprints.md); both 2026-10-15 skill-test drafts failed here and
nowhere else). A call to action belongs only where the reader can act — an appeal, a how-to.

## Readability & scannability

| Metric | Target |
|---|---|
| Sentence length | mean 12–18 words, 90th pct 25–30, **hard max 30** |
| Paragraph | **~30 words, p90 60** — 1–2 punctuation-sentences `grounded (own corpus, 94 docs)` |
| Section | 200–400 words per H2 `convention` — let the idea set it |
| Article | 1200–2500 words `convention, English SEO norm` — as long as the idea needs |

**The old "2–5 sentences per paragraph" was wrong for web technical prose.** Measured across 94 native
articles: **median 1 sentence per paragraph, and 62% of paragraphs are a single sentence.** Median 31
words, p90 60. Native Arabic technical writing on the web is built from short one-idea blocks, not
multi-sentence paragraphs.

Read that with the segmentation caveat, though: those "sentences" average 2.57 finite verbs, so a
one-sentence 31-word paragraph is really two or three clauses joined with و/ف. The takeaway is not
"write in fragments" — it is **one idea per paragraph, ~30 words, and don't stack three or four
separate sentences into a block.**

Support scanning: descriptive H2/H3 that summarize their section, bullet lists for genuinely parallel items, numbered lists for sequential steps, tables for comparisons/data, bold key phrases sparingly, a visual roughly every 300–400 words. Use lists **only** for parallel items or steps — never for arguments that need development or narrative flow (AI over-defaults to lists; prose is often better).

## Sources & references (mandatory)

Every article ends with a "المصادر والمراجع" section. **Every** statistic, figure, percentage, date, historical event, and attributed quote (hadith, verse, expert statement) must cite its source. Any non-common-knowledge factual claim needs a citation. Use numbered references with full URLs or bibliographic details. Never invent a source, hadith, verse, or statistic.

## Prompt techniques for drafting

- Blend 3–4 tone adjectives ("ودود، مهني، متّزن، غير متكلّف") rather than one.
- Few-shot: feed a human-written sample, extract a "tone guide," then apply it.
- Generate 3–5 variants for headlines, key arguments, and CTAs, then choose.
- Restrict synthetic emotional detail (no "اتّسعت عيناه", no symmetrical comparisons) — see «الرومانتيكيّة» in style §5.
