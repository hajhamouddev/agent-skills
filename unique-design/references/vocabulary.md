# Vocabulary sheet, specimen, page, stop 2 and hand-off

Runs after the owner picks a concept at stop 1. Everything here is written into `concept.md` §3–§8, `specimen.html` and `mockup-home.html`.

## Contents
- §3 Chosen concept · §4 Marks first (Limit, when a mark looks like a tell) · §5 Component rows (never plain, numbers, galleries, signature models, reads at a glance)
- §6 Restraint (themes) · §7 Decisions · specimen.html
- Page: §8 and mockup-home.html (look at the page, dead space)
- Check · Stop 2 · Hand-off

## §3 Chosen concept
Name, the one-sentence thesis, main motif family and secondary families (from the critic's verdict), and what the owner asked to combine, if anything.

## §4 Marks first
A closed set of **four to seven marks**. Each mark has one form, one meaning, a source from the concept's research, and a **Limit**: where it may appear, and where never. Write them before any component. A component may only combine these marks; if a component seems to need a new one, add it to §4 first and check the count. This is what keeps the concept in every component without turning the page into a costume: a tightly restricted vocabulary, the same few marks recombined, each meaning one thing everywhere.

**When a mark looks like a tell.** A concept explains a mark; it doesn't change how the mark reads. If a mark's form is one of the generic tells, its Limit is the tell's limit, whatever it means:

| If the mark is… | It may | Never |
|---|---|---|
| small tracked capitals (a label, a stamp, a heading strip) | name the value beside it ("FORMED 2026"), one line | introduce a heading, label a form field, title a step, appear in every section |
| a stripe or band along a panel's edge | sit on the signature, once per page | top every card, panel or section |
| a numbered marker (01, 02…) | count a real sequence | number things that have no order |
| a line under text (a rule, a stroke, a fill-in line) | mark links, form fields, and one key value per section | sit under headings, labels and plain text |

Form labels and headings are sentence case in the body face: capitals are harder to scan and read, and design systems written for the public (GOV.UK headings, the US CMS label guidance) set them in sentence case.

Calibrate against `references/method-traces.md` (Vastlink's drafting marks are the clearest example of a closed set), but never copy a mark from it.

## §5 Component rows
All twenty-one rows, in the template's order. For each: the marks it uses (comma-separated, names exactly as in §4), its form, what it shows, its states (rest, hover, focus, reduced motion as they apply), loud or quiet, and the file it will live in. Or `plain because <reason>` with `—` in Marks, Shows and States.

What each row covers:
- `text-link`: links inside running text. `standalone-link`: "read more"-style links on their own line.
- `button-primary`: the page's one job. `button-secondary`: every other action.
- `nav`: the menu and the current-page marker. `heading`: how section headings are set and introduced.
- `list`: bullets and short lists. `steps`: any sequence (how it works, what happens next).
- `numbers`: figures, totals, prices, counts. `form-field`: inputs, labels, errors.
- `icons`, `section-break`, `quote`, `image-frame`, `focus` (the focus ring), `states` (loading, empty, error inside a page), `motion` (the one motion signature), `footer`.
- `not-found`: the 404 and error page. `page-loading`: what shows while the site first loads, if anything does. `page-transition`: what happens between pages. These are the states every site leaves generic and visitors meet when something is slow or broken; they are also where a concept costs least and reads best (an error message in the trade's own words, a loading bar the subject would recognise). A static site with native page loads writes `plain because there is no loader` (or no transition) for the last two; `not-found` always exists and is never plain.

**Never plain:** `text-link`, `button-primary`, `steps`, `numbers`, `not-found`. The first four are the components owners keep rejecting as generic; the fifth is the page every site forgets. For each of the five:
1. Write three candidate forms built from §4 marks, each with a probability that a typical designer would draw it that way.
2. Record all three in §7 (Decisions), with probabilities.
3. Keep the least likely one that passes all four: meaning (it shows something true), fit, WCAG 2.2 AA, and recognisability.

**Numbers.** A figure on its own is a claim; a figure against the alternative the visitor uses now is proof. Prefer, in order: the number set against the named alternative with its steps written out (a send taking 3 s beside email's 35 s and its six steps), the number in the concept's own readout (a counter, a gauge, a ledger line the subject uses), and only then a plain figure. A big-number stat tile is the fallback, recorded in §7 with why nothing better fits. Every number is real and sourced; tuned to look dramatic is still invented.

**A gallery of other people's work.** When the page mostly shows other brands (a studio's or agency's portfolio, a showcase), each piece arrives with its own colours and type, and loud components fight them. Then `text-link` and `button-primary` may keep a neutral shape at rest, as long as their hover and focus state shows a concept mark (the icon turns into the action's sign, the house mark appears), and §7 records the decision. The rows still name their marks; neutral at rest is not `plain because`.

**Recognisability.** The concept changes how a state change looks, never whether the element reads as interactive. No line under a text link at rest: not the browser's underline and not a designed line. The owner rejects both on every site, and owners who were shown a concept line at rest asked for it gone. A link that stands on its own (menus, footers, titles, a «see» link, a card's name) is told by its place and the link colour. A link inside running text must still be told from the words around it without colour (WCAG 1.4.1; NN/g, Guidelines for visualizing links): if the link colour holds 3:1 against the body text, colour is enough together with a hover and focus change; if not (dark text with a dark accent is common), set links in text bold and never use bold for emphasis in body text, so bold means link. Where the surrounding values are bold already (a record, a spec list), give links there a small mark from the concept, the one place a line may stay. On hover and focus the concept shows: a mark appears, or a line is built in the concept's way (pencil inks in, screws post, the section builds). Draw anything that must wrap with `background` gradients and `box-decoration-break: clone`. Write the rest and hover forms in the text-link row of §5. A button keeps a filled or framed shape. Focus is always visible.

**Loudness budget.** At most one loud element per screen, the hero signature included. At most three loud rows in total. Everything else is quiet: present in form, calm in colour and motion. Bobby's message section dressed as an embroidery sampler was reverted as "too busy"; quiet rows prevent that.

**Signature budget.** One mark is the signature: the loud, framed or object form the concept is remembered by (a framed notice, a door, a sampler). Name it in §6 as `Signature mark: <mark>`, and say which of the two working models the page uses:

- **`Signature model: stage`** (the default). The signature appears in one §8 section, usually the hero; the rest of the page is a calm frame around it. The other sections sit on the page ground, not inside the signature's frame; each is a different kind of thing from its neighbours (numbered steps, large figures and prose, a plain question list, a form on the ground…); they carry the small marks (a rule, a tick, a label naming a value) or none.
- **`Signature model: medium (<what>)`**. The concept is the page's medium: a frame the whole site lives inside (an old computer's screen), a world every section is a scene of (one painted landscape), or a character who does something different in each section. The signature may then appear in several sections, but **each appearance is a different kind of thing**: a different scene, a different action, a different component. Write in §6 what the medium is.

What fails in both models is the middle: **the same framed component repeated** in every section. Visitors can't tell sections apart, and the page reads as a costume. The check enforces both models: under `stage` the signature may carry one §8 section; under `medium` no two signature sections may share a Kind.

The never-plain five (`text-link`, `button-primary`, `steps`, `numbers`, `not-found`) keep their marks wherever they appear; a section does not need any.

**The signature reads at a glance.** The edges that make it recognisable (its outline, frame, seams, the line where it meets the ground) hold **3:1** against whatever is next to them, in light and in dark: WCAG 1.4.11's bar for graphics a visitor needs to understand. Write the weakest of those edges in §6 as `Signature contrast: light <n>:1, dark <n>:1 (<edge> against <neighbour>)`; the check fails under 3:1. Never draw the signature in the page's own colour to make a seamless canvas: a white fence on a white page with faint seams is invisible, however well it renders. Where a canvas meets the page, give the hand-over a visible edge (a cap, a curb, a shadow, a ground line). Brand guides cap a signature accent at one per piece for the same reason: repeated, it stops being a signature and becomes clutter.

**A scroll story is the steps row, told by the object.** When the `motion` row moves the signature with scroll, its stops are the `steps` row: the one true sequence the visitor goes through with the client (what happens after they act), in the order it really happens, one stop per step. At each stop the object does what really happens to the thing at that step (the doors shut when the load is approved, the seal is cut on arrival), and the text beside it is that step's words. Services, features and values are not a sequence: they never become stops, and no part of the object is labelled with a service it doesn't perform. Every step and every detail a stop shows (who checks what, what is written where) comes from the client facts or is confirmed by the owner before it is drawn: a process the client hasn't stated is a claim. Test each stop: would the visitor miss a fact if this motion were removed? If no stop passes, or the client has no sequence the object goes through, the motion plays once on entry and the story stays in the steps section.

## §6 Restraint
Limits colour, motion and the signature, never the concept's reach. Write: `Signature mark: <mark>` and `Signature model: stage` or `Signature model: medium (<what>)` on their own lines (see Signature budget), `Themes: light and dark` or `Themes: one (<why>)` (see Themes below), `Palette: accent <colour>, ground <colour>, dark accent <colour>, dark ground <colour>` with the real values (the check measures them against §1 Colours taken), the accent colours and the one role each has ("plum = act"), the one colour that moves, the motion rules (transform, opacity, clip-path, stroke only; once on entry; nothing loops, unless the loop is the concept itself (a character breathing), marked `data-motion-reason`, with a pause control (WCAG 2.2.2) and none under reduced motion; reduced motion shows the finished state).

**Themes.** Light and dark is the default: neutral and document-like pages follow the visitor's setting. A page whose ground *is* the concept's medium (an old screen, a painted sky, a night scene the concept depends on) may ship `Themes: one (<why>)`, because a second theme would be a different concept, not the same one recoloured. Record it as a §7 decision naming the theme; the check fails a one-theme page without one. Contrast rules still hold for the one theme.

## §7 Decisions
One row per decision: date, decision, what it was instead of, why, cost if wrong. Include the four never-plain candidate sets, the concepts not picked, and any past-work override.

## specimen.html
Copy `templates/specimen.html` to the project root and build every row as working HTML and CSS: real `:hover` and `:focus-visible` (mirrored by `.is-hover` and `.is-focus` for screenshots), light and dark (`[data-theme="dark"]`), reduced motion (`@media (prefers-reduced-motion: reduce)` and `[data-motion="reduce"]`). Keep every `data-row` attribute. Use real copy from the client facts, not lorem ipsum. Its `:root` custom properties become the build's tokens.

Screenshot it: `node <skill>/scripts/shoot.mjs specimen.html concepts/shots --dark --height 3200`, and look at all four images before stop 2.

## §10 Assets
Written with §8: one row for every picture the page needs (photograph, illustration, 3D object, generated image, drawn mark), with its section, source, why that source, cost in money and time, rights, and the owner's yes.

- **Real beats generic.** People study real product photos and real staff and skip generic stock imagery (NN/g eyetracking). Prefer the client's own photographs; commission what they don't have; use stock only where nothing real could exist.
- **Drawn in code is a ceiling, not a default.** It is right for marks, diagrams, icons and geometry. For a picture in the hero, or for the signature itself, it needs a §7 decision naming the asset and saying why code is enough; otherwise it is a placeholder and is shown to the owner as one, with what the real asset would cost. A flat SVG where the concept needs a picture is what a quality-bar comparison scores lowest.
- **Generated images** need a locked style (reference images or a trained style model, a fixed prompt grammar, a screening gate, as `kutaiba-images` does for one site), the model and its licence in Rights, and "no exclusive rights": purely generated images can't be copyrighted in the US (Copyright Office, 2025), likely not in the EU (originality needs a human author), and the UK's computer-generated-works rule (CDPA s.9(3)) is provisionally to be removed; so no one can rely on owning one, and a competitor may use the same picture. Human selection, editing and composition can be protected; the raw output can't be relied on. Never generate a picture of a real person, place or product presented as real.
- **Commissioned work** has a cost and a lead time the owner approves before the build depends on it (illustration: roughly $120–400 a piece mid-level, more for a system; get a quote).

The check fails an unknown source, an empty column, a hero picture or the signature drawn in code without its §7 decision, and a generated row without "no exclusive rights".

## Page: §8 and mockup-home.html
The specimen is a style sheet: it shows each part once, alone, and settles the visual language. It cannot show how the parts sit together, and that is where pages fail: the same component in every section, empty half-screens, a signature that can't be seen. The page mockup settles that before anything is built.

**§8 Page.** One row per section of the home page's `<main>`, top to bottom: Order (1, 2, 3…), Section (a short name), Kind (what sort of thing it is: framed notice, numbered steps, large figures and prose, plain list…), Marks (from §4, or —), Answers (the visitor question or the page's job it serves). A section that answers nothing is cut. Neighbouring rows differ in Kind, and the signature mark appears in one row only; the check enforces both.

