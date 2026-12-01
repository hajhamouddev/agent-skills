---
name: unique-design
description: Use when starting the design of a new website, landing page, brand or redesign, before any palette, layout or component is chosen; when an owner asks to redesign a section or page of a built site, or reacts to a built site with words like cheap, busy, flat or not premium; and when an owner keeps rejecting output as generic, basic, templated or "not unique", especially links, buttons, steps or numbers that look like every other site.
---

# Unique design

Removing generic defaults gives you a competent page, not an original one. Without this skill a hero idea from the subject usually still appears; what goes missing is everything around it: links, buttons, steps and numbers in the concept's form, ideas from the client's own marks and its culture rather than only its trade, sources, a check against competitors, memory of past projects, and something to look at. Originality comes from one move: a concept found in the client's own world, carried by a small set of marks into every component. Models converge on the same ideas when they generate alone, so this skill splits the work: three generators in separate contexts, each researching a different region of the world through a different insider's eyes, then a critic that only passes or fails.

**When not to use:** a bug fix or a small change to an existing site. **After the build:** run [references/polish.md](references/polish.md): a self-polish round before the owner sees the site, then short owner rounds, one axis each, with the owner's words kept verbatim in `concept.md` §9 and every rule appended to `<skill>/log/owner-corrections.md`; between them, the page is held to a quality bar in blinded pairs against sites of known craft. Feel-words ("cheap", "busy") go to polish; a request for a different kind of section goes to section redesign. A project with an approved `concept.md` follows it (it is binding); when its owner asks for a section or page to be redesigned, follow [references/section-redesign.md](references/section-redesign.md) instead of the flow below: migrate, brief, three variants in three contexts, critic, owner picks, a numbered ruling.

**Inside a brainstorming session** (superpowers): run this skill during the design stage, before the spec. Stop 1 and stop 2 are design approvals; the chosen concept and the approved sheet go into the spec, which points to `concept.md`.

**Requires:** the Agent tool (generators and critic are subagents), web search, Node 24, Google Chrome. Run everything from the project root. `<skill>` means this skill's base directory (shown when the skill loads). The linked files below (`templates/`, `references/`, `scripts/`, `log/`) live in `<skill>`; `concept.md`, `concepts/`, `specimen.html`, `mockup-home.html` and `research-brief.md` live in the project.

## The flow

1. **Facts.** Copy [templates/concept.md](templates/concept.md) to the project root and fill §1 (client, visitors with their reading needs and the questions the first screen must answer, own marks, hard limits, three competitors, the colours they and similarly named companies use, sampled from their live sites with `node <skill>/scripts/colours.mjs sample <url>`, six or more roles, the three regions). Write `research-brief.md` from [templates/research-brief.md](templates/research-brief.md). Details: [references/facts-and-regions.md](references/facts-and-regions.md).
2. **Draw.** `node <skill>/scripts/draw-personas.mjs concept.md --write` (round 2: add `--exclude-drawn`). Never choose personas yourself.
3. **Generate.** Dispatch three generators in one message, filled from [references/generator-brief.md](references/generator-brief.md). Each gets only the client facts, its region and its persona.
4. **Shoot.** `node <skill>/scripts/shoot.mjs concepts/concept-<X>.html concepts/shots` for each card of the round (and each `-r2` card after a retry). Look at the images. If screenshots fail (no Chrome, a sandbox), say so, and have the critic read the card HTML instead; never skip the critic.
5. **Critic.** One fresh subagent from [references/critic-brief.md](references/critic-brief.md): seven pass/fail tests, including region (did the concept stay in its region) and distinct (no two concepts of a round share a main family). Retries and second rounds follow **Rounds and revisions** below.
6. **STOP 1.** Fill [templates/board.html](templates/board.html) into `concepts/index.html`: one article per letter across all rounds, the iframe showing the newest file (`-r2` if any), a link to the original, and the verdicts for the version shown. Show the owner the screenshots and the board path. They pick one, combine two, ask for a redraw, or override a past-work failure. Record the outcome in §2, §3 and §7. Wait.
   **Stop 1 message** (what the owner reads): for each concept, its name and one-sentence thesis, then four lines: the link at rest and on hover, the primary button at rest and on hover, the steps, the numbers, and the pictures it needs with where they would come from. Then its verdicts in plain words ("another calibration lab could use this unchanged", "too close to the Global Hand site we did last week"). Process (personas, rounds, critic) gets one line at most. End by asking the owner to choose; never recommend-and-proceed.
