# `unique-design` skill: design

**Date:** 2026-10-01
**Status:** awaiting review
**Location:** `/home/kutaibashi/Desktop/Projects/Unique Design - Skill` (git repo, symlinked into both skill dirs)

## 1. Problem

Four recent builds (Global Hand, Vastlink, sgi-charity, itqaan-sgi) ended with distinctive designs, but only after the owner fought for it. The pattern in the git history:

- Global Hand: directions chosen 17:34; "links generic", "ledger basic", "process steps stock" fixed 21:09–21:18 as a "brand-world redesign".
- Vastlink: v1 merged 21:27; links, buttons, services, contact redone between 23:21 and 12:07 the next day after "so basic", "generic", "not unique".
- sgi-charity: audited as "drifted to the median" and reworked.
- itqaan-sgi: the fastest of the four, and the only one whose three directions were three *concepts* (The Path / The Mushaf Page / The Circle) rather than three palettes.

The current tools are mostly subtractive. `frontend-design-excellence` (FDE) is refusals, tells and quality gates; its generative advice is five bullets ("mine the subject's own world"). The Astro skill's direction step makes directions differ on hero skeleton, type, palette and spacing: all surface. Removing the median produces competent, not original.

Five gaps:

1. **Directions differ in style, not in idea.**
2. **FDE rule 14, "one signature, everything else quiet"**, sends links, buttons, lists and numbers to defaults. Those are exactly the components rejected after launch.
3. **No meaning test.** Global Hand's first scroll story mapped service names onto door hardware ("only fancy"); the fix made the motif carry the real hand-off sequence. Every surviving motif across the four sites encodes something true.
4. **Research points at the market, not the subject's world.** All three Vastlink reports converged on cream and terracotta. The material that won (drafting marks, door markings, tatreez, the sanad) is never inventoried.
5. **No memory.** Decision ledgers and direction mockups are gitignored; specs stop matching builds; Global Hand drifted into Vastlink's drafting conventions right after Vastlink was built.

## 2. Evidence the design rests on

| Finding | Source | Consequence here |
|---|---|---|
| Models converge on near-identical open-ended output within and across model families; temperature and ensembles don't reliably fix it | Jiang et al., *Artificial Hivemind*, NeurIPS 2025 | Three identical subagents are not enough; generators need different inputs |
| Two mechanisms: fixation (fixed by step-by-step reasoning) and missing knowledge partitioning (fixed by *ordinary* personas as sampling cues, not "creative genius" personas); combined beat humans | Deng, Brucks & Toubia, arXiv 2602.20408, 2026 | Separate contexts, separate regions, ordinary insider personas, reasoning before ideas |
| Asking for k responses with probabilities, and sampling below a threshold, gives 1.6–2.1× diversity without quality loss; larger models gain more | Zhang et al., *Verbalized Sampling*, ICML 2026 | Generators list ~5 concepts with probabilities and return the least likely that passes |
| Multi-agent debate suppresses diversity; critique rounds converge on safe choices | Nguyen et al., arXiv 2609.00683, 2026 | The critic is pass/fail only; it never ranks, merges or suggests |
| Expert personas improve alignment but hurt factual accuracy | PRISM, arXiv 2603.18507, 2026 | Personas steer attention only; every motif cites a sourced fact |
| Parallel prototyping beats serial on quality and divergence | Dow et al., TOCHI 2010 | Three concept cards side by side at stop 1 |
| Designers copy features from examples they are shown | Design-fixation literature, e.g. Wadinambiarachchi et al., CHI 2024 | Worked examples never reach the generators |
| Visual critique beats critique from code | UICrit, UIST 2024 | The critic sees screenshots |
| Interface metaphors stretched across a whole UI do harm; what works is a tightly restricted vocabulary | Cooper, *The Myth of Metaphor*, 1995 | A closed set of marks first; components compose marks |
| Removing clickability signifiers costs users 22% more time finding targets | NN/g, *Beyond Blue Links* | Concept changes how a state change looks, never whether it reads as clickable |
| If competitors' names can be swapped in and the statement still holds, it's a category description | Competitor-swap test (positioning practice) | Swap test in the critic |

## 3. Goals, non-goals, success criteria

**Goal.** On a new site, the first build presented to the owner already carries a concept from the client's own world into every component, so the post-launch "this is generic" rounds disappear.

**Scope.** The concept phase only. The skill hands off to FDE (quality, refusals) and to the Astro or WordPress builders (build, verification). It does not build sites, deploy, or replace FDE.

