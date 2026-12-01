# Concept: Harbour Rope Works

## 1. Facts

### Client
Harbour Rope Works makes three-strand natural-fibre rope for traditional boats. Buyers are boatyards and owners restoring wooden boats. The page's one job: a rope order or a quote for a full rig.

### Visitors
Who: boat owners and chandlers ordering rope, often on a phone at the dock, many over sixty
Reading: body 18px, targets 44px, plain words, no hover-only meaning
First screen answers:
1. What is this? A rope walk that lays rope to order.
2. Is it for me? Boat owners and chandlers who need a length made up.
3. What do I do next? Order a rope.

### Own marks
Name only; a tarred-hemp brown used on their delivery labels; photos of the rope walk.

### Hard limits
No claims of certification; breaking loads only from their own test sheet.

### Competitors
- Coiled Line Co.
- Fathom Cordage
- Bosun Supply

### Colours taken

| Company | Colour | OKLCH | Seen | Source |
|---|---|---|---|---|
| Coiled Line Co. | #1d4f91 | oklch(42.9% 0.122 257) | 40× | https://coiledline.example 2026-10-01 |
| Fathom Cordage | #2e7d32 | oklch(52.4% 0.130 145) | 22× | https://fathom.example 2026-10-01 |
| Bosun Supply | #c62828 | oklch(52.5% 0.191 27) | 31× | https://bosun.example 2026-10-01 |

### Roles
- rope walker
- splicer
- rigger
- boatyard foreman
- chandler's clerk
- harbour master

### Regions
1. The client's own: the delivery label, the rope walk photos, the test sheet
2. The work itself: strands, lay, whipping, splices, the fid, coils
3. The culture around it: sea shanties, fathom marks on lead lines, rigging plans

## 2. Concepts considered

Persona draw (2026-10-01, seed 7): 1 The client's own → splicer; 2 The work itself → rigger; 3 The culture around it → harbour master

### Laid rope
Region 2 · rigger · p=0.08 · meaning PASS, swap PASS, reach PASS, fit PASS, past work PASS · picked

## 3. Chosen concept
Laid rope: the page is made the way rope is laid, strand by strand. Main family: textile and craft. Secondary: chains and sequences.

## 4. Marks

| Mark | Form | Meaning | Source | Limit |
|---|---|---|---|---|
| Strand | three parallel lines twisted at 30° | one strand = one stage of making | https://en.wikipedia.org/wiki/Rope | links, steps, form fields, the motion; never under headings or body text |
| Whipping | a tight band of turns at a line's end | an end is finished and won't fray | https://en.wikipedia.org/wiki/Whipping_knot | the signature: the hero only, and the focus ring |
| Splice | two lines tucked into one | two things joined for good | https://en.wikipedia.org/wiki/Rope_splicing | section breaks and steps only |
| Tally | a knot mark every fathom | a measured quantity | https://en.wikipedia.org/wiki/Lead_line | beside a real figure only; never as decoration |

## 5. Components

| Row | Marks | Form | Shows | States | Loudness | Lives in |
|---|---|---|---|---|---|---|
| text-link | Strand | one strand under the words, twists to three on hover | a link leads further | rest strand / hover twist / focus whipping band / reduced motion instant | quiet | src/styles/links.css |
| standalone-link | Strand, Whipping | a strand ending in a whipping | an end you can follow | rest / hover strand lengthens / focus band / instant | quiet | src/components/MoreLink.astro |
| button-primary | Whipping | label inside a whipped band | the order is finished here | rest / hover turns tighten / focus outer band / instant | loud | src/components/Button.astro |
| button-secondary | Strand | framed by a single strand | a lesser action | rest / hover twist / focus band / instant | quiet | src/components/Button.astro |
| nav | Tally | tally knots under items, current one doubled | where you are | rest / current doubled / focus band | quiet | src/components/Nav.astro |
| heading | Strand | a short laid strand before h2 | a new stage | static | quiet | src/styles/global.css |
| list | Tally | a knot per item | counted items | static | quiet | src/styles/global.css |
| steps | Strand, Splice | three strands laid into one rope across the steps | how an order is made | static / draws once on scroll / instant | loud | src/components/Steps.astro |
| numbers | Tally | figures with fathom tally marks to scale | real quantities | static | quiet | src/components/Figure.astro |
| form-field | Strand | input on a single strand baseline; error frays the end | input state | rest / focus band / error frayed | quiet | src/components/Field.astro |
| icons | — | plain because the site uses no icons | — | — | quiet | none |
| section-break | Splice | two strands tucked into one | sections joined | static | quiet | src/styles/global.css |
| quote | Whipping | quote whipped at both ends | finished words | static | quiet | src/components/Quote.astro |
| image-frame | — | plain because photos of the rope walk need no frame | — | — | quiet | src/components/Photo.astro |
| focus | Whipping | a whipping band around the focused element | focus | focus-visible only | quiet | src/styles/global.css |
| states | Strand | empty state is an unlaid strand; error is a frayed end | state | loading / empty / error | quiet | src/components/State.astro |
| not-found | Strand | a strand that runs out short of the hook: "this rope ends here", with the way back as a laid link | where the visitor is | static | quiet | src/pages/404.astro |
| page-loading | — | plain because the site is static and has no loader | — | — | quiet | — |
| page-transition | — | plain because navigation is native page loads | — | — | quiet | — |
| motion | Strand | strands lay once on entry; nothing loops | making | once / reduced motion off | quiet | src/styles/motion.css |
| footer | — | plain because the footer only carries the address | — | — | quiet | src/components/Footer.astro |

## 6. Restraint
Signature mark: Whipping
Signature contrast: light 7.2:1, dark 5.1:1 (the whipping turns against the rope)
Palette: accent #6b4a2b, ground #f3efe6, dark accent #d9a46a, dark ground #1c1a17
Tarred brown is the one accent and means "act". Only the strand moves. Transform, opacity and stroke only; nothing loops.

## 7. Decisions

| Date | Decision | Instead of | Why | Cost if wrong |
|---|---|---|---|---|
| 2026-10-01 | Laid rope | Shanty sheet music | sheet music failed swap | low |

## 8. Page

| Order | Section | Kind | Marks | Answers |
|---|---|---|---|---|
| 1 | hero | one rope laid across the screen with the order button | Strand, Whipping | what the rope walk makes; order a rope |
| 2 | how it's made | three numbered steps | Strand, Splice | what happens after I order |
| 3 | figures | large figures and prose | Tally | how long and how much |

## 10. Assets

| Asset | Section | Source | Why | Cost | Rights | Approved |
|---|---|---|---|---|---|---|
| rope diagram | how it's made | drawn in code | the three stages are geometry | two hours of SVG | ours | yes |
| workshop photos | figures | client's own | the rope walk's own photos of the floor | none | the client's | yes |
