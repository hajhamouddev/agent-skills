# Register, Address, and Variety Selection

Which Arabic to write, for whom, and how to address the reader. Replaces the old five-row
Academic/News/Blog/Social/Email table, which collapsed exactly the axes that actually differ —
**person/address** and **instruction form** — and was silent on the genres written most.

## 1. Genre specification

| Genre | Sentence norms | Person & address | Instruction form | Terminology | Formality |
|---|---|---|---|---|---|
| Long-form technical article | 15–25 words; one idea each | Impersonal, or inclusive نحن (نلاحظ، نستخدم); reader addressed rarely | Imperative for direct steps | Fixed term per concept; gloss English once | Neutral-formal |
| Software / API docs | 10–15 words; imperative-led steps; no subordination | Impersonal for description | **Imperative for user actions**; masdar for section titles | One term per concept, glossary locked **before** drafting | Neutral, no promotional adjectives |
| UI strings / microcopy | 1–5 words; fragments fine | **Impersonal + masdar** — no gendered address | **Masdar for buttons and labels** (see §2) | Absolute cross-screen consistency | Neutral-warm |
| Error & empty states | 5–12 words; what happened + how to fix | Impersonal; **never blame the user** | Imperative for the recovery action (أعد المحاولة) | Same verb for the same action everywhere | Plain, calm |
| Video script / narration | **Breath units, 8–14 words**; written to be heard | Direct address common; warmer | Imperative; numbers spelled out | Spoken-friendly, consistent | Warm |
| News report | 12–20 words; lead first; strict attribution | Third person; no first person | — | Standard names, official transliterations | Formal-neutral |
| Opinion / analysis | 15–25 words; varied | First person allowed; reader addressed rhetorically | — | Consistent core concepts | Formal |
| Academic paper | 20–30 words; subordinated | Impersonal / passive; no second person | — | Rigidly fixed, defined on first use | High-formal |

Sentence norms here describe each genre. Text written in the accessible register ([accessible-fusha](accessible-fusha.md)) targets a 12–18 word mean in every genre; the measured native means are in [measuring §6](measuring-arabic-style.md).
| Legal / contractual | Long, enumerated, definite | Defined parties (الطرف الأول); no pronouns | Declarative obligation (يلتزم، يتعهد، يحظر) — **never imperative** | **A definitions clause governs; zero variation** | High-formal |
| Donor appeal / fundraising | 10–18 words; narrative; one beneficiary | **Direct address; the donor is the hero** | Imperative for the ask (تبرّع الآن) | Warm, non-technical, consistent | Warm-respectful |
| Newsletter | Under 15 words; scannable | Direct address | Imperative for CTAs; masdar for section headers | Consistent | Warm-neutral |
| Social post | 5–12 words; hook first | Direct address; **dialect may be correct** (§3) | Imperative | Brand-consistent | Casual |
| Professional email | 10–18 words | Second person with honorifics (حضرتكم، سيادتكم) scaled to rank | Polite request (يُرجى التكرّم بـ), not a blunt imperative | Standard business terms | Formal-courteous |

Sentence-length bands are editorial synthesis `[judgement]` — the underlying guides describe these
qualitatively. If a genre you produce is missing, add a row with the same columns rather than
falling back to a coarse default.

### Writing to be heard (الإلقاء)

Three concrete changes when Arabic will be spoken:

1. **Kill ambiguity that only matters aloud.** A word readable two ways is fine on the page and fatal
   in the ear. Either vocalise the ambiguous word or restructure: ❌ تم عقد الاجتماع وبحث التطوير
   (بَحَث or بُحِث?) ✅ عَقَد المجلسُ اجتماعاً وبَحَث فيه سُبُل التطوير.
2. **Spell numbers out**, so the reader delivers the correct i'rab live.
3. **One sentence, one breath** — the نفس واحد rule; roughly 8–14 words per punctuation break.

Brevity discipline (Al Jazeera Media Institute, *دليل الإيجاز في الكتابة الصحافية*): الإيجاز is
«الاقتصاد في اللفظ مع الوفاء بحق المعنى». The method is comparative, not a word cap — cut every word
that carries no load, and prefer one strong specific verb to a vague multi-word phrase:
✅ استدعت وزارةُ الخارجية السفيرَ ❌ أصدرت وزارةُ الخارجية مذكرة استدعاء وجّهتها إلى السفير.

### Legal Arabic — required vs. inherited

**Keep:** the definitions clause; fixed party designations; enumerated obligations; performative verbs
(يلتزم، يتعهد، يقرّ، يحظر); and disciplined avoidance of near-synonyms that carry distinct legal effect
— فسخ / انفساخ / بطلان / انعدام / فساد are not interchangeable, nor are القوة القاهرة and الظرف الطارئ.

