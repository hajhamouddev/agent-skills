# Syrian Arabic orthography

Syrian Arabic has no standard spelling. A single word has several attested written forms,
and without a fixed standard output is merely *plausible* — never *consistent*. Consistency
is the reviewable property here; conformity to any one scheme is not.

**This file does not invent a standard.** It positions one against **CODA\*** (CAMeL Lab's
Conventional Orthography for Dialectal Arabic, v0.5, April 2023), which already exists and
which is the closest thing to an authority. But CODA is built *"for the purpose of
developing computational models of Arabic dialects"* — it leans etymological to reduce
sparsity for parsers. **We write for human readers.** Those goals diverge, and every
divergence below is stated and argued rather than assumed.

**There is no Syrian or North Levantine (`apc`) CODA, and no Lebanese one.** Dialect-specific
CODAs exist for Egyptian, Tunisian, **Palestinian** (South Levantine, `ajp`), Algerian,
Maghrebi, Moroccan, Yemeni and Gulf. For Damascene we have general CODA\* principles, plus
city-tagged rows where "Damascus" is the cited dialect, plus the Palestinian sibling to read
across from with care. Where the two CODA documents disagree, that is noted.

**A second tradition exists and is not CODA.** Nâbra, Curras, Baladi and Lisan follow the
**Birzeit `Token` convention** (Jarrar), which cites Habash's CODA papers nowhere in its
methodology. They converge in practice on the big decisions but are separate authorities.

## Evidence tags

`[DOC]` source read at the cited page · `[DOC-loc]` source located, text not read ·
`[ATT]` attested in observed usage · `[MEAS]` measured here, with a re-runnable script ·
`[INF]` inference · `[NATIVE]` the author's expert judgement.

Corpora behind every `[MEAS]`: **Shami** (Twitter, 523,619 Syrian tokens, pre-normalised) ·
**Wp/apc** (North Levantine Wikipedia, 135,388 tokens, unnormalised) · **Wp/apc Syrian-leaning
subset** (51,557 tokens, split on measured markers). Scripts in `corpus/analyze/`.

---

## 1 · The rule that governs the rest

**Orthographic choice in Syrian is register-conditioned, and the split is sharp.**

| | edited prose | spontaneous writing |
|---|---|---|
| 'now' | **هلق** 81% | **هلأ** 99% |

`[MEAS]` Syrian-leaning Wp/apc against Shami Syrian. The split survives a control: the corpus
was divided by markers whose Syrian-vs-Lebanese contrast was *measured*, with هلق/هلأ excluded
from the split, and the Syrian bucket still preferred هلق — so this is **register, not
Lebanese influence**.

**Consequence: this file and the genre table in `register.md` are the same decision seen
twice.** A single house spelling for all genres would be wrong in one of them. Where a rule
below is register-conditioned it says so.

---

## 1a · Why this file exists — in a native writer's words

Asked how qāf is written, a professional Damascene writer answered: *"في اللهجة العامية
بنقول ء بدل الـ ق، ولكن كتابةً ما بعرف شو حكمها."* — **"in the spoken dialect we say ء
instead of ق, but in writing I don't know what the rule is."**

**That is the problem this file solves, stated by someone who writes Syrian professionally.**
The spoken form is known to every speaker; the written convention is known to no one, because
none has been published. The answer is **ق, at 99.73%** — but a writer should not have to
reconstruct it from intuition each time.

## 1b · The three spelling errors a writer actually makes

Not the exotic cases — the ones caught in review of this skill's own output.

> | | |
> |---|---|
> | ✗ | **تعوا · جربوا · راحوا** — the MSA alif al-fāriqa |
> | ✓ | **تعو · جربو · راحو** — `[MEAS]` 94.3% |
> | ✗ | **بكرا بالمسا** · **بكرا بالصبح** |
> | ✓ | **بكرا المسا** · **بكرا الصبح** — after a day-word the time noun drops بـ |
> | ✗ | **هاي الحكاية** — southern; JO 2,441/M vs SY 684/M |
> | ✓ | **هي الحكاية** — and **هاد** for the masculine, which *is* Syrian at 31× Lebanese |

## 2 · Settled — measured, and not in dispute

