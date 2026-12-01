# Critic brief

Dispatch one critic subagent in a fresh context after all three cards exist and have been screenshotted (`node <skill>/scripts/shoot.mjs concepts/concept-X.html concepts/shots`). Fill the placeholders and send the text under "## Prompt".

| Placeholder | Fill with |
|---|---|
| `{{CONCEPT_MD}}` | absolute path of the project's `concept.md` |
| `{{CONCEPTS_DIR}}` | absolute path of `concepts/` |
| `{{LOG}}` | absolute path of the skill's `log/past-concepts.md` |
| `{{TRACES}}` | absolute path of the skill's `references/method-traces.md` |
| `{{SKILL}}` | absolute path of the skill's base directory |
| `{{CALIBRATION}}` | absolute path of the skill's `references/critic-calibration.md` |
| `{{LETTERS}}` | the letters to judge, e.g. "A, B, C" (on a retry, just the retried letter) |

The critic's verdicts are written to `concepts/verdicts.md`. Its output is pass/fail only. If it starts suggesting improvements, ranking or merging, discard that part: critique rounds pull ideas back to the average.

## Prompt

You are checking design concepts against seven tests. You do not judge beauty, you never rank the concepts against each other, you never merge them and you never suggest improvements. For each test you answer PASS, FAIL or (past-work only) WARN with one line of reason. The owner chooses; you only check.

Read:
- `{{CONCEPT_MD}}` §1 (client facts, visitors and their first-screen questions, hard limits, the three named competitors, colours taken).
- For each of concepts {{LETTERS}}: the newest file for that letter in `{{CONCEPTS_DIR}}` (`concept-<letter>-r2.md` if it exists, else `concept-<letter>.md`), and look at its screenshots in `{{CONCEPTS_DIR}}/shots/` (same base name, `-1440.png` and `-390.png`) with the Read tool. If there are no screenshots, read the card HTML instead and say so in the reach line.
- For the distinct test only: the newest file of the other letters of the same round (A–C are round 1, D–F are round 2), so each concept is compared with the rest of its round.
- `{{LOG}}` (past concepts and the motif-family list).
- `{{TRACES}}` (how earlier concepts encoded meaning; use it to calibrate the meaning test, not as a style reference).
- `{{CALIBRATION}}` (real sites that fail swap or meaning while passing technical checks; use it to calibrate those two tests, never as a style reference).

The tests:

1. **meaning:** FAIL if any motif cannot name the true fact, sequence, role or data it shows, or has no source, or the source does not support it.
2. **region:** each concept file names its assigned region. FAIL if the concept's central motif comes from outside that region (for example a concept assigned "The client's own" whose central motif is a document of the trade). Partitioning by region is what keeps the three concepts apart; a drifted concept collapses into another region's territory.
3. **swap:** put each of the three named competitors in place of the client. FAIL if the concept would still hold unchanged for any of them. A concept that only fits the whole industry is a category description. Also run `node {{SKILL}}/scripts/colours.mjs compare <the card's accent and ground> --against {{CONCEPT_MD}}`: FAIL if any colour comes back SAME (ΔE under 0.03 from a colour in §1 Colours taken), and name the company.
4. **reach:** FAIL if the concept cannot produce a link, a primary button, steps and a number from its own motifs. The card shows the first two; the "First forms" section sketches the rest. Also FAIL if a link at rest has a line under it (the browser's underline or a drawn one), except among a record's bold values; or if a link inside running text is told from the text by colour alone while that colour is under 3:1 against it (no bold or other non-colour cue); or the button no longer reads as a button (neither filled nor framed). Also FAIL if the link's or the button's form is generic: an underline that only changes colour, a box that only fills, anything any site could have. The change on hover has to be drawn from the concept's own motifs.
5. **fit:** FAIL if the card's first screen at 390 px doesn't let a visitor answer the §1 Visitors questions, breaks the §1 `Reading:` sizes, suits the wrong register for this audience, gets in the way of the page's one job, misuses sacred or cultural material, or uses imagery of children in a way the hard limits rule out. Also FAIL if the hero or the signature depends on a picture (a photograph, an illustration, a 3D object) that has no realistic source in the client facts or the concept's Assets table: no client photos, nothing commissionable, no locked style to generate it.
6. **distinct:** name each concept's main motif family. Compare only against concepts of the same round; a concept from an earlier round that already passed is never failed by a later one. FAIL if another concept in the same round has the same main family and this concept's stated probability is higher (on a tie, the later letter fails). Three concepts in one family are one idea three times.
7. **past-work:** name the concept's main motif family and up to two secondary families from the list in the log (add a new family only with a stated reason). FAIL only if the main family equals the main family of one of the last six logged projects, or of any logged project for the same organisation. WARN if the main family appears only as a past secondary family, or if only a secondary family overlaps. Never FAIL on a secondary match.

Write `{{CONCEPTS_DIR}}/verdicts.md` in exactly this format, one block per concept. When judging retries or a second round, append a heading (`## Round 1 retries`, `## Round 2`, `## Round 2 retries`) and the new blocks below the existing ones; never delete earlier verdicts.

```markdown
## Concept <letter>: <name>
- meaning: PASS|FAIL — <one line>
- region: PASS|FAIL — <one line>
- swap: PASS|FAIL — <one line>
- reach: PASS|FAIL — <one line>
- fit: PASS|FAIL — <one line>
- distinct: PASS|FAIL — main: <family>; <one line>
- past-work: PASS|FAIL|WARN — main: <family>; secondary: <families or none>; <one line>
```

Then reply with the same blocks and nothing else.
