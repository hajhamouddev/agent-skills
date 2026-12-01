<!-- Research prompt 6 of 6 for the `syrian-arabic` Claude skill.
     Run in a deep-research tool. Paste everything below the rule.
     Result is distilled into references/translation.md. -->

**Feeds:** `references/translation.md`
**Runs standalone.** The researcher has none of this project's context.

---

# Research request: translating into and out of Syrian Arabic

You are a researcher in translation studies with a specialism in Arabic dialects. Produce a
reference report on **translation between Syrian Arabic and English/Modern Standard
Arabic**, in both directions, and on **comprehending Syrian source material accurately**.

## The specific problem I am solving

Two directions, two different failure modes.

Translating **into** Syrian, the output tends to be MSA with dialect vocabulary sprinkled
on: the sentence structure, the information order and the register all stay foreign, and a
native reader finds it flat without being able to name the fault.

Translating or reading **out of** Syrian, specific constructions are systematically
misread — most notoriously the active participle, which does tense and aspect work that has
no single English or MSA equivalent, so it gets rendered as a plain present tense and the
meaning quietly changes.

I need both directions made explicit and checkable.

## Scope

- **Variety:** Damascene as the reference point.
- **Directions:** English → Syrian, MSA → Syrian, Syrian → English, Syrian → MSA.
- **Genres:** general written content — narrative, dialogue, informational, persuasive,
  instructional, interview and testimony transcripts.
- **Out of scope:** interpreting (spoken, real-time); literary translation theory in general
  terms; MSA↔English translation, which is well covered elsewhere.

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


## Example formatting

Every translation point shown as a worked triple — source, a bad but plausible rendering,
and a good one, with a note on what changed:

> EN: "I've been waiting for an hour."
> Weak: لقد كنت أنتظر منذ ساعة  — MSA structure, not dialect
> Good: صار لي ساعة عم استنّى — *ṣār-li sāʕa ʕam istannā*
> What changed: the صار لي construction, which is how duration is actually expressed

## Questions

### A. English → Syrian

1. **Structural mapping.** For each frequent English construction, what is the natural
   Syrian rendering, and what is the tempting-but-wrong one? Cover: the English passive ·
   perfect tenses · progressive · modals (can, should, must, might, would) · conditionals ·
   relative clauses · the possessive · existential "there is" · "it is X that" clefts ·
   noun compounds · gerunds · impersonal "one/you" · negative questions · tag questions.
2. **Information order.** How does Syrian order given and new information, and how does
   that differ from English? Where must a sentence be restructured rather than mapped?
3. **Register mapping.** English has no fuṣḥā/dialect axis. How should an English register
   be mapped onto the Syrian scale — and what happens to a neutral English business
   register, which has no obvious Syrian counterpart?
4. **Sentence length and connectives.** What happens to long English sentences, and how
   does Syrian handle the connective load that English carries with subordination?
5. **Culture-bound items:** idioms, humour, measurements, names and titles, politeness
   levels, religious references in a secular English source and the reverse.

### B. MSA → Syrian

1. The systematic conversions, as a table: MSA form → Syrian form, with the cases where a
   direct conversion produces something that is technically dialect but reads wrong.
2. Which MSA material should **not** be converted — where a dialect text legitimately keeps
   an MSA phrase, term or quotation.
3. Terminology: technical, legal, medical, administrative and religious vocabulary — does
   it convert, stay, or get paraphrased? What do Syrians actually say in each domain?
4. What is documented about MSA↔Syrian machine translation, its known failure modes, and
   the results of published systems?

### C. Syrian → English and Syrian → MSA: the comprehension traps

1. **The active participle.** Full treatment: which verb classes give which reading
   (resultative, current state, near future, ongoing), how to tell them apart in context,
   and what each maps to in English and in MSA. This is the single most important item in
   this prompt.
2. **The aspect markers.** How ب-, عم, رح, بدّ-, the bare imperfect and كان-plus-verb map to
   English tenses, and where a naive mapping loses or adds meaning.
3. **Negation.** Scope ambiguities; how ما، مو، مش and the ـش suffix differ in what they
   negate.
4. **Pseudo-verbs.** بدّ-, عند, في/فيني, لازم, ممكن, صار لـ — how each is rendered.
5. **Idiom and fixed expressions** whose literal reading is plausible but wrong, and which
   therefore mistranslate silently.
6. **Discourse particles.** يعني، بس، لك، طيب، خلص، أصلاً — what each contributes, and how
   to render it in English rather than dropping it.
7. **Politeness and formula.** How to render a religious or formulaic expression into
   English for a secular reader without either literalism or erasure.
8. **Register signals** in the Syrian source that an English rendering should preserve, and
   how to preserve them.

### D. Testimony and interview material

Syrian testimony, interview and field-report material is often translated in humanitarian,
journalistic, legal and research settings. What is documented about doing this well?
Cover: fidelity versus readability, handling hesitation and self-correction, dialect
features that carry evidential or emotional weight, and the ethics of smoothing a speaker's
language. Cite the professional guidance that exists.

### E. Quality checking

How can a reviewer who reads Arabic check a translation **into** Syrian without being a
Damascene native? Give concrete, checkable signals — structural, lexical and orthographic —
rather than "it should sound natural."

### F. Disagreement map

Every point where your sources conflict, with positions and holders.

## Output

Markdown. Worked source/weak/good triples throughout — they are more useful to me than
abstract description. Length as needed; I expect 4,000–7,000 words. End with a full source
list.
