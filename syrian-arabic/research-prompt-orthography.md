<!-- Research prompt 1 of 6 for the `syrian-arabic` Claude skill.
     Run in a deep-research tool. Paste everything below the rule.
     Result is distilled into references/orthography.md — the highest-leverage file. -->

**Feeds:** `references/orthography.md`
**Runs standalone.** The researcher has none of this project's context.

---

# Research request: the written orthography of Syrian Arabic

You are a researcher in Arabic dialectology and computational Arabic. Produce a
comprehensive reference report on **how Syrian Arabic is written** — not how it is
pronounced, and not how linguists transcribe it phonetically, but how it is spelled by
people writing it for other people to read.

## Why this is hard, and what I actually need

Syrian Arabic has no standard orthography. A single word can have several attested
spellings. I am building a written style standard and I need to ground each decision in
evidence rather than invent one. I need to know what conventions already exist, what
people actually do, and where those two diverge.

## Scope

- **Variety:** Damascene (شامي) is the reference point. Note where other Syrian varieties
  (Aleppo, Homs, Hama, Latakia/coastal, Hauran, Deir ez-Zor, Raqqa, Suwayda) are spelled
  differently.
- **Medium: written Syrian Arabic** — social media and messaging, television and film
  scripts, subtitles, advertising, published dialect literature, song lyrics, journalism
  that quotes dialect.
- **Both scripts:** Arabic script and Arabizi (Latin script with numerals).
- **Out of scope:** Modern Standard Arabic orthography rules; non-Levantine dialects
  except where cited for contrast; phonetic/phonemic transcription systems intended for
  linguists rather than readers.

## Evidence standard — apply to every single claim

Tag each claim:

- `[DOC]` — documented in a published source. **Cite it**: author, work, year, and
  page or section where you can.
- `[DOC-loc]` — you can confirm **where** a source treats a topic (chapter, page,
  section) but could not read **what** it says there. Use this — never `[DOC]` — whenever
  you are citing from a table of contents, an index, an abstract, a publisher blurb or a
  citing work rather than from the text itself.
- `[ATT]` — attested in observed usage (corpus, social media, subtitle files, published
  text). **Give a real example** and say where it came from.
- `[INF]` — your own inference or generalisation. Say what it rests on.

Rules:

1. Never present `[INF]` as `[DOC]`.
2. Where sources disagree, **present both and name who says what. Do not reconcile them.**
3. Where you find nothing, write **NO SOURCE FOUND**. That is a useful result. A plausible
   guess is not, and will actively damage this project.
4. Prefer primary descriptive sources over secondary summaries, and both over
   language-learning material.
5. For any frequency claim, say whether it is **measured** or **impressionistic**.

**Read-status disclosure (required).** Open your report with a short method note listing
which key works you could read **in full**, which you reached only through abstracts,
contents listings or citing literature, and which you could not reach at all. A chapter
number implies a reading; do not let it imply one you did not do.


## Example formatting

Every rule illustrated with Arabic script, Latin transliteration, and English gloss:

> بدّي روح — *biddi rūḥ* — "I want to go"

## Questions

### A. CODA\* (Conventional Orthography for Dialectal Arabic)

1. What is CODA\*, who maintains it, and what are its stated design goals?
2. What exactly does it prescribe for Levantine/Syrian? Give the **actual rules** with
   examples, covering at minimum: hamza and its seating; qāf; ta marbuta; alif maqsura;
   clitic and particle attachment; negation; the aspect markers.
3. Is there a **Levantine-specific** CODA, a Syrian-specific extension, or only general
   CODA principles illustrated with Levantine examples?
4. Who actually uses CODA — which corpora, tools and projects?
5. What are its known limitations, and what has been written criticising it?

### B. Where CODA diverges from what Syrians actually write

CODA was designed for building computational models, which pushes it toward
MSA-like etymological spelling to reduce sparsity. I am writing for human readers.

Produce a table:

| Item (gloss) | CODA form | Common naturalistic form(s) | Why they differ | Evidence |
|---|---|---|---|---|