| item | rule | evidence |
|---|---|---|
| **qāf → ء**: write **ق** | طريق not طريء · عظيم not عزيم. ء-spelling is *marked*: comedy, eye-dialect, deliberate dialect-flagging. | `[DOC]` CODA\* §4.3.2.1; Nâbra §3.2 normalises ألت→قلت. **`[MEAS]` 1,096 vs 3 across both corpora — 99.73% ق.** `[NATIVE]` And a professional Damascene writer, asked, said: *"in the dialect we say ء instead of ق, but in writing I don't know what the rule is"* — which is the clearest possible statement of why this file exists |
| **word-final ـة**, never ـه | مقالة، سنة، شوية، مرة | `[MEAS]` 621 ـة against 3 ـه on **dialect-native** nouns (99.5%); 4,582 / 0 overall. `[DOC]` CODA\* §5.2; Palestinian CODA §4.2 |
| **interdentals → ت / د** | كتير not كثير · تلات not ثلاث · متل not مثل · هاد not هاذ | `[MEAS]` كتير 2,768 / كثير 2 · تلات 87% · متل 99% |
| **ما written separate** | ما بعرف, not مابعرف — in edited text; joined is common in messaging | `[DOC]` CODA\* §5.5 Damascus; Palestinian CODA §5.1.2 |
| **رح separate, حـ attached** | رح يمشي, never رحيمشي | `[DOC]` CODA\* §5.4 — multi-letter particles separate, single letters clitic |
| **indicative بـ always written ب+** | بيكتب and منكتب alike, whatever the realisation | `[DOC]` CODA\* §5.4, stated explicitly. **Exception: Latakia — see §5** |
| **3fs possessive ـها** even when pronounced /-a/ | كتابها 'her book' | `[DOC]` CODA\* §5.8, Damascus, contrasted with Abu Dhabi كتابه |
| **ـكن / ـهن**, not ـكم / ـهم | عندكن, إلكن | `[MEAS]` عندكن SY 24 vs عندكم PS 19. `[DOC]` CODA\* §5.8 — North Levantine forms |
| **تبع**, not تاع | الصنعة تبعنا | `[MEAS]` تبع 41 / تاع 0 in Syrian. `[DOC]` Palestinian CODA Table 10 |
| **write the initial hamza** | إنو not انو · إذا not اذا · أو not او | `[MEAS]` ~90% in 135K unnormalised tokens — **a norm, not a rule**; a consistent ~10% minority writes bare alif |
| **مشان**, not منشان | مشان هيك | `[MEAS]` مشان 1,980/M · منشان 2/M. The literature usually cites منشان; writing does not |
| **لسه** (Syrian) | not لسا, which is Jordanian | `[MEAS]` لسه 514/M vs لسا 10/M. **This settles a conflict:** CODA\* §5.12 prescribes لسا (Beirut), the Palestinian CODA prescribes لسه — each is right about a different variety |
| **يلا or يالله**, both permitted | CODA gives a reason: avoiding God's name in indecent contexts | `[DOC]` CODA\* §5.13 |
| **plural verb ending ـو**, not ـوا | راحو · قالو · عملو · تعو · تفضلو — **never** the MSA alif al-fāriqa | `[MEAS]` **281 vs 17 across both corpora — 94.3% bare.** I wrote تعوا and it was wrong |
| **Levantine month names** | كانون الثاني، شباط، آذار، نيسان، أيار، حزيران، تموز، آب، أيلول، تشرين — **not** يناير/فبراير/مارس | `[MEAS]` 583 Levantine against 31 MSA-Egyptian — **95%**. A real Syrian marker, and one MSA-trained output gets wrong by default |
| **Western numerals 0–9** | not the Arabic-Indic ٠–٩ | `[MEAS]` 47,817 against 267 — **99.4%** |

---

## 3 · Decisions taken

The evidence below does not determine one answer — it constrains the field and leaves a
choice. Each choice is recorded with its reasoning and its strength, so it can be
overturned deliberately rather than drifted away from.

### O-04 · The relativiser → **اللي**

| | |
|---|---|
| written practice | **اللي 80–84%**, يلي 16–20% `[MEAS]`, reproduced across two corpora of different genre and provenance |
| Cowell's spoken Damascene | **halli 68 · yalli 52** · elli 27 · illi 8 `[DOC]` |
| the conventions | CODA\* prescribes **ياللي**; Palestinian CODA prescribes **يا اللي** |

**Settled first: يللي is Lebanese** — 627/M there, **0 in Syrian** `[MEAS]`. Removed.

**The argument that decides it.** The tempting reason to pick يلي is that it looks more
dialectal. It isn't: **يلي measures as Lebanese-leaning** (LB 1,939/M vs SY 628/M), and
**اللي is not a Syrian marker either** (drift 0.6). So neither form carries Syrian identity,
and the choice cannot be made on distinctiveness. It falls to written frequency and reader
cost — and there **اللي wins on both**, consistently across corpora.

**Decision: اللي. Strength: firm.** يلي is **accepted, never corrected** — it is a fifth of
real Syrian writing, and **Berlinches records all three of يلي، إلي، هللي as current in
Damascene** from 2005–2011 fieldwork `[DOC-loc: via Moscoso García 2016, read]`. The
decision is a house *spelling* choice, not a claim that the others are wrong.

### O-08 · 'now' → **هلأ by default, هلق in edited prose**