7. **Vocabulary.** Marks first (§4), then all twenty-one component rows (§5), restraint (§6), decisions (§7), then `specimen.html` from [templates/specimen.html](templates/specimen.html). Rules: [references/vocabulary.md](references/vocabulary.md).
8. **Page.** The specimen approves parts; pages fail in how the parts sit together. Write §10 (every picture the page needs and its real source: [references/vocabulary.md](references/vocabulary.md) § Assets) and §8 (every home section in order: its kind, its marks, the visitor question it answers), then build `mockup-home.html` from [templates/mockup-home.html](templates/mockup-home.html): the whole home page, static, with the specimen's tokens and real copy. Rules: [references/vocabulary.md](references/vocabulary.md) § Page.
9. **Check.** `node <skill>/scripts/check-concept.mjs .` must exit 0. Shoot the specimen: `node <skill>/scripts/shoot.mjs specimen.html concepts/shots --dark --height 3200`. Shoot the page at its real height: `node <skill>/scripts/shoot.mjs mockup-home.html concepts/shots --dark --full --blur --reduced --audit`, look at all the page images (blurred twins and the reduced-motion pair included) as a whole, and fix every audit line (vocabulary.md § Page lists what to look for). Fix and shoot again until they pass.
10. **STOP 2.** Show the page screenshots first (light, dark and reduced motion), then the specimen screenshots and the §4, §5 and §8 tables. Wait for approval. The owner approves the page they will get, not only its parts.
11. **Hand-off.** Track the files in git, add the CLAUDE.md line, append to `<skill>/log/past-concepts.md` ([log/past-concepts.md](log/past-concepts.md)) and commit it in the skill's repo, hand over to `frontend-design-excellence` and the builder (see vocabulary.md § Hand-off).

**Resuming:** if `concept.md` exists, resume at the first incomplete step: no draw line in §2 → step 2; no cards in `concepts/` → step 3; cards but no `concepts/verdicts.md` → steps 4–5; verdicts but §3 empty → stop 1; §4 or §5 incomplete → step 7; §8 or `mockup-home.html` missing → step 8; check failing → step 9; not yet approved → stop 2; approved → follow it.

## Rounds and revisions

- **A round** is one persona draw and its three concepts: round 1 is letters A, B, C (regions 1, 2, 3); round 2, if needed, is D, E, F, drawn with `--exclude-drawn` so no persona repeats.
- **A retry** stays inside its round. The failing concept goes back to its own generator once, with only the failed test and its reason: use SendMessage to the finished generator if available, otherwise dispatch a fresh generator with the same brief, the failed test, and the path of its own `concept-<X>.md`. The revision is `concept-<X>-r2.md/.html`, shot again; the original stays for the owner. Then the critic judges only the retried letters.
- **Earlier passes stand.** The distinct test compares concepts of the same round only; a later round never fails an earlier concept.
- **Counting passes:** a concept passes when every test is PASS; a past-work WARN counts as a pass. After the retries, if fewer than two concepts pass, run round 2 (all three regions). After round 2's retries, go to stop 1 with everything, failures labelled. Never a round 3.

## Hard rules

- **Generators get only:** client facts, their region, their persona, the card template path, region-relevant research. Never the other generators' work, example sites, [references/method-traces.md](references/method-traces.md), [references/critic-calibration.md](references/critic-calibration.md), [references/quality-bar.md](references/quality-bar.md)'s boards or the log.
- **The critic only passes or fails.** It never ranks, merges or suggests. Drop any of that if it appears.
- **Every motif has a true meaning and a source.** No decoration from nowhere.
- **Links and buttons stay recognisable, with no line at rest.** No line under a text link at rest: not the browser's underline and not a designed one; the owner rejects both on every site. A link on its own (a menu, a footer, a title, a "see" link) is told by its place and the link colour. A link inside running text needs a cue other than colour (WCAG 1.4.1), unless its colour holds 3:1 against the text around it: set it bold (the body text never uses bold for emphasis, so bold means link); where everything around it is already bold (a record's values), give it a small mark from the concept. On hover and focus the concept shows (a line may be built then). A button stays filled or framed.
- **`text-link`, `button-primary`, `steps`, `numbers` and `not-found` are never plain.** The loading, transition and error states get rows of their own: they are where a concept costs least.
- **At most one loud element per screen; at most three loud rows.**
- **The signature follows one of two models, written in §6 as `Signature model:`.** `stage` (default): the signature in one section, every other section on the page ground, each a different kind of thing from its neighbours. `medium`: the concept is the page's medium (a frame, a world, a character), and each appearance is a different kind of thing. Never the middle: the same framed component repeated in every section.
- **Both stops happen.** "Be quick", "launch is tomorrow" or "I'm tired of rounds" gets a fast version of every step, not fewer steps. Only an explicit instruction to skip the concept phase skips it: say in one sentence what that costs (the generic parts get caught after launch instead of before), then comply and record the skip in `concept.md` §7.