### C. The contested-item inventory — the core deliverable

Produce the largest table you can of words and morphemes with **more than one attested
spelling** in written Syrian.

| Item (gloss) | Attested spellings | Most common, by medium | What conditions the choice | Tag + source |
|---|---|---|---|---|

Cover at minimum: بدّي / بدي · عم / عمّ / عم بـ · رح / ح / راح · هلق / هلأ / هلّق ·
شو · ليش · ياللي / إللي / اللي · ما / مو / مش · هيك · هاد / هادا / هاظ · منيح · كتير ·
شوي / شوية · تبع / تاع · negation attachment (ما بعرف vs. مابعرف) · **qāf written as ق
vs. ء** (قال vs. ءال) · the interdentals ث/ت/س and ذ/د/ز and ظ/ض · word-final ـة vs. ـه ·
ى vs. ي · initial أ / إ / ا · tanwīn surviving in adverbs (أبداً، طبعاً).

Add every other contested item you find. Rank by how often the item occurs in running text.

### D. Clitic and particle attachment

Which prefixes, particles and pronouns are written joined to the following word and which
separate? Where is there genuine disagreement in practice? Cover ب-, عم, رح/ح, ما, ل-,
ع-, من-, و-, and the object pronoun suffixes.

### E. Does any published standard exist?

Search hard for this; I expect the answer is mostly no, and I need to know that with
confidence rather than assume it. Check:

- Publishers of Arabic dialect material
- Syrian television and film **script** conventions
- Subtitling houses; streaming platform Arabic style guides
- Wikipedia's Levantine-Arabic projects (`apc` North Levantine, `ajp` South Levantine) —
  do they have written orthography guidelines, and what do they say?
- Language-learning textbook conventions for Syrian/Levantine Arabic
- Dictionary conventions (Stowasser & Ani; any Syrian dialect dictionary)
- Humanitarian/UN agencies producing Arabic dialect materials for Syrians
- Academic transcription standards used for Syrian specifically

### F. Published Syrian dialect literature

Does written Syrian dialect literature exist in print — poetry, زجل, novels, plays,
translated works, comics, children's books? Who publishes it, at what scale, and what
spelling conventions do those publications use? Name specific works.

### G. Arabizi

1. The Syrian numeral-letter mapping (2, 3, 5, 6, 7, 8, 9): give the full table.
2. Where does Syrian Arabizi differ from Egyptian, Gulf and Maghrebi Arabizi?
3. When do Syrians use Arabizi rather than Arabic script today, and has its use risen or
   declined? Give dates and evidence.
4. Any standardisation attempts, and any research on Arabizi↔Arabic transliteration for
   Levantine specifically.

### H. Diacritics in written dialect

When are shadda, sukun and the short vowels actually written in dialect text? Are there
cases where a diacritic is **load-bearing** — where omitting it creates a real ambiguity
a reader cannot resolve from context? Give those cases.

### I. Punctuation, numerals, dates

How does written dialect handle punctuation, Arabic-Indic vs. Western numerals, dates, and
the question mark/comma, and does it differ from MSA practice?

### J. Disagreement map

Close with an explicit list of every point where your sources genuinely conflict, naming
the positions and who holds them.


## Already established — do not spend effort rediscovering this

A prior research pass on a neighbouring topic returned the findings below. They are
**starting points, not conclusions**: confirm, extend, correct or contradict them, and say
which you are doing. If you find one of them to be wrong, say so plainly — that is a more
valuable result than agreement.

### CODA\* rules already recovered for Damascus

- **Etymological root radicals are preserved** even where Damascene pronunciation has
  shifted: /t.ariiq/ 'road' is spelled **طريق**, not طريء; /3az.iim/ is spelled **عظيم**,
  not عزيم.
