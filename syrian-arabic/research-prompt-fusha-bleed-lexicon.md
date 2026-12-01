<!-- Research prompt 5 of 6 for the `syrian-arabic` Claude skill.
     Run in a deep-research tool. Paste everything below the rule.
     Result is distilled into references/fusha-bleed.md and references/lexicon.md. -->

**Feeds:** `references/fusha-bleed.md`, `references/lexicon.md`
**Runs standalone.** The researcher has none of this project's context.

---

# Research request: fuṣḥā interference in Syrian dialect writing, and the Syrian lexicon

You are a researcher in Arabic dialectology and translation studies. Produce two things:
a **diagnostic inventory of Modern Standard Arabic interference** in text that is supposed
to be Syrian dialect, and a **lexical reference** for where Syrian and MSA diverge.

## The specific problem I am solving

I need to review Arabic text and decide whether it is genuinely Syrian. The characteristic
failure is not ungrammatical Arabic — it is *correct* Arabic in the wrong variety: MSA
words, MSA constructions and MSA rhythm wearing a thin dialect costume. A native reader
spots it instantly and cannot always say why. I need the "why" made explicit and itemised,
so it can be checked mechanically.

## Scope

- **Variety:** Damascene as the reference point.
- Both **lexical** interference (an MSA word where a Syrian one exists) and **structural**
  interference (MSA syntax under dialect vocabulary).
- Also: the reverse direction — words that look like fuṣḥā but are genuinely current in
  educated-spoken Syrian, and therefore must **not** be flagged.
- **Out of scope:** MSA grammar in its own right; regional variation in detail.

## Evidence standard — apply to every claim

- `[DOC]` — documented in a published source. **Cite it** (author, work, year, section).
- `[DOC-loc]` — you can confirm **where** a source treats a topic (chapter, page,
  section) but could not read **what** it says there. Use this — never `[DOC]` — whenever
  you are citing from a table of contents, an index, an abstract, a publisher blurb or a
  citing work rather than from the text itself.
- `[ATT]` — attested in observed usage. **Give a real example** with its source.
- `[INF]` — your inference. Say what it rests on.

Never present `[INF]` as `[DOC]`. Where sources disagree, present both and name who says
what. Where you find nothing, write **NO SOURCE FOUND**.

**Read-status disclosure (required).** Open your report with a short method note listing
which key works you could read **in full**, which you reached only through abstracts,
contents listings or citing literature, and which you could not reach at all. A chapter
number implies a reading; do not let it imply one you did not do.


**The hardest judgement in this prompt, and I need you to be careful with it:** Syrian
speakers use MSA-derived vocabulary constantly and correctly, especially in educated
registers. A word is not fuṣḥā bleed merely because it also exists in MSA. Flag a form only
where a Syrian writing naturally would use something else, and **say what register your
judgement assumes**. Where you are unsure, mark it uncertain rather than flagging it.

## Example formatting

> ليس لدي — *laysa ladayya* — MSA; a Syrian writes ما عندي — *mā ʕindi* — "I don't have"

## Part 1 — The interference inventory

### A. Structural interference

Produce a ranked table. Rank by how damaging each item is to the text reading as Syrian.

| # | MSA form | Syrian form | Why it leaks | Severity | Evidence |
|---|---|---|---|---|---|

Cover at minimum: MSA negation (لا، لم، لن، ليس) where dialect uses ما/مو · the MSA
internal passive · MSA relativiser الذي/التي/الذين · case endings and tanwīn surviving
where dialect has none · the dual · MSA verb inflection where the dialect form differs ·
إنّ and its sisters · MSA word order (VSO where dialect prefers SVO) · MSA prepositions and
verb government · the maṣdar-heavy nominal style where dialect uses a verbal clause ·
MSA demonstratives هذا/هذه/هؤلاء · MSA interrogatives ماذا/لماذا/كيف/أين · MSA
conjunctions (بينما، حيث، إذ، كي، لكي، سوف) · MSA existential هناك · the MSA future سوف/س-.

### B. Lexical interference

A table of high-frequency MSA words that displace a Syrian equivalent:

| MSA word | Syrian equivalent(s) | Register note | Evidence |
|---|---|---|---|

Aim for breadth — one to two hundred entries if you can reach them — and prioritise the
words that occur most often in ordinary writing.

### C. The false-positive list — equally important

