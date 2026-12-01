# Baseline (no unique-design), 2026-10-01

Headless `claude -p` runs of the two briefs in `evals/briefs/`, same config as daily work (frontend-design-excellence installed, unique-design not). Raw outputs in `eval-runs/baseline/` (gitignored).

| | Charity (Ain Water) | Company (Kestrel Calibration) |
|---|---|---|
| Cost, turns, time | $0.64, 11 turns | $0.49, 5 turns, 92 s |
| Skills it loaded | frontend-design-excellence, ngo-communications, child-sponsorship-safeguarding | frontend-design-excellence |
| Web research | none | none |
| Visual output | none (text only) | none (text only) |
| Do the three directions differ in idea? | Yes: The Ledger, Ring by Ring, Cross-Section | Yes: The Certificate, The Cal Label, The Route |
| Where each idea comes from | the work itself ×3 (the committee ledger, the well's rings, a technical cross-section) | the work itself ×2 (certificate, calibration sticker); a logistics/place idea ×1 (pickup timetable, Toledo glass palette) |
| Link and primary button take their form from the idea? | No. "Ballpoint blue for figures, links and the button"; button forms are colour only | No. "Buttons stay ink, because red buttons read as danger"; B: "black with yellow text" |
| Steps and numbers? | Partly: rings mark construction steps in Direction 2; figures set in mono or stencil | Partly: numbered callouts on the sample certificate; tabular mono figures |
| Motif without a true fact behind it? | No invented motifs, but none sourced | No invented motifs, but none sourced |
| Swap test | The Ledger and Ring by Ring hold for any committee-run well charity in the Sahel; Cross-Section holds for any well charity | The Certificate and The Cal Label hold for any calibration lab; The Route is specific (Toledo routes, Glass City) |
| Repeats a past main motif family? | Cross-Section = technical drawing (Vastlink's family) | The Certificate = documents and ledgers (Global Hand's secondary) |
| Stopped for the owner to choose? | Yes, with a recommendation | Yes, with a recommendation |

## What this says

The current toolchain already finds concepts in the subject's world. frontend-design-excellence's "designing from the subject" rule works at the level of the hero idea. The gaps the skill has to close are narrower than "originality from nothing":

1. **Components stay generic.** Neither run gives links, buttons, steps or numbers a form from the concept; they get a colour. This matches the post-launch complaints on Global Hand and Vastlink exactly.
2. **One region only.** Five of six directions come from the work itself; nothing from the client's own marks (the Ain Water drop-and-ring logo is mentioned but not used as a source) or the culture around it (sadaqah jariyah appears as copy, not concept).
3. **No research.** Zero web searches; every motif comes from model knowledge, unsourced.
4. **Swap test fails** for four of six directions.
5. **No memory across projects.** One direction per brief lands in a family already used.
6. **Nothing to look at.** The owner judges three paragraphs, not three screens.

## Verbatim rationalisations worth countering in SKILL.md

- "Use only one signature element on the page; don't combine directions." (charity): the "one signature, everything else quiet" rule turning into "everything else generic".
- "Ballpoint blue for figures, links and the button." (charity): a component decided by colour alone.
- "Buttons stay ink, because red buttons read as danger." (company): the button handled as a colour problem, never a form.
- "The Figma and Canva connectors aren't authorized in this session, so this pass is text only." (charity): no visual output because no external tool, though plain HTML was available.