**Drop:** rhyming synonym doublets and triplets, honorific preambles in private commercial agreements,
and archaic connectives. Brevity applies here too — **provided no defined term or obligation weakens.**

## 2. Person and address — the decision English never forces

Arabic has no gender-neutral "you" and no "it" for objects. Every conjugated address picks a gender:
أنتَ/أنتِ، احفظ/احفظي. This must be decided at design time, not patched by a translator.

**What the guides actually say — and they conflict:**
- **Microsoft Arabic Style Guide (2011), verbatim:** *"avoid using the second person pronoun"*, *"avoid
  addressing the computer as a person"*, and — because there is no Arabic equivalent of "it" — *"we have
  opted for the use of the verbal noun (المصدر)"* for status and descriptive strings.
- **Arabeyes (Arabic FOSS localisation):** the **imperative** for action controls (افتح، أدخِل، ألغِ),
  masdar reserved for menu titles. Rationale: a control that changes state should read as a trigger,
  not as a label naming an operation.
- **WordPress Arabic:** function-split — imperative for prompts *to the user*, masdar for commands
  *to the system*.
- **Majma' al-Lugha (Cairo), fatwa 1565:** both forms are grammatically valid for localisation.

**Recommended policy** `[judgement — the sources genuinely conflict, and shipped practice settles it]`:
open any Arabic interface from Apple, Google, Microsoft, WhatsApp, or Gmail and the buttons read
إرسال، حفظ، إلغاء، بحث، مشاركة — **masdar**. That is what users have been trained on, and it removes
the gender problem instead of defaulting past it. The imperative convention is legitimate and lives on
in GNOME/KDE Arabic; it is not wrong, it is a different house style.

| Element | Form | Example |
|---|---|---|
| Buttons, action controls | **masdar** | حفظ · إرسال · إلغاء · تسجيل الدخول |
| Titles, menus, settings tabs | masdar | الإعدادات · تحرير · بحث |
| Status, tooltips, empty states | impersonal / passive | جارٍ الحفظ… · تعذّر الاتصال · لم يتم ربط الحساب |
| Multi-step guidance | modal + masdar | يُرجى إدخال رقم الهاتف، ثم النقر على «متابعة» |
| Error recovery action | imperative | أعد المحاولة · تأكّد من الاتصال |
| Conversational UI, onboarding, donor copy | direct address, masculine singular as the unmarked default | مرحباً بك، كيف يمكننا مساعدتك؟ |

**Hard rules:**
- **Never split for gender.** ❌ مرحباً بك(ي) عزيزي/عزيزتي المستخدم(ة) — ungrammatical and visually broken.
- **Never mix أنتَ and أنتِ in one flow.** If the product captures gender, inflect properly; otherwise
  use the masculine singular throughout, and say so in the style sheet.
- **Never drift** between masdar and imperative for the same control type in one product.
- Status messages describe the system, not the user: ✅ لم يتم ربط الحساب البنكي ❌ أنتِ لم تربطي حسابك. This is where «تمّ / لم يتم» earns its place: unvocalised, the morphological passive «لم يُربط» reads as an active «he didn't link», and status strings are never vocalised.

## 3. Variety selection — fuṣḥā / accessible fuṣḥā / dialect

> **→ If the answer is Syrian dialect, hand off to the `syrian-arabic` skill.** It owns the
> Damascene orthography standard (positioned as a documented delta from CODA\*), the closed
> function-word set with measured drift scores, morphology from Cowell, fuṣḥā-interference
> diagnosis *with its false-positive brake*, and the register control — which turns out to be
> **dialect-marker density**, not fuṣḥā content. This file decides *whether*; that skill
> handles *how*.


**Dialect is not automatically "bleed."** Unintended dialect leaking into an MSA text is a defect.
Deliberate, consistent dialect in the right genre is a professional choice. Distinguish the two.

**Q1 — Does the text carry an institutional signature, legal effect, or religious content?**
→ **fuṣḥā. Hard stop.** Contracts, terms of service, official correspondence, government and public-health
directives, investor relations, Qur'anic or fiqh content, and **zakat/charity appeals framed as religious
duty**. Dialect here is a defect and a reputational risk.

**Q2 — Reference, technical, or educational content meant to be read across the Arab world?**
→ **fuṣḥā or accessible fuṣḥā.** Pan-Arab comprehension and terminological stability dominate.

**Q3 — Consumer persuasion or social/audiovisual content aimed at one national market?**
→ **dialect may be correct.** Choose that market's dialect, or a pan-regional "white" colloquial for
multi-market reach.

