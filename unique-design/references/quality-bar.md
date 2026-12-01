# Quality bar: the built page beside a top site

Round 0 and the owner rounds find what is wrong with the page measured against itself. They don't show how far it is from the best work. This file does that: the built page next to a site of known craft, judged in blinded pairs, for **craft, not look**. It runs after round 0, and whenever the owner says the site isn't "premium" or "top level" yet.

## Contents
- Why it is built this way
- Choose the references
- Make the boards
- The critic (prompt below)
- Reconcile, then the firewall
- What comes out

## Why it is built this way
- **Pairs, not scores.** People and models disagree on absolute ratings; they agree far better when they choose between two (comparative judgement; UI-Bench judges AI-built sites the same way, with one question: which would you be more likely to deliver to a client?).
- **Both orders.** Model judges favour a position. Every board is judged in both orders by fresh critics, and a verdict counts only when both name the same page; otherwise it is a tie.
- **A starting order, not a verdict.** AI judges agree with human designers only modestly on pairwise taste, and designers disagree among themselves. Treat the critics' result as the order in which to try polish rounds; the owner's reaction in those rounds decides.
- **A firewall.** Designers shown an example copy its features, even flawed ones. The reference reaches only the critic. The builder gets the critic's words about what *our* page lacks, never the boards, the reference's address, or anything about its look.

## Choose the references
Two or three references, from the bar below, covering between them the axes in question, chosen so their **subject and look differ** from this project's: a different trade, and a different ground, display face and accent from §6 and `log/past-concepts.md`. A reference that resembles the project invites copying and makes the comparison about look.

The bar (live sites studied for craft, 2026-10; judge their craft, not their failures):

| Site | Sets the bar for | Craft it shows | Its known failures (don't lower our bar to them) |
|---|---|---|---|
| heycubit.com | hierarchy, assets, motion | concept carried into every component and state; a character and motion with one grammar | body text 12–14 px; stock headlines; focus into a hidden panel |
| mahybe.com | assets, colour | the concept as the medium; every state in the concept's own voice; a tuned palette | one pixel face for everything; colour-only inline links; a boot screen before every page |
| pear.no | type, copy | optical-size cuts matched to size bands; specific, self-limiting copy | one section illegible over a stalled film; 10 near-black screens of scroll |
| lusion.co | assets, motion, spacing | one immersive stage inside a calm frame; icon states that say what the click does | keyboard and screen-reader access; virtual scroll |

**A bar is only as high as the reference is on that axis.** A win against a site that is weak on an axis proves nothing, so `compare.mjs` takes `--axes` from the "Sets the bar for" column and reports every other axis as not judged. Choose references so that, together, they cover the axes in question; an axis no reference covers is not judged by this step, and the report says so.

Add a site only after studying it (Design Skills project method), with one line each for its craft and its failures.

## Make the boards
For each reference, at 1440 (and at 390 when phone craft is in question):

```
node <skill>/scripts/compare.mjs <built page or URL> <reference URL> concepts/quality-bar/<ref> --axes <its 'Sets the bar for' axes> --seed <any number>
```

It writes two folders, one per order: `first/` and `swapped/`. Each holds `board-NN.png` (both pages as a visitor sees them, side by side at the same scale, labelled X and Y: our page a frame every half screen, at most `--max-frames`, default 12; the reference the same number of frames spread over its whole length, so each board compares the same point, top, middle or end) and `detail-NN.png` (the middle of each frame's largest text block at 1:1, so type and spacing are judged at their real size; overviews shrink them). Which side is ours is in `.key.json`, one level above both folders.

- **Time.** A long reference takes one to three minutes (it waits up to 4 s per frame for films and images to load). Run it with a 10-minute timeout or in the background; never stop it early or trim its boards by hand.
- **Blank frames.** Reference frames with nothing to judge (a dark scroll scene, a film that didn't load, text faded out) are skipped, and the run says how many. If it warns that the reference has fewer usable frames than our page, look at its boards before trusting the verdicts, or choose another reference from the bar. Our own blank frames stay on the boards: a visitor sees them.
- **Unreachable.** A reference the network can't reach (offline, a VPN, a typo) fails at once with the network error. Choose another reference that covers the same axes; don't judge against a partial capture. Never open the key before both critics have answered, and never give it to them.

## The critic
Two fresh subagents per reference, one for `first/`, one for `swapped/`. Each gets only its own folder and the prompt below; never the key, the project files, the concept, or the other critic's answer.

### Prompt
You are a senior designer judging two websites, X and Y, for craft. Read every image `board-NN.png` in `{{DIR}}` in order with the Read tool: each shows X and Y at the same point of their pages, reduced to fit. Then read every `detail-NN.png`: the same points at their real size, for judging type and spacing (never judge text size from the reduced boards). Look at all of them before you judge anything.

For each axis, pick the side with the stronger craft (X, Y, or tie when you genuinely can't separate them), and in one line say what the **weaker** side lacks, describing the weaker page only. Don't mention, describe or recommend anything from the stronger page: no colours, fonts, motifs, layouts or effects from it. Say what is missing as craft ("headings wrap with one short line", "three left edges on one screen", "the buttons have no visible pressed state", "body copy is generic").

Axes:
- overall: which would you be more likely to deliver to a client?
- type: choice, scale, measure, wrapping, detail
- spacing: rhythm, alignment, edges, density, dead space
- hierarchy: what the eye reads first, second, third on each screen
- assets: images, illustration, icons, 3D: their quality and consistency
- colour: control, contrast, a single meaning per colour
- motion: what the frames show of state and motion (scroll position, hover states, transitions caught mid-way)
- copy: specific, in a voice, says something only this site could say

Write `{{DIR}}/verdicts-{{ORDER}}.md` with exactly this table, one row per axis in this order, and reply with the same table:

| Axis | Pick | Weaker side lacks |
|---|---|---|

## Reconcile, then the firewall
`node <skill>/scripts/compare.mjs --reconcile concepts/quality-bar/<ref>` (reading `first/verdicts-first.md` and `swapped/verdicts-swapped.md`) prints each judged axis as reference stronger, ours stronger or tie (a tie when the two orders disagree), and the rest as not judged, with the critics' words where our page lost.

Then, before anything reaches the builder, read every "lacks" line and strike any word that describes the reference's look (a colour, a motif, a font, a layout, an effect). What remains is a craft gap stated about our page. The builder never sees the boards, the key or the reference's address.

## What comes out
- Each axis where a reference is stronger in both orders becomes a polish round on that axis ([polish.md](polish.md)), with the gap as the round's scope. The owner sees the variants as usual; record in §9 with Owner said `"quality bar (<axis>)"` until the owner reacts.
- What it adds to round 0 is mostly order, not discovery: a critic without a reference finds much the same gaps. The bar says which of them separate the page from top work (fix those first) and where the page already holds its own (spend no rounds there).
- A tie or a win on every judged axis: the page has reached the bar on what boards can show. Say so, and say what boards can't show (live motion feel, interaction, sound).
- Write the reconciled table into §7 as one decision row per reference: date, reference, axes lost, axes tied or won.
