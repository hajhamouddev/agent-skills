# Redesigning a section

For a live or built site with an approved `concept.md`, when the owner asks for one section (or one page) to be redesigned: "looks basic", "like a template", "make it unique and helpful". The concept stays binding; the section's form inside it is what changes.

## 1. Migrate first
A `concept.md` approved before this version of the skill lacks parts the check needs. Before any variant, bring it up to date from what is live, without changing any approved decision:
- §4: add the Limit column (where each mark may appear, and never; tell limits in vocabulary.md § When a mark looks like a tell).
- §6: add `Signature mark:` and `Signature contrast:` (measure the live signature's weakest edge; under 3:1 is a finding to raise with the owner, not to hide).
- §8 and `mockup-home.html`: the live home page as it is, section by section.
Run `node <skill>/scripts/check-concept.mjs .` until it exits 0. Record "migrated to the current skill" in §7.

## 2. The brief
Copy [templates/section-brief.md](../templates/section-brief.md) to `design/sections/<section>-BRIEF.md` and fill it: the owner's words verbatim, the binding concept rows, the section's neighbours above and below (their Kind from §8), the visitor questions it must answer, the facts and approved copy it may use, and the past sites it must not drift toward. For that last part, read `<skill>/log/past-concepts.md` and name the last three projects' main families and page shapes.

## 3. Three variants, three contexts
Dispatch three subagents in one message. Each gets only the brief and one of these starting points, so the three differ by construction:
- **A: from the concept's marks:** a form built from §4 marks the section doesn't use yet.
- **B: from the visitor's question:** the shape that answers the brief's first question fastest.
- **C: from the client's own material:** a real document, object or fact of the client turned into the section's form.
Each writes `design/sections/<section>-<a|b|c>.html`: the section in place, with the section above and below it from `mockup-home.html`, real copy, the site's tokens. Each shoots it with `node <skill>/scripts/shoot.mjs <file> design/sections --dark --full --blur` and looks at all eight images before replying. Variants never see each other or the log.

## 4. Critic
One fresh subagent judges each variant pass/fail, one line each, never ranking or suggesting:
- **meaning:** every mark shows a true fact; no new claims, figures, people or properties.
- **swap:** it would not hold unchanged for the three competitors in §1.
- **past-work:** its main form doesn't repeat a main family or page shape of the last three logged projects (WARN on a secondary match).
- **page:** a different kind from both neighbours; the signature still in one section; no dead space; legible in the blurred shots.
- **limits:** every mark within its §4 Limit.
Write the verdicts to `design/sections/<section>-verdicts.md`. A failing variant goes back to its own subagent once, with only the failed test and its reason, and comes back as `<section>-<letter>-r2.html`; the critic judges only the retry. The owner sees every variant, failures labelled.

## 5. Owner picks
Show the owner each variant's 1440 and 390 screenshots, one line on what it is and which visitor question it answers, and its verdicts in plain words. They pick, combine or ask again. Wait.

## 6. Record, then build
Write the choice as the next numbered Ruling in §7 (decision, instead of, why, cost if wrong). Update the §5 rows it changes, its §8 row, and `mockup-home.html`. The check must exit 0. Then build it, review the full page at 390 and 1440 in light and dark against the mockup, and show the owner the built page before anything is deployed.