**Q4 — Pan-Arab reach on one budget?**
→ **Accessible fuṣḥā as the base**, optionally with per-market dialect social variants. The usual
multinational and INGO compromise.

### What the evidence actually supports

- **Controlled study** (Taibi, Kenawy & Antoniou 2025, *Translation and Interpreting Studies* 20(1):105–128,
  DOI 10.1075/tis.24022.tai): MSA vs. Lebanese Arabic × print vs. video, tested on low-English-proficiency
  Arabic speakers. Finding: *"most participants prefer to receive health messaging through audiovisual
  resources in Modern Standard Arabic, but content comprehension is higher when information is provided
  in print."* Preference did **not** favour dialect.
- **Corpus fact:** no Arabic dialect has a standard orthography. CODA and CODA* exist as computational
  conventions, not as public correctness. This is why writing dialect well is a **consistency** problem.
- **Practitioner opinion, labelled as such:** marketing consensus holds that dialect increases emotional
  reach and that a "white" dialect solves multi-market ads. This is craft belief, not measured data.
  Engagement-lift percentages circulating in marketing posts have no verifiable methodology — do not
  quote them as evidence.

**Verdict on "MSA reads cold":** partly true and **genre-bound**. For single-market persuasion, social,
and entertainment content, accessible fuṣḥā or dialect generally reads warmer. For informational,
cross-border, institutional, and print content, MSA is preferred and can be comprehended better. Do not
generalise the claim.

### Writing dialect well

Because no academy governs it, "well" means **consistent**:

1. **One dialect per asset.** No drift between Egyptian and Gulf inside a text.
2. **No MSA/dialect switching mid-sentence** unless code-mixing is defined brand voice with explicit boundaries.
3. **Fix the spelling of high-frequency function words and hold it** — this is the most visible defect.
   Decide once, per dialect, for at least: negation, the future particle, the progressive marker, and
   the demonstratives.

| Cluster | Negation | Future | Progressive | Demonstratives |
|---|---|---|---|---|
| Egyptian | ما…ش / مش | هـ / حـ | بـ | ده · دي · دول |
| Levantine | ما / مو | رح / راح | عم · بـ | هاد · هاي · هدول |
| Gulf | ما / مو | بـ / راح | قاعد | هذا · هذي · هذيل |
| Maghrebi | ما…ش | غادي / غـ | كـ / كنـ | هاد · هادي |

4. **Prefer etymological spelling** where the dialect word has an MSA cognate — write قال and ثاني even
   where pronounced /gaːl/ or /taːni/. This is CODA's default and it keeps text legible pan-Arab.
5. **Keep a spelling list** as you would a glossary, so a reviewer can check consistency by inspection.
6. **Normalise Arabizi to Arabic script** for anything institutional.

### Hard exclusions

Never dialect: religious content and zakat/charity appeals invoking religious duty · legal and
contractual text · official correspondence · anything under an institutional signature · cross-border
technical and reference documentation · public-safety and clinical guidance.

**Quoted speech is the exception, and natives use it.** Measured `audited 2026-10-15, four native registers; corpus-baseline/ban_audit2.py`: dialect function words
(مش، اللي، عشان، هيك، شو) are absent from the body text of all four native fuṣḥā registers. Where they
appear it is inside quotation — a beneficiary's own words in a donor story («بس بقيت أختن اللي كانت أكتر
المتضرّرين»), or an Egyptian columnist's deliberate code-switch («بس مش معنى كده»). Quoting a person in
their own dialect is native practice; the narration around the quote stays fuṣḥā. Do not "correct" a
quotation into fuṣḥā, and do not let its dialect leak into the narration.

## Confidence

**Sourced:** the Microsoft verbatim quotes · Arabeyes and WordPress conventions · Majma' al-Lugha fatwa
1565 · Taibi/Kenawy/Antoniou 2025 · CODA/CODA* (Habash, Diab & Rambow 2012; Habash, Eryani, Khalifa et al.
2018, LREC — 28 city dialects) · Al Jazeera Media Institute on brevity · Saudi contract-drafting manuals.

**`[judgement]`:** the sentence-length bands · masdar-for-buttons as the house default · the dialect
particle table, which is a practical consistency checklist rather than a quoted CODA specification.

**Rejected during integration:** a parallel research pass attributed a gender-neutrality mandate to
"Apple Arabic Localization Guidelines" and second-person address to Microsoft. Both citations resolved
to the wrong documents — a Scribd upload, the Apple *Music* style guide, and the **Dari** style guide.
Do not reintroduce those claims without a primary source.