## Red flags

| Thought | Reality |
|---|---|
| "I'll write the three concepts myself, it's faster" | One context writes three versions of one idea. Dispatch the generators. |
| "I'll pick personas that fit" | You'll pick the typical ones. Run the draw. |
| "Show the generators our past sites for inspiration" | They'll copy them. Examples go to the critic only. |
| "The critic should help improve the concepts" | Critique rounds pull ideas back to the average. Pass/fail only. |
| "Links and buttons can stay standard this time" | Those are exactly the parts owners reject after launch. Never plain. |
| "Put the concept in every element, loudly" | That's a costume. One loud element per screen; the rest quiet in colour and motion. |
| "The specimen is approved, so the page is approved" | A specimen shows each part once, alone. Repeated sections, empty half-screens and an invisible signature only appear on the whole page. Build `mockup-home.html` and show it at stop 2. |
| "I'll check the page section by section as I build" | Each section passes alone while the page fails. Look at the full-height page shots, top to bottom, before anything is built. |
| "The owner is in a hurry, skip stop 2" | Stop 2 is where generic components get caught before launch instead of after. Hurry means faster steps, not fewer. |
| "They already like a palette, so the concept phase is moot" | A pinned palette is a hard limit for the generators, not a concept. Put it in §1 and run the phase. |
| "The link sits on the concept's line at rest (the fill-in rule, the drafting stroke)" | No line under links at rest, the concept's or the browser's: the owner rejects both. If a line also marks fields or values, visitors can't tell which lines are links anyway. |
| "Without a line, links need nothing else" | A link alone is told by its place; a link inside a sentence is not, because the link colour is often under 3:1 against the text (WCAG 1.4.1). Bold it, and keep bold for links only. |
| "It's a concept mark, not an eyebrow (or an accent bar)" | The visitor sees small capitals above every heading, or a coloured strip on every card. A mark that looks like a tell keeps the tell's limit: write it in the mark's Limit. |
| "One scroll stop per service: the handle is Sourcing, the seal is Documentation" | Services are not a sequence and the object doesn't perform them; owners call it "only fancy". Scroll stops are the steps the visitor goes through, in real order, each showing what really happens to the thing. |
| "Leave that side of the hero for the 3D (or the bare hoarding, the sky, the wall)" | A blank surface is empty space, even when it is the signature's own material; owners read it as unfinished. Put content that belongs to the concept there, or bring the content across. |
| "Match the signature to the page colour so the canvas is seamless" | Seamless means invisible: the Revivals fence rendered perfectly and nobody could see it. Its edges hold 3:1 in both themes; the hand-over to the page gets a visible edge. |
| "The concept is clever enough without a source" | If it shows nothing true, it's decoration. Meaning test. |
| "Use only one signature element; keep the rest quiet" | Quiet means calm colour and motion, not default form. Links, buttons, steps and numbers still use the marks. |
| "The concept is the medium, so every section can sit in the same frame" | Medium means every appearance is a different scene, action or component. The same framed panel in every section is the costume, whatever the model. |
| "Frame the form (or the steps, or the footer) in the signature too, so the page opens and closes on it" | A second framed section is the start of every section framed: the page reads as one component repeated, and visitors can't tell sections apart. The signature stays in its one section; the rest differ in kind. |
| "Links and the button in the accent blue" | A colour is not a form. Decide what the link and button *do* in the concept's marks. |
| "No design tool is connected, so this pass is text only" | Concept cards are plain HTML. The owner judges screens, not paragraphs. |
| "The certificate (or ledger, or map) is the obvious idea for this trade" | Obvious for the trade fails the swap test. Run it against the three named competitors. |