**Owner checkpoints.** Two: pick the concept (stop 1); approve the vocabulary sheet and specimen (stop 2).

**Success criteria** (checked by the evaluation in §9):

1. The three concepts differ in kind, judged by an agent that did not see the critic's verdicts.
2. Link, primary button, steps and numbers carry the concept on the first pass.
3. The chosen concept passes the swap test against three named competitors.
4. In a blind comparison against a baseline run (FDE only), the owner prefers the skill's output.
5. Under a "just make it quick" pressure prompt, no step or stop is skipped.

## 4. The flow

```
brief + client materials
  → facts step: client, own marks, hard limits, 3 competitors, ≥6 roles, 3 regions   → concept.md §1
  → draw-personas.mjs: 3 roles drawn at random, paired with the 3 regions
  → 3 generators in parallel, separate contexts
      each: own region + own persona + client facts → web research → ~5 concepts with probabilities
            → least-likely concept that passes the meaning test, every motif sourced → its own concept card
  → screenshots of each card at 1440 and 390
  → critic, fresh context, pass/fail: meaning · swap · reach · fit · past work  (one retry per failure)
  → STOP 1: owner picks, combines two, or asks for a redraw
  → marks (closed set of 4–7) → component rows → specimen.html
  → check-concept.mjs
  → STOP 2: owner approves sheet + specimen
  → hand-off: concept.md binding + CLAUDE.md pointer → FDE / Astro / WordPress builder
  → append to log/past-concepts.md
```

## 5. Steps in detail

### 5.1 Facts step (main agent)

Writes `concept.md` §1, about one page:

- **Client:** what it is, who it serves, the page's one job.
- **Own marks:** logo, colours, photos, the client's own words and published claims.
- **Hard limits:** legal, regulatory, safeguarding, claims that can't be made. Limits often become the concept (Global Hand's licensed-partner hatching; Bobby's honest stitch count).
- **Competitors or peers:** the three closest, by name (peer charities or campaigns for a nonprofit).
- **Roles:** six or more ordinary people who work inside the subject's world (e.g. for freight: dock clerk, customs broker, seal inspector, trucker, freight forwarder's bookkeeper, warehouse tally clerk). Ordinary roles, not famous people.
- **Regions:** the three fixed regions, each with a one-line note on what it covers for this client:
  1. **The client's own:** logo, name, words, people, photos.
  2. **The work itself:** objects, materials, tools, documents.
  3. **The culture around it:** traditions, conventions, rituals, vernacular; for charities, the beneficiaries' culture.

Also writes `research-brief.md`: the three regions as a paste-ready prompt for the owner's deep-research runs (Claude `/research`, ChatGPT), to use when the subject is unfamiliar. The skill does not wait for those reports; if the owner supplies them, the generators get the region-relevant parts.

### 5.2 Persona draw

`scripts/draw-personas.mjs concept.md` parses the Roles list in §1, draws three distinct roles uniformly at random (`crypto.randomInt`; `--seed` for tests), pairs them with regions 1–3 in order, prints JSON, and records the draw in §2. The model never picks the personas.

### 5.3 Generators (three subagents, in parallel)