Cowell writes *hallaʔ* — **13 times, never once with q** `[DOC]`. CODA\* and Nâbra prescribe
**هلق** on etymological grounds (the link to هالوقت), which is a prescription, not a record.
Measured: **هلأ 99% spontaneous · هلق 81% edited** `[MEAS]`, with variety controlled for.

**Decision: the default is هلأ**, because a request for Syrian Arabic with no register named
is a request for text that *sounds* Syrian, and هلأ is both the spoken form and the
overwhelming spontaneous written one. **Switch to هلق for edited, published prose** —
articles, encyclopedic writing, documentation. **Strength: firm on the split, and the
default is the reversible part.**

This is the only rule in the file that deliberately carries two answers. It does so because
the corpus does.

### O-13 · Adverbial tanwīn → **write it** (طبعاً)

**A coin flip in usage.** `[MEAS]` مثلاً 37 / مثلا 42 in one corpus; مثلاً 5 / مثلا 5,
دايماً 5 / دايما 6, فعلاً 5 / فعلا 5 in another. **Dead even on every pair.** No amount of
further counting will settle this; only a choice will.

**Decision: write the tanwīn**, for consistency with the rest of the standard — this file
already chooses the fuller orthography at every other fork (ق etymologically, ـة, initial
hamza written), and the Palestinian CODA prescribes it. **Strength: weak.** The alternative
costs nothing but keystrokes, and if you prefer bare alif the standard loses nothing.

Note separately that the *closed set* is settled: these are **dialect words that happen to
carry tanwīn**, not MSA intrusions. "Correcting" them is the classic over-correction.

### O-21 · Arabizi → **Arabic script by default**

Arabizi is a transliteration of the same content, its use is reported to be **declining**,
and the evidence for that decline is Lebanese and Jordanian rather than Syrian. **Decision:
output Arabic script unless Arabizi is explicitly requested.** **Strength: firm**, because
the cost of being wrong is near zero — the request is easy to make.

### Still open — not measurable from current corpora

**O-34 · foreign proper names.** n is too small to rule: غوغل 1, جوجل 0, بلجيكا 1. One
observation worth keeping: **پ appears 69 times** in the Wp/apc corpus, so the Persian
letter is in use for /p/ rather than being universally rendered ب.

**O-35 · code-switched script.** Attempted and rejected — Latin tokens in Wp/apc are wiki
markup, not code-switching. Needs messaging or social text, where the phenomenon lives.

## 4 · Unanswerable from what we hold

**O-01 · بدي or بدّي** — and we now know why. Shami strips all diacritics. The Wp/apc corpus
*preserves* shadda (841 occurrences) but returns **n=0 for both forms**, because encyclopedias
do not say "I want". **No encyclopedic corpus will ever answer this.** It needs conversational
register with diacritics intact — Nâbra, or social text collected without normalisation.

**A caution that applies to every corpus claim here.** Shami's Syrian file has **zero
word-initial hamza across 97,603 word-initial alifs**, and I initially read that absence as
evidence about usage. Any corpus may be silently normalised; the analyzer now tests
representability before counting, and refuses to report what it cannot see.

---

## 5 · Regional forms with no convention at all

Nâbra attests these and no orthographic standard covers them. If the skill must represent
non-Damascene Syrian, it is writing on unmarked ground:

| variety | feature | written as |
|---|---|---|
| **Latakia / coastal** | م- present prefix across the paradigm; **أ- as a negator** | مادرس 'I am studying' · منكتب · **أبعرف** 'I don't know' |
| **Aleppo** | stacked عب- ; /tʃ/ | عبشتغل · تش is CODA's foreign-phoneme device |
| **Raqqa** | ك → /dʒ/ · ق → /k/ | جانت for كانت · كاع for قاع |
| **Deir ez-Zor, Suwayda, Hauran, Mardin** | described phonetically by Nâbra | **NO SOURCE FOUND** for any orthographic convention |

Note that the Latakia م- is a **direct exception to the CODA rule in §2** that the indicative
بـ is always written ب+.

---

## Pre-output checklist

- [ ] ق written throughout — no ء-spelling unless eye-dialect is intended
- [ ] ـة word-finally, never ـه
- [ ] ت / د for the interdentals — كتير، تلات، متل، هاد
- [ ] ما separate; رح separate; حـ attached
- [ ] initial hamza written — إنو، إذا، أو
- [ ] ـكن / ـهن, not ـكم / ـهم
- [ ] مشان, not منشان · لسه, not لسا · تبع, not تاع
- [ ] **يللي removed** — it is Lebanese
- [ ] **هلأ** by default; **هلق** only in edited published prose — and consistent within the document
- [ ] tanwīn written on adverbs — طبعاً، مثلاً، أبداً
- [ ] **Levantine month names** — كانون، شباط، آذار — never يناير/فبراير/مارس
- [ ] Plural verbs end **ـو**, never ـوا
- [ ] Western numerals 0–9
- [ ] Arabic script, unless Arabizi was explicitly asked for