MSA-looking words and constructions that **are** genuinely current in educated-spoken
Syrian and must not be corrected. Give the item, the register in which it is normal, and
the evidence. Without this list a reviewer over-corrects and produces something that sounds
like a caricature of street speech.

### D. Rhythm and texture

Beyond individual items: what makes a passage *feel* MSA even when its words are dialectal?
Consider sentence length, clause embedding, connective density, nominal vs. verbal style,
repetition and parallelism, and the handling of topic and given information. Give
before/after examples of the same content in each.

### E. The "translated" texture

Dialect text translated from English or MSA has its own signature, distinct from MSA
interference. What are its markers in Syrian specifically? Include calques, pronoun
overspecification, connective overuse, and any documented findings on Arabic dialect
machine-translation output.

## Part 2 — The lexicon

### F. Core divergence list

The vocabulary where Syrian and MSA differ and a writer must choose. Organise by domain:

everyday objects and household · food and drink · clothing · body and health · family and
kinship · house and city · transport and roads · work, money and trade · time, days,
seasons · weather · emotion and evaluation · speech and thought verbs · motion verbs ·
quantity, size, degree · colours · common adjectives.

| Syrian | MSA | English | Note | Evidence |
|---|---|---|---|---|

### G. Loanwords that are simply Syrian

Turkish, French, English, Italian, Syriac and Persian loans so integrated that they are the
normal word, and using the "proper" Arabic term would read as stilted or foreign — for
example كندرة، بوسطة، شوفير، أوتوستراد، تلفون، جزدان، صوبيا، بنشر، دوغري. Give as full a
list as you can, with the source language, the MSA alternative, and a note on whether the
MSA alternative is ever used.

### H. False friends

Words shared between MSA and Syrian with a **different meaning, connotation or register** in
one of them. These are the most dangerous items for a writer and I want them itemised.

### I. High-frequency Syrian idioms and fixed expressions

With literal meaning, actual meaning, and the situations they fit. Note any that are
regionally restricted rather than pan-Syrian.

### J. Register-graded synonym sets

For common concepts, give the set of Syrian words available and how they are graded — street
vs. neutral vs. educated vs. formal. This is what lets a writer move along the register
scale deliberately rather than by accident.

### K. Disagreement map

Every point where your sources conflict, with positions and holders.


## Already established — do not spend effort rediscovering this

A prior research pass on a neighbouring topic returned the findings below. They are
**starting points, not conclusions**: confirm, extend, correct or contradict them, and say
which you are doing. If you find one of them to be wrong, say so plainly — that is a more
valuable result than agreement.

### Findings to confirm, extend or correct

A prior pass produced a 25-item checklist of MSA-interference signals. **Treat this as the
floor, not the ceiling** — I need it confirmed, corrected, and substantially extended,
especially on the lexical side where it is thinnest.

Structural signals already recorded: يللي after an indefinite head · a relative clause
missing its resumptive pronoun · internal passives (كُتِب) instead of n-/t- stems ·
لم/لن/ليس/لا instead of ما/مو · بـ retained after بدّي/لازم/رح/ممكن (the "b-drop" rule) ·
عم used for habituals · سوف/سـ instead of رح/حـ · هناك instead of في · أن/أنّ instead of
إنّو · الذي/التي instead of يللي · dual agreement, case endings, tanwīn · long construct
chains with no تبع · **zero extraposition in a text of any length** (reported as a strong
indicator of translation from a European language).

Regional mismatch signals recorded: **ـش** anywhere (southern Levantine/Egyptian, not
Damascene) · **مش** instead of **مو** (Palestinian/Jordanian rather than Syrian).

### Loanword leads

Nâbra §3.4 documents, with examples: **Turkish** دغري 'straightforward' and طز (from *tuz*
'salt', shifted to 'something unimportant' then 'good riddance'); **Syriac** شوب 'hot' and
براني 'outer'; **French** ديكور، غاتو; **Persian** سرسري. This is a fragment of what must be
a large inventory — please build it out properly.

### Divergence processes

Nâbra Table 1 names four processes by which Syrian diverges lexically from MSA: **النحت**
(compression), **إبدال** (substitution), **قلب مكاني** (metathesis), **إمالة**. Use these as
an organising frame for the lexical sections if they hold up.

## Output

Markdown, dense tables. Length as needed — I expect 5,000–9,000 words given the table
volume, and coverage matters more than concision. End with a full source list.
