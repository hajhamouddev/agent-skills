# Polish: rounds after the build

The concept phase approves a page before it is built. Polish starts when the build works end to end: every page exists, the copy is real, the check passes. Sites that read as finished got there through many short rounds in which an owner looked at the real thing, said what was wrong in their own words, and the reason was kept. This file is that loop, made cheap enough to run many times.

## Contents
- Which path: polish or section redesign
- Round 0: the self-polish before the owner sees it
- An owner round, step by step
- The log: §9, code comments and the cross-project file
- When to stop

## Which path

| The owner says… | Path |
|---|---|
| how a built part *feels*: "cheap", "busy", "flat", "not premium", "something's off", "too much" | **polish** (this file) |
| that a section should be a different kind of thing, do a different job, or move | **section redesign**: [section-redesign.md](section-redesign.md) |
| that the whole idea is wrong | back to the concept phase |

If you can't tell which, ask one question that names the elements you think they mean. Never answer a feel-word with a section redesign: it costs half an hour and a critic for what is usually an edge, a spacing or a contrast.

Polish needs no `concept.md`. Where the site has none, keep the §9 table below in `corrections.md` at the project root.

## Round 0

Before the owner sees the built site, run one self-polish round. Every item is measured, marked pass, fail or n/a, and fixed when it fails:

| Axis | Check | Fails when |
|---|---|---|
| edges | every panel, card and band against what is behind it | its fill is under 1.1:1 against the ground **and** its border under 3:1: a box nobody can see is a generic card. Make the edge hold 3:1 or remove the box |
| alignment | the start edges of text blocks on each screen at 1440 and 390 | more than two start edges on one screen without a reason in §7 |
| type | headings that wrap | a two-line heading with one short line (set `text-wrap: balance`, or rewrite), a widow in body text |
| motion | `node <skill>/scripts/motion.mjs <page> <out> --hover "<primary button>,<a text link>" --focus "<a text link>"` at 1440, then `--width 390 --focus "<a text link>"` (phones have no hover); read the stop sheets and every strip | any ✗ line (a loop or a run past 5 s without a reason and a pause control, control transitions over 300 ms or easing in without a reason, layout properties, `transition: all`, a script drawing while idle, anything still moving under reduced motion), or a strip where the change is hard to see, jumps, or overshoots on a control |
| dark | the signature and every line-only part | an outline or rule under 3:1 against the dark ground |
| first screen | at 390 and 1440 | the primary action isn't on it or one short scroll away; the §1 questions aren't answered |
| audit | `node <skill>/scripts/shoot.mjs <page> <out> --dark --full --blur --reduced --audit` | any finding |

**Motion is never passed from stills or the source alone.** A full-page screenshot can't show a pinned scroll scene, and CSS can't show how a curve feels: `motion.mjs` writes the stop sheet (the page as a visitor scrolls it, one frame every half screen) and a slow-motion strip per hovered or focused element (frames 25 ms apart in animation time). Look at them before marking motion pass. Motion that is the concept (a character breathing, a slow drift the story needs) may stay: mark the element `data-motion-reason="<why>"` (a page-level canvas: `<meta name="motion-reason">`), record the decision in §7, and give the page a pause button marked `data-motion-pause`, because WCAG 2.2.2 requires one for anything that moves by itself for more than 5 s beside other content, and reduced motion alone doesn't satisfy it. Never delete a guard, a media query or a reason to make the tool pass: fix the motion or write the reason. In a motion round, show the owner the strips beside the variants, and give them the live `?v=` links to feel it.

Record each fail and its fix as a §9 row with Owner said `"round 0 (self)"`. Then hold the page to the bar: [quality-bar.md](quality-bar.md) puts it beside two sites of known craft in blinded pairs and turns each axis it loses into a round. Then show the owner the page.

## An owner round

**One axis per round.** Axes, in the order that usually pays most: edges and surfaces, alignment and spacing, type detail, colour and contrast, density (too much / too empty), motion and timing, copy. A round can cover one section or one axis across the page, never everything at once.

1. **Name the scope** back to the owner in one sentence before making anything: the axis and the elements ("the story cards' edges and surface", not "the design").
2. **Translate the words into measurements.** For each feel-word, write observation and impact: "the card fill is 1.05:1 against the sage, so it reads as a default UI box (cheap)". Shoot the current state first; these shots are the "before".
3. **Make two or three variants in the real page**, switchable with `?v=a`, `?v=b`, `?v=c`, and a small switcher that appears only when `?v` is set. Same content and position; the variants differ on the round's axis only, and each is built from §4's marks. Parallel variants beat one revision at a time: owners judge by comparing.
4. **Shoot each variant** (1440 and 390, light and dark; a motion round also runs `motion.mjs` on each variant and shows its strips) and show them side by side with the before.
5. **The owner reacts.** Record their words **verbatim**, in quotation marks, in §9: one row for the variant they chose and one per variant they rejected with a reason. Their words are the record; your paraphrase is not.
6. **Fix the rule, not the last complaint.** Write what the decision teaches in the Rule column, stated so it applies beyond this element ("a panel holds 3:1 at its edge or doesn't exist"). Find every other place on the site the rule applies, change those too, and list them in Changed to.
7. **Clean up and mark the code.** Delete the unchosen variants. Next to the code that changed, leave one comment pointing at the row: `/* §9 #4: "the cards feel a bit cheap" */`. A later edit that would undo it meets the owner's words first.
8. **Re-shoot with `--audit`** and confirm the round's fail is gone and nothing else broke.

A round should take minutes: no subagents, no critic, no migration.

## The log

- **§9 Corrections** in `concept.md` (or `corrections.md`): `| # | Date | Axis | Element | Shown | Owner said | Changed to | Rule |`. The check fails a row without a quoted Owner said, a Rule, or a Changed to.
- **The cross-project file** `<skill>/log/owner-corrections.md`: after each round, append every Rule with the project, date and the owner's quote, and commit it in the skill's repo. When the same rule appears on a second project, propose it to the owner as a change to this skill; that is how the no-line-under-links rule came about.

## When to stop

Stop when a round ends with no rejected variant, or the owner says ship. A run of rounds that keep reversing each other means the axis is wrong: say so and ask which part still feels off.