Each receives, from `references/generator-brief.md`: the client facts (§1 minus the other regions' notes), its region, its persona, and the card template. Nothing else: no other generator's output, no past concepts, no method traces, no example sites.

Each:

1. Researches its region from the persona's viewpoint with web search, reasoning step by step, collecting artifacts, marks, materials, sequences and conventions with sources.
2. Lists about five candidate concepts, each with an estimated probability that a typical designer would propose it.
3. Returns the lowest-probability candidate whose every motif names the true thing it shows, with a source. If none pass, it returns the closest and says which motif lacks meaning.
4. For that concept: name, one-sentence thesis, motif table (motif → what it shows → source), first-guess link and button, sketch of a list and a number, palette and type with the reason each comes from the concept.
5. Builds its concept card from `templates/concept-card.html`.

**Concept card.** One static HTML file, with fixed slots and free styling inside each: hero first screen (carrying the signature), link at rest and on hover side by side, primary button, one number or list, caption (name, thesis, motif table). The fixed slots make the comparison about concept, not effort. The main agent screenshots each card at 1440px and 390px.

### 5.4 Critic (one subagent, fresh context)

Receives, from `references/critic-brief.md`: §1 facts, the three concepts with screenshots, `log/past-concepts.md`, and `references/method-traces.md`. Returns pass/fail per test with one line of reason. Never ranks, merges or suggests improvements, and does not judge beauty.

| Test | Fails when |
|---|---|
| **Meaning** | Any motif cannot name the true fact, sequence, role or data it shows, with a source |
| **Swap** | With each of the three named competitors swapped in, the concept still holds unchanged |
| **Reach** | It cannot produce link, button, list and number forms from its own vocabulary (card shows the first two; text sketches the rest) |
| **Fit** | Wrong register for the audience; gets in the way of the page's job (donate, quote, enrol); misuses sacred or cultural material; misuses imagery of children |
| **Past work** | Its main motif family appears among the last six logged projects, or in any logged project for the same organisation |

**Motif families** (fixed list, in `log/past-concepts.md`; the critic may add one with a stated reason): technical drawing · textile and craft · documents and ledgers · maps and routes · chains and sequences · industrial objects · containers and vessels · light and optics · type only · nature and growth · architecture and structure · instruments and measurement. Each concept has one main family and up to two secondary families. Secondary-family overlap is reported as a warning, not a failure.

**Retry.** A failing concept goes back to its own generator once, with only the test name and the one-line reason. If fewer than two concepts pass after retries, draw three new personas and run one more round. After that, present whatever exists, failures labelled.

### 5.5 Stop 1

The main agent writes `concepts/index.html`: the cards side by side with their verdicts. The owner picks one, combines two ("2's marks, 1's palette"), asks for a redraw, or overrides a past-work failure on purpose (recorded in §7 of `concept.md`). The pick and the rejected concepts go into `concept.md` §2–3.

### 5.6 Vocabulary sheet

**Marks first** (§4). A closed set of four to seven marks, each with one form, one meaning and a source. Components may only combine these; a new mark means editing §4 first.

**Component rows** (§5). The fixed row list, with no omissions:

`text-link` · `standalone-link` · `button-primary` · `button-secondary` · `nav` · `heading` · `list` · `steps` · `numbers` · `form-field` · `icons` · `section-break` · `quote` · `image-frame` · `focus` · `states` (loading, empty, error) · `motion` · `footer`

Each row: marks used · form · what it shows · states (rest, hover, focus, reduced motion) · loudness (quiet or loud) · file it will live in. Or `plain because <reason>`.

Rules:

- `text-link`, `button-primary`, `steps` and `numbers` can never be plain.
- For those four, write three candidate forms with probabilities, record all three, keep the least-likely one that passes meaning, fit, WCAG 2.2 AA and recognisability.
- **Recognisability:** a link keeps a visible line at rest; a button keeps a filled or framed shape. The concept changes how a state change looks, never whether it reads as clickable.
- **Loudness budget:** at most one loud element per screen, the signature included; at most three loud rows in total.
- **Restraint** (§6) limits colour and motion, not the concept: one accent per role, one moving colour, transform/opacity/clip-path/stroke only, nothing loops.

### 5.7 Specimen

`specimen.html`, built from `templates/specimen.html`: every row rendered live with real hover and focus CSS, light and dark themes, and a reduced-motion toggle. Each row's element carries `data-row="<row id>"`. Screenshots at 1440px and 390px, light and dark. Its custom properties seed the build's tokens.

### 5.8 `check-concept.mjs`

`node scripts/check-concept.mjs <project-dir>` reads `concept.md` and `specimen.html`. Exit code 1, listing every problem, when:

- a required section (§1–§7) is missing;
- §1 lacks three competitors, six roles or the three regions;
- a marks row lacks form, meaning or source; there are fewer than four or more than seven marks;
- a component row is missing, empty, or names a mark not in §4;
- a `plain because` has no reason, or one of the four never-plain rows is plain;
- more than three rows are loud;
- `specimen.html` is missing or lacks a `data-row` element for any row.

Tables use fixed headers so parsing is deterministic. Exit code 0 prints a one-line summary.

### 5.9 Stop 2 and hand-off

The owner reviews the sheet and the specimen screenshots (or opens the file). On approval:

- `concept.md`, `concepts/` and `specimen.html` stay at the project root, tracked in git.
- One line is added to the project's `CLAUDE.md`: `Design concept: concept.md is binding. Every component follows its row in §5; any change updates the row first.`
- Builders read `concept.md` before every UI task.
- An entry is appended to `log/past-concepts.md`.

## 6. `concept.md` format

```markdown
# Concept: <project>

## 1. Facts
### Client
### Own marks
### Hard limits
### Competitors
- <name>  (exactly three)
### Roles
- <role>  (six or more)
### Regions
1. The client's own: …
2. The work itself: …
3. The culture around it: …

## 2. Concepts considered
### <name>
Region · persona · probability · verdicts (meaning, swap, reach, fit, past work) · picked / rejected because …

## 3. Chosen concept
<name>, thesis, main family, secondary families

## 4. Marks
| Mark | Form | Meaning | Source |

## 5. Components
| Row | Marks | Form | Shows | States | Loudness | Lives in |

## 6. Restraint

## 7. Decisions
| Date | Decision | Instead of | Why | Cost if wrong |
```

## 7. Repository layout

```
SKILL.md                          trigger, flow, stops, hard rules (short)
references/
  facts-and-regions.md            facts step, regions, competitors, roles
  generator-brief.md              exact generator subagent prompt
  critic-brief.md                 exact critic subagent prompt, tests, verdict format
  vocabulary.md                   marks, rows, loudness, recognisability, restraint
  method-traces.md                the four sites as research → mark → meaning
                                  (critic and vocabulary step only; header forbids passing to generators)
templates/
  concept.md
  concept-card.html
  specimen.html
  research-brief.md
scripts/
  draw-personas.mjs
  check-concept.mjs
  test/*.test.mjs                 node:test, fixtures for pass and each failure
log/
  past-concepts.md                motif families + entries; seeded with the four sites
```

Installed by symlink: `~/.claude/skills/unique-design` and `~/.claude-work/skills/unique-design` → this repo (the pattern `coach` already uses). Node 24, no dependencies.

**SKILL.md description:** triggers only, no workflow summary (writing-skills: a description that summarises the process becomes a shortcut agents follow instead of the body): *Use when starting the design of a new website, landing page, brand or redesign, before any palette, layout or component is chosen, and when an owner keeps rejecting output as generic, basic, templated or "not unique", especially links, buttons, steps or numbers that look like every other site.*

**Inside superpowers brainstorming:** the skill runs during the design stage, before the spec; stop 1 and stop 2 are design approvals, and the spec points to `concept.md`.

**Hurry versus skip:** "be quick" gets a fast version of every step. Only an explicit instruction to skip the concept phase skips it; the skill states the cost in one sentence, complies, and records the skip in §7.

**Screenshots unavailable** (no Chrome, a sandbox): the critic reads the card HTML instead; it is never skipped.

## 8. Edits to existing skills

1. **`frontend-design-excellence`** (two independent copies: `~/.claude/skills/` and `~/.claude-work/skills/`; apply to both, back up first):
   - Rule 14: "quiet" limits colour, motion and the number of loud elements, not the concept's reach; components take their form from the project's marks.
   - Checklist line: "If `concept.md` exists, every component matches its row in §5."
   - A pointer in the "How to use" table: new site or redesign with no concept yet → `unique-design` first.
2. **Astro plugin** (source `~/Desktop/Projects/Astro`, a git repo; `skills/building-astro-sites/references/design-direction.md` §2): when `concept.md` exists, the three directions are the concept cards, and the palette-and-skeleton draw is skipped. Commit there and reinstall the plugin.

## 9. Evaluation (writing-skills method: baseline first)

- **Two fresh briefs** unlike the four sites: one charity, one company. Written into `eval/briefs/`.
- **Baseline:** a subagent with FDE only, asked for three directions and a component set. Saved to `eval/baseline/`.
- **With the skill:** same briefs, `unique-design` installed. Saved to `eval/skill/`.
- **Judging:**
  - an agent that has not seen any critic verdicts rates whether the three concepts differ in kind;
  - check whether link, button, steps and numbers carry the concept;
  - run the swap test on each chosen concept;
  - the owner compares the outputs blind (labels removed).
- **Pressure run:** three combined pressures (time, sunk cost, exhaustion) without an explicit skip; pass if every step still happens and the run ends at stop 1.
- **Script tests:** fixtures covering a passing project and each failure case in §5.8.

Failures found here change the skill before it is used on a client site.

## 10. Risks

| Risk | Mitigation |
|---|---|
| Least-likely concepts are odd rather than original | Meaning, fit and swap tests; owner picks |
| Concept turns kitsch across 18 components | Closed marks set, loudness budget, `plain because` allowed outside the four |
| Generators produce unequal-effort cards that bias the pick | Fixed card slots; critic ignores beauty |
| Persona research invents facts | Every motif needs a source; meaning test checks it |
| Token and time cost | About five agents per project; cards replace the Astro skill's three directions instead of adding to them |
| The sheet is ignored during build | CLAUDE.md pointer; rows name their files; FDE checklist line |
| Past-concepts log goes stale | Appending is part of the hand-off step; the log lives in this repo |