**mockup-home.html.** Copy [templates/mockup-home.html](../templates/mockup-home.html) to the project root. Build the whole home page as static HTML and CSS:
- the specimen's `:root` tokens and component CSS; the header and footer rows from §5
- one `<section data-section="…">` per §8 row, in §8's order, the value copied exactly
- real copy at real length from the client facts and approved strings; no lorem ipsum, no invented facts
- a 3D or animated signature shown as a still at its real size and position, never an empty box
- full content width at 1440 px; no horizontal scroll at 390 px

**Look at the page.** `node <skill>/scripts/shoot.mjs mockup-home.html concepts/shots --dark --full --blur --reduced --audit` writes four full-height images, a blurred twin of each, a reduced-motion pair, and prints the audit: links with a line at rest or told from the text by colour alone, and any screen-high band of the page with nothing visible in it. The full capture scrolls through the page first, so content that reveals on scroll is in the image (if a band is still blank, the content stays hidden without a scroll, which is a finding too). Fix every audit line. Open each one and read it top to bottom as one page, not section by section:
- Empty space (see Dead space below): a side of the screen with no content and no object, a section that stops short of the content width, a box taller than what it holds.
- Visibility: in each `-blur` image the signature is still a clear shape and the primary button still stands out, in light and in dark. If the signature melts into the ground, raise its edges to 3:1, don't explain it away. Passing render checks prove it draws, not that a person sees it.
- Sameness: two neighbouring sections that look like the same kind of thing.
- The first screen: at 390 px, before any scroll, a visitor can answer every §1 Visitors question, and text and targets meet the §1 `Reading:` sizes.
Fix what you find in the mockup (and in §4–§8 and the specimen if the fix changes a mark or a row), shoot again, and look again.

