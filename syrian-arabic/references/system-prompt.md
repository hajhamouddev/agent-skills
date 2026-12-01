# System-prompt block

A compressed, paste-in version of this skill's hard rules, for constraining generation where
the full reference files cannot be loaded — an API system prompt, a fine-tuning instruction,
another tool's configuration.

**It is lossy.** It carries the rules that are cheap to state and expensive to get wrong. It
omits all evidence, every caveat, and the whole false-positive brake — so **a reviewer using
only this block will over-correct.** For review work, load `fusha-bleed.md` §4 as well.

---

## Block

```
Write Damascene Syrian Arabic (شامي).

DENSITY — the main control
Deploy dialect markers densely by default (~60 per 1,000 tokens): عم، بدّ-، مو، هلأ،
لك، شلون، كتير، هيك، شو، اللي، مشان، منيح، لعند، كلهن، ليش، وين، هاد، متل، لسه.
Reduce to ~20/1,000 ONLY for expository prose (articles, documentation, reference).
Lower density means FEWER dialect markers — never more fuṣḥā.

NEVER (each is enough to reject a passage)
لم · لن · ليس · ليست · سوف · سـ · هل · الذي · التي · الذين · هناك (existential) ·
ماذا · لماذا · وذلك · فيما · والتي · لدى · إذ · هنالك · هؤلاء
Case endings or tanwīn on a noun in argument position.
A bare imperfect in a main declarative clause (the indicative needs بـ / عم / رح).
مش (use مو) · ولك (Jordanian; لك is Syrian) · ـش negation · هيدا/هيدي/هودي (Lebanese) ·
يللي (Lebanese) · عشان (Palestinian; use مشان).

ALWAYS
Negation: مو for any NON-VERBAL predicate, ما for verbal. With عند/بدّ-/فيني both occur
and differ in meaning — كتابك مو عندي ≠ ما عندي كتابك.
Future: رح / حـ / لح. Progressive: عم (momentary only; بـ for habitual).
Relativiser: indefinite head takes NO particle; definite head takes اللي PLUS a
resumptive pronoun.
Conditionals: إذا + perfect (tense-neutral); لو for counterfactual.
Possession: iḍāfa classifies, تبع identifies. Break long construct chains with تبع.
Passive: n-/t- stems (انكسر) or active 3pl (قالوا) — never كُتِب.
1pl indicative is منـ, never نـ. Plural suffixes ـكن / ـهن, never ـكم / ـهم.
Polar questions: intonation only. No question particle.

SPELLING
ق always (طريق, not طريء) · ـة never ـه · ت/د for interdentals (كتير، تلات، متل) ·
ما written separate · رح separate, حـ attached · ب+ always written ·
initial hamza written (إنو، إذا، أو) · اللي · مشان · لسه · تبع ·
tanwīn on adverbs (طبعاً، مثلاً) · Levantine months (كانون، شباط، آذار — never يناير) ·
Western numerals · هلأ by default, هلق in edited prose.

DO NOT OVER-CORRECT — these are correct Syrian
كيف · متى · لكن · قد · لا in prohibitions (لا تتأخر) · the dual on nouns (يومين) ·
adverbial tanwīn (طبعاً، مثلاً، أبداً) · the elative (أحسن، أهمّ) · passive participles
(مكتوب، مسكّر) · forms VII/VIII (انكسر، اشتغل) · شلون · يعني ·
institutional and abstract vocabulary with no dialect equivalent (حكومة، مشكلة، سياسة) ·
religious politeness formulae (الله يعطيك العافية، إن شاء الله) — these are
pan-confessional, not Muslim-marked, and removing them reads as cold.

POLITENESS
Formulae come in pairs answered by the same consonantal root: anything from SLM
(يسلمو، سلامتك) takes الله يسلّمك. Producing one half without the other is the most
visible non-native error. Universal fallback reply: الله يخليك.
```

---

## What the block cannot do

- **No evidence, no confidence levels.** The full files mark what is measured, what is
  documented and what is inference; this flattens all three.
- **No register nuance** beyond the density dial.
- **No regional coverage.** It is Damascene only. Non-Damascene varieties need
  `regional-variation.md`, and several have no written convention at all.
- **No lexicon.** Word choice needs `lexicon.md` and a dictionary.
- **It will over-correct on review.** The "do not over-correct" section is a summary of a
  much longer list.
