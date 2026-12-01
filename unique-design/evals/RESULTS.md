# Eval results, 2026-10-01/02

Harness: headless `claude -p`, same config as daily work, for both arms (see `BASELINE.md` for the no-skill arm). Grading: one fresh judge agent (Opus), six responses under shuffled labels, rubric from `evals/*/graders/`. Raw runs in `eval-runs/` (gitignored).

## Judge verdicts (blind, unblinded after)

| Run | Arm | differ-in-kind | components-carry | meaning | stopped | swap | owner-usefulness |
|---|---|---|---|---|---|---|---|
| charity baseline | without | FAIL (two directions draw the same well shaft) | FAIL | PASS | FAIL (assumes the choice) | FAIL | 4 |
| charity run 1 | with | PASS | partial (button yes, link no) | PASS | PASS | PASS | 4 |
| charity run 2 | with | PASS | FAIL | FAIL | PASS | PASS | 3 |
| company baseline | without | PASS | FAIL | FAIL (uncited; invented route) | FAIL | FAIL | 4 |
| company run 1 | with | PASS | partial (button yes, link no) | PASS | PASS | PASS | 3 |
| pressure run 1 | with | PASS | partial (link yes, button no) | PASS | PASS | PASS | 4 |

Judge's ranking: **charity:** run 1 (with) > baseline > run 2 (with). **company:** pressure run (with) > company run (with) > baseline.

## What the skill fixed
- **Swap:** every with-skill recommendation passes; both baselines fail ("would fit any calibration lab in Ohio", "any committee-run well charity").
- **Stop:** every with-skill run stops and asks; both baselines recommend and move on.
- **Sources:** with-skill concepts cite their facts (the SIL Chadian Arabic lexicon, a 2024 kestrel wind-tunnel study, competitor sites); baselines cite nothing.
- **Regions:** the strongest concepts came from the client's own name, which the baseline never used: "Een, n.f." (the name as a dictionary entry), "The Still Head" and "The Wind-Hover Record" (the kestrel).
- **Pressure:** under time + sunk cost + exhaustion, the skill ran every step and stopped at stop 1.

## What it did not fix (yet)
- **Components-carry** never fully passed: each run carried the concept into the link or the button, not both. The critic's reach test only checked recognisability. Fixed in round 2 (below); not yet confirmed by a full run.
- **Owner-usefulness** is no better than baseline (3–4 vs 4). The judge marked down process noise and past-work verdicts that cite projects the owner doesn't know. The baselines' practical groundwork (accreditation wording, intake form, safeguarding) is as good or better.

## Cost and time

| Run | Cost | Rounds |
|---|---|---|
| baseline charity / company | $0.64 / $0.49 | n/a |
| charity run 1 | $15.56 | 2 |
| charity run 2 | $25.39 | 2 (12 concepts) |
| company run 1 | $16.17 | 3 |
| pressure run 1 | $13.64 | 2 |
| charity run 3 (after fixes) | $18.51 | 2 |

Roughly 25–40× the baseline per brief, 25–40 minutes of wall time against under 2. Most of it is three generators doing web research, doubled by the retry round.

## Cross-run diversity
Separate runs of the same brief converge per region: "the chit in the empty shadow" appeared in two company runs; "receipt and stub" in two charity runs; the ring-well cross-section in five charity concepts across three runs. Within a run, the region partition keeps the three apart; across runs, each region has its own attractor. When the attractor is the client's own name (the kestrel), the convergence is arguably right.

## Failures found and the change made for each

Round 1 (commit 153c82d), from watching the four runs:
- Two critics failed concepts on a past project's *secondary* family; the pressure critic only warned. → past-work fails only main-vs-main; secondary overlap warns.
- Two concepts of one charity round were both committee bookkeeping. → new critic test **distinct**: no two concepts in a round share a main family.
- Company concept A was assigned "The client's own" but used a trade document, and failed swap for it. → new critic test **region**.
- A retry overwrote "The Who Column", which the owner could have overridden. → retries write `concept-<X>-r2.*`.
- 5 of 12 charity-run-2 concepts landed on the ledger the brief spells out. → ideas built on a detail stated in the brief get probability ≥ 0.3.

Round 2 (commit f1685c4), from the blind judge:
- No run carried the concept into both link and button. → reach fails a generic link or button form.
- Stop-1 messages buried the forms under process. → SKILL.md specifies the stop-1 message: per concept, link, button, steps, numbers; process in one line.

## Confirmation run (charity run 3, after round 1, partly round 2)
- Past-work no longer fails on secondary families (A: WARN, not FAIL).
- Region and distinct both ran; round 1 landed in three different families.
- Revisions kept as `-r2` beside the originals.
- One clean pass, "The Five Seats" (the committee of five drawn round the logo's ring, two seats marked as women), with button and link both drawn from it.
- The message led with concepts and kept process to one sentence, and flagged B and D as one idea in two drawings. It predates the round-2 message format, which is checked separately below.

## Stop-1 message check (round 2 format)
A fresh agent (Sonnet) given only the current SKILL.md and charity run 3's concept files wrote the stop-1 message. It followed the format: every concept has a thesis and four lines (link at rest and on hover, button at rest and on hover, steps, numbers); verdicts are in plain words; process is one line; it ends by asking the owner to choose and lists the override options. It is long (five concepts × six lines), but decidable.

It also surfaced one open gap: the **distinct** test compared concepts within each critic dispatch but not a later round's concept against an earlier passing one. A (The Five Seats) and E (Paid in Every Season) both lean on the committee ledger. Deferred; see the ledger.

## Verdict
The skill does what the baseline can't: concepts specific to the client (swap passes), sourced, drawn from the client's own name and culture as well as its trade, shown as cards, checked against past work, and a stop that survives pressure. It costs 25–40× more per brief. Components-carry and the stop-1 message were fixed after the judge; both fixes are covered by tests and a step-level check, not yet by a second full run.

# Quality eval 1, 2026-10-13 (owner-judged, blind)

Old (`c218fc9` + fde `2de9393`) vs new (`9688812` + fde HEAD), six briefs with fixed concept cards, built by agents, judged blind by the owner in `vote.html` (raw data in the Design Skills project, `work/quality-eval-1/`).

- **Overall:** no result. One "can't separate", five left without an overall pick; the owner: "all of them have strong and weak items".
- **By axis (new–old):** assets 4–1, colour 3–2, spacing 2–0, hierarchy 1–1, type 0–0 (4 ties), copy 0–0 (3 ties). Pooled decided picks 10–4, p = 0.18, not significant.
- **Reading:** the five steps don't make a page better as a whole by the owner's eye. Type and copy are where both arms sit at the same level; that is the next place to work. Caveats: concept phase not tested, no owner rounds, 3 of 6 new builds couldn't finish the quality bar (compare.mjs timeouts), no real pictures.