**Dead space.** White space frames something; dead space frames nothing, and makes a page look unfinished. At 1440 px, in each screen-high band of the page:
- **No empty side.** If a side of 40% of the width or more holds no content and no recognisable object, it is dead. A blank surface counts as empty even when it is the signature's own material: bare wall, bare fence, sky, empty ground. A recognisable object (a door, a sign, a machine) counts as filled. Fill the side with content that belongs to the concept (a second notice, the facts, the steps), or move the content into it; never leave a half "for the 3D".
- **Sections use the content width.** A section's content spans the content width, or its own second column fills the rest. An empty column wider than one grid column needs a reason written in §7.
- **Boxes fit what they hold.** No panel, card or band taller than its content needs; no frame around a single sentence.
- **Little content makes a short page, not a stretched one.** Fewer sections, each full, beats the template's sections spread thin.

## Check
`node <skill>/scripts/check-concept.mjs .` must exit 0 before stop 2. It checks §1–§8, `specimen.html`, and that `mockup-home.html` has §8's sections in order. Fix every problem it lists; never edit around the check.

## Stop 2
Show the owner the four page screenshots first, then the four specimen screenshots and the §4, §5, §8 and §10 tables (with every asset still pending, its cost and lead time), and give the paths to `mockup-home.html` and `specimen.html` so they can open them and try the hover states. The owner approves the page they will get, not only its parts. Wait for approval. Changes go back into §4–§8, the specimen and the mockup, then the check runs again.

## Hand-off
On approval:
1. Make sure `concept.md`, `concepts/`, `specimen.html` and `mockup-home.html` are tracked in git (not gitignored).
2. Add this line to the project's `CLAUDE.md` (create the file if needed):
   `Design concept: concept.md is binding. Every component follows its row in §5; any change updates the row first.`
3. Append the project to `<skill>/log/past-concepts.md` (Ground = background lightness band: light / mid / dark; Display = the display face and its class; Accent hue = the accent colour and its hue angle) and commit that change in the skill's own git repo, so the next project's critic sees it.
4. Hand over to the builder: `frontend-design-excellence` for quality, and the Astro or WordPress skill for the build. Tell it to seed tokens from `specimen.html`, build the home page to `mockup-home.html` (same sections, same order, same widths), and read `concept.md` before every UI task. Any change to the page's sections updates §8 and the mockup first.
5. When the build works end to end, run [polish.md](polish.md): round 0 before the owner sees it, then owner rounds, with every correction kept in §9.
