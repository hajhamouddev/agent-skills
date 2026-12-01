# Blind quality eval

The other evals here grade compliance: did a concept pass swap, reach, meaning. This one asks whether a change to the skill makes **better pages**, judged the way an owner judges them: two built pages for the same brief, side by side, which would you rather deliver to a client?

Run it before adopting any change that claims to improve quality (a new reference, a new rule, a tool that steers the build). A change that only tightens compliance doesn't need it.

## Why it is built this way
- **The owner is the judge.** AI judges agree with human designers only near chance to modestly on pairwise taste (TASTE, PerceptUI, Design Crit), and designers disagree with each other (DesignPref: α = 0.25 across 12k pairs, and a majority vote misses individual taste). The skill serves one owner's taste, so the owner's blind votes are the result. AI judges may pre-screen; their agreement with the owner is reported, never substituted.
- **Pairs, blinded, shuffled per pair.** The same design as UI-Bench and Design Arena: one forced question, randomized sides, the whole page seen before the vote.
- **Honest numbers.** Small samples, exact sign test: 8 wins of 10 is not significant (p = 0.11); 9 of 10, or 6 of 6, is. Say "not significant" when it isn't, and report every reason the owner gave.

## Run it
1. **Briefs.** Use the briefs in `evals/*/brief.md` (or the owner's real projects). At least six, so a clean sweep can be significant.
2. **Arms.** For each brief, build the page twice in fresh contexts: arm A with the skill before the change, arm B after (or without and with the skill). Same model, same time budget, the same assets available. Keep each built page's `index.html`.
3. **Anchors (optional).** Add pairs of each arm against a studied reference from `references/quality-bar.md` to see where both sit against top work.
4. **Boards.** Write `pairs.json` (`[{ "name", "A", "B" }]`) and run `node scripts/eval-pairs.mjs pairs.json evals/quality/<run>`. It writes the blinded boards, `.key.json` and `vote.html`.
5. **Vote.** The owner opens `vote.html` and, per pair, writes the strong and weak parts of each side, picks per axis where they have a view, then gives one overall pick (a pick and a few words why), and saves `owner-votes.json`. Nobody opens the key before the votes are saved. Every page has strong and weak parts (the owner, eval 1: "all of them have strong and weak items"); a single forced pick throws that away, so the notes and axes say where each arm is stronger, while the overall pick stays the eval's result. To change the vote page of a run that is already shot, `--vote-page <run>` rewrites it from the boards and key without reshuffling.
6. **AI judges (optional).** Give fresh critics the pair folders with the quality-bar prompt's overall question, collect their picks as `judge-votes.json`.
7. **Score.** `node scripts/eval-pairs.mjs --score evals/quality/<run> owner-votes.json [--judge judge-votes.json]`. Record the line, the per-axis split, the notes by arm, the reasons and the judge agreement in `evals/RESULTS.md`, with the commit of each arm.

## Reading it
- B wins with p < 0.05: adopt the change.
- B wins but not significantly: the change may help; keep it only if the owner's reasons name what it changed, and run more briefs.
- A wins, or the reasons point at something the change broke: revert or fix, then run again.
