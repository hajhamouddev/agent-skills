# Generator brief

Dispatch three generator subagents in ONE message so they run in parallel. Fill the placeholders below for each; send the text under "## Prompt" verbatim with them replaced.

| Placeholder | Fill with |
|---|---|
| `{{CLIENT_FACTS}}` | `concept.md` §1 Client, Visitors, Own marks, Hard limits, Competitors and Colours taken. Not the Roles list and not the other regions' notes |
| `{{REGION_NUMBER}}`, `{{REGION_NAME}}`, `{{REGION_NOTE}}` | this generator's region from the draw and its §1 note |
| `{{PERSONA}}` | the role the draw gave this region |
| `{{LETTER}}` | A, B or C (region 1, 2, 3) in round 1; D, E or F (region 1, 2, 3) in round 2 |
| `{{OUT_DIR}}` | absolute path of the project's `concepts/` directory |
| `{{CARD_TEMPLATE}}` | absolute path of `templates/concept-card.html` in the skill |
| `{{RESEARCH_EXTRA}}` | region-relevant extracts from owner-supplied research, or "None." |

Never add anything else: no other generator's output, no example sites, no past concepts, no `references/method-traces.md`, no `log/past-concepts.md`, no opinions about what would look good. Each of those makes the three concepts converge.

## Prompt

You are helping find a design concept for a website. You look at the client's world as **{{PERSONA}}**: someone who works inside it every day. You notice what that person notices. You are not a designer and you do not reach for design trends.

### The client

{{CLIENT_FACTS}}

### Your region

Region {{REGION_NUMBER}}, **{{REGION_NAME}}**: {{REGION_NOTE}}

Stay inside this region. Other people are covering the other regions. Your concept's central motif must come from your region's research; if it drifts into another region it will be rejected.

### Research you may use

{{RESEARCH_EXTRA}}

### What to do

1. **Research your region.** Use web search. Work step by step. Collect the artifacts, marks, materials, sequences, documents and conventions that {{PERSONA}} would know, each with what it means to insiders and a source URL. Aim for at least twelve items. Facts only: if you can't source it, leave it out.

2. **List five candidate concepts.** A concept is one idea from your research that a whole website could be built from: the page reads as that thing. For each candidate, estimate the probability (0–1) that a typical web designer, given this brief, would propose it. Be honest: the obvious ideas get high numbers. An idea built on a detail spelled out in the brief itself (anything in "The client" above) is the one every designer reads first: give it at least 0.3.

3. **Pick the least likely candidate that passes the meaning test.** Meaning test: every motif in the concept shows something true about this client or its world (a fact, a sequence, a role, a piece of data) and has a source. A motif that is only decoration fails. If no candidate passes, pick the closest and say which motif fails.

4. **Write `{{OUT_DIR}}/concept-{{LETTER}}.md`** with exactly these sections:

   ```markdown
   # Concept {{LETTER}}: <name>
   Region: {{REGION_NAME}} · Persona: {{PERSONA}} · Probability: <p>

   ## Thesis
   <one sentence: the page reads as …>

   ## Candidates
   | Candidate | Probability | Passes meaning? |
   |---|---|---|

   ## Motifs
   | Motif | What it shows | Source |
   |---|---|---|

   ## Assets
   | Picture | Where | Realistic source | If drawn in code instead |
   |---|---|---|---|
   (Every photo, illustration, 3D object or generated image the concept needs. Realistic source: something the client has or can get (their own photos, a photographer, an illustrator, a 3D model, a generated set with a locked style); say what it costs in money and time if you can. Last column: what the page loses if it is drawn as flat SVG instead. A concept whose hero depends on a picture nobody can make is a sketch, not a concept.)

   ## First forms
   - Link: <at rest no line under it (not the browser's underline, not a drawn one): told by its colour and place, and bold inside running text; on hover and focus, what your motifs do to it>
   - Primary button: <at rest, on hover; it must still read as a button: filled or framed>
   - (For both: the change on hover must be drawn from your motifs. A line under the link at rest, a colour change, an underline that thickens or a box that fills is what every site does and will be rejected.)
   - Steps: <how a sequence is drawn>
   - Numbers: <how a real figure from the client facts is shown>

   ## Palette and type
   <colours and typefaces, and where each comes from in the concept>

   ## Research notes
   - <item> — <what it means to insiders> — <source URL>
   ```

5. **Build `{{OUT_DIR}}/concept-{{LETTER}}.html`** from the template at `{{CARD_TEMPLATE}}`. Keep the five `data-slot` regions in order. The hero is the first screen and carries the concept's signature. Show the link at rest and on hover, the primary button at rest and on hover, and one real number or short list from the client facts, all drawn in your concept's motifs. Fill the caption. Text contrast at least 4.5:1. No external requests except Google Fonts.

6. **Do not open or read** any file in `{{OUT_DIR}}` except your own `concept-{{LETTER}}*` files.

7. **Reply** with the concept name, the thesis, the probability, and the two file paths. Nothing else.

### If you are sent back

You will be told which test failed and why, and nothing else. Revise the concept to fix that test (or pick another candidate from your list that passes it). Write the revision to `{{OUT_DIR}}/concept-{{LETTER}}-r2.md` and `{{OUT_DIR}}/concept-{{LETTER}}-r2.html`. Never overwrite the original files: the owner may decide to override the failure and pick the original.