- **ما is written as a separate word** (ما قال), per the Negation Clitics table.
- **The progressive/indicative بـ is always written ب+**, whatever its realisation (b-/m-).
- **رح is written as a separate word** (multi-letter particle); **حـ is written as a clitic**.
- **The 3fs possessive is written ـها even when pronounced /-a/**: /kitaaba/ 'her book' is
  كتابها.
- **Lexical city-marking:** CODA's own tables mark هلق as Damascus/Beirut/Jerusalem/Amman,
  هسّا/هسّه as Baghdad and Amman, دلوقتي as Cairo; هيك as Damascus/Amman/Jerusalem/Beirut
  against Cairene كده. Damascus numerals ثمانة and ثمانتعش are recorded as distinct from
  Amman's.
- **Version:** CAMeL Lab CODA\* Guidelines v0.5 (2023), camel-guidelines.readthedocs.io;
  Habash, Diab & Rambow 2012 (LREC 711–718); Habash et al. 2018 (LREC).

**What I still need from you on CODA:** the complete Damascus-relevant rule set rather than
these fragments; whether v0.5 is current; what CODA prescribes where I have not asked; and
published criticism of it.

### Already known

- Nâbra annotates its Syrian data **in CODA**, and documents four divergence processes with
  examples — النحت (شو بدّك ← أي شيء بودّك), إبدال (أديش ← كم يساوي), قلب مكاني (جوز ← زَوْج),
  and إمالة (هنيك ← هناك). Nayouf et al. 2023, Table 1.
- No Levantine-specific CODA was found to exist. **Please try hard to falsify this.**

### Sources discovered by a later pass — use these

A second research pass surfaced descriptive works that supersede or complement the ones
named above. **Prioritise them.**

- **Berlinches Ramos, Carmen. 2016. *El dialecto árabe de Damasco (Siria): estudio
  gramatical y textos*.** Zaragoza: Prensas de la Universidad de Zaragoza, Estudios de
  Dialectología Árabe 11. ISBN 978-84-16515-41-7. **The most current grammatical
  description of Damascene**, built on interviews with Damascenes mostly aged 18–30, and
  explicitly motivated by the fact that Cowell (1964) and Grotzfeld (1964/65) are over half
  a century old and do not cover present-day innovations. **Where Berlinches and Cowell
  conflict on current usage, Berlinches should win.** In Spanish.
- **Salamé, Claude & Jérôme Lentin. 2010– . *Dictionnaire d'arabe dialectal syrien (parler
  de Damas)*.** IFPO, on HAL-SHS as `halshs-00504180`. **Freely available** and the most
  detailed modern Damascene lexicography. Provisional: letter B published in full (283 pp.),
  further letters drafted.
- **Grotzfeld, Heinz. 1965. *Syrisch-Arabische Grammatik (Dialekt von Damaskus)*.**
  Harrassowitz. Plus Grotzfeld 1964 (*Laut- und Formenlehre*) and Bloch & Grotzfeld 1964
  (*Damaszenisch-Arabische Texte*). Damascus-specific where Cowell is Greater-Syrian.
- **Klimiuk, Maciej. 2013. *Phonetics and Phonology of Damascus Arabic*.** Warsaw.
- **Lentin, Jérôme. 2006. "Damascus Arabic."** In Versteegh (ed.), *Encyclopaedia of Arabic
  Language and Linguistics*, Brill, 546–555. And Lentin 2009 on Damascus sociolinguistics.
- **Barthélemy, Adrien. 1935–1969. *Dictionnaire arabe-français: Dialectes de Syrie — Alep,
  Damas, Liban, Jérusalem*.** Paris.
- **Behnstedt 2008, "Árabe levantino"**, in Corriente & Vicente (eds.), *Manual de
  dialectología neoárabe*, 151–181 — a reachable route into Behnstedt's findings.

### A caveat about Cowell that changes how you should cite him

Cowell's grammar is titled *Syrian Arabic* but its publisher describes its coverage as
spanning Beirut, Amman and Jerusalem as well as Damascus. **A feature documented in Cowell
is therefore not automatically Damascene.** Where Cowell is your only source for a feature,
say that its Damascene status is probable rather than established, and check Grotzfeld,
Berlinches or Lentin, all of which describe Damascus specifically.

### Additional findings for this prompt specifically

- **A methodological point I want you to engage with.** A prior pass argued that
  orthographic variation in dialect writing **should not be treated as an error at all** —
  that CODA is one proposal among possible conventions, that observed practice varies
  freely (يلي / اللي, مو / مش, هلق / هلأ), and that variation is not itself a defect. Do you
  agree? If usage is genuinely free on an item, say so — I would rather learn that a
  question has no answer than be given a false one.
- **Named written Damascene literature**, to verify and extend: Siham Turjuman, *Yā māl
  aš-Šām*; Munīr Kayyāl, *Ḥikāyāt dimašqiyya* (both dialect in dialogue only); IFPO's
  fifteen-volume *Sīrat al-Malik al-Ẓāhir Baybars ḥasab ar-riwāya aš-šāmiyya*. These came
  from a **tertiary source and are unverified** — confirm the editions directly and find
  what else exists. This is section F of this brief and the prior pass could not do it
  properly.
- **A spelling conflict already visible in the results:** one pass wrote the relativiser
  **يللي**, another **يلي**, alongside **اللي**. Settle it, or establish that it is free.

### Corrections and resolutions from a later pass — read these before you start

A subsequent research pass settled several items and **corrected two things I previously
told researchers**. Do not repeat the corrected versions.

| Item | Status now |
|---|---|
| **ـش negation in Damascene** | **RESOLVED: not Damascene.** Confirmed against Nayouf et al. 2023 §3.3, read directly. Treat as settled. |
| **مو vs مش** | **Partly resolved, and my earlier framing was too strong.** مو is the Damascene form and مش the general/southern Levantine one, but **no source claims مش is impossible in Damascus**. A strong preference, not a categorical rule. Also: the common "مو for nominals, ما for verbals" formulation is **wrong in its narrow reading** — Cowell (1964: 22) has مو negating a *locative* (ولادي مو هون). The correct generalisation is **verbal vs. non-verbal predicate**. |
| **The عم "disagreement"** | **WITHDRAWN — it never existed, and I created it in error.** "Nâbra" and "Nayouf et al. 2023" are the same publication, so they were never two sources; and the *WORD* 70(1) 2024 article does not report عم as habitual — it is about **Urban Jordanian** and glosses عم as *immediate*, which agrees with Nâbra's *momentary*. Ignore any earlier instruction to resolve this conflict. |
| **Henkin's "three faces" paper** | **Misdated in my earlier briefings: it is 1992**, *BSOAS* 55(3): 433–444, not 2009. And it is on **Negev Bedouin**. |
| **Evidential participle in Damascene** | **Gap confirmed.** Claimed for Negev Bedouin (Henkin 1992) and for Jordanian deverbal agentives (Al-Malahmeh 2013); **unclaimed for Damascene**. Open question, not a settled absence. |

### Cowell is readable after all — and we now hold the full text

A pass located the complete OCR text of Cowell (1964) as a **public, unrestricted** file on
the Internet Archive: item `AReferenceGrammarOfSyrianArabic_201704`, file
`A_Reference_Grammar_of_Syrian_Arabic_djvu.txt`. It is not the lending-restricted scan.
**If your tooling can retrieve it, do — the whole grammar is in there**, not just the front
matter. Be warned that the OCR corrupts his romanisation systematically (ʕ→`£`, ʔ→`9`,
ə→`3`, ž→`S`/`Z`); the English prose is clean.

Two Cowell findings already recovered from it that bear on transcription and phonology:

- **Damascus neutralises the /r/ ~ /rˤ/ contrast** — Cowell declines to mark r-velarisation
  because *žāri* 'flowing' and *žāri* 'my neighbour' are pronounced alike there
  (Cowell 1964: 8). Lentin holds the opposite. A live disagreement.
- The same neutralisation applies to the ء velarisation contrast in Damascus and most of
  Lebanon (Cowell 1964: 8).

## Output

Markdown. Dense tables where specified. Length as needed — I would expect 3,000–6,000
words, and I would rather have a long honest report with gaps marked than a short smooth
one. End with a full source list.
