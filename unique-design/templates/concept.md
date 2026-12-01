# Concept: <project>

<!-- unique-design. Binding for the build once stop 2 is approved.
     Tables: fixed headers, one row per line, a literal pipe written as \|. -->

## 1. Facts

### Client
<what the client is, who it serves, the page's one job>

### Visitors
Who: <who visits, how they arrive (a search, a letter, a referral), on what device, anything about how they read>
Reading: body <n>px, targets <n>px, <anything else their reading needs: plain words, no hover-only meaning…>
First screen answers:
1. What is this? <in the visitor's words>
2. Is it for me? <…>
3. What do I do next? <…>
4. <the doubt this visitor arrives with, from the brief>

### Own marks
<logo, colours, photos, the client's own words and published claims>

### Hard limits
<legal, regulatory, safeguarding, claims that can't be made>

### Competitors
- <closest competitor or peer>
- <closest competitor or peer>
- <closest competitor or peer>

### Colours taken
<!-- `node <skill>/scripts/colours.mjs sample <url> --name "<company>"` for each competitor above and each
     company whose name is close to the client's; paste its brand rows, drop any it shows only once. -->

| Company | Colour | OKLCH | Seen | Source |
|---|---|---|---|---|
| <company> | <colour> | <oklch> | <count> | <url and date> |

### Roles
- <ordinary role inside this world>
- <ordinary role inside this world>
- <ordinary role inside this world>
- <ordinary role inside this world>
- <ordinary role inside this world>
- <ordinary role inside this world>

### Regions
1. The client's own: <what this covers for this client>
2. The work itself: <what this covers for this client>
3. The culture around it: <what this covers for this client>

## 2. Concepts considered

## 3. Chosen concept

## 4. Marks

| Mark | Form | Meaning | Source | Limit |
|---|---|---|---|---|
| <mark> | <form> | <meaning> | <source> | <where it may appear, and where never> |

## 5. Components

| Row | Marks | Form | Shows | States | Loudness | Lives in |
|---|---|---|---|---|---|---|
| text-link | <marks> | <form> | <what it shows> | <rest / hover / focus / reduced motion> | <quiet or loud> | <file> |
| standalone-link | <marks> | <form> | <what it shows> | <rest / hover / focus / reduced motion> | <quiet or loud> | <file> |
| button-primary | <marks> | <form> | <what it shows> | <rest / hover / focus / reduced motion> | <quiet or loud> | <file> |
| button-secondary | <marks> | <form> | <what it shows> | <rest / hover / focus / reduced motion> | <quiet or loud> | <file> |
| nav | <marks> | <form> | <what it shows> | <rest / current / focus> | <quiet or loud> | <file> |
| heading | <marks> | <form> | <what it shows> | <static or entry> | <quiet or loud> | <file> |
| list | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| steps | <marks> | <form> | <what it shows> | <static / entry / reduced motion> | <quiet or loud> | <file> |
| numbers | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| form-field | <marks> | <form> | <what it shows> | <rest / focus / error> | <quiet or loud> | <file> |
| icons | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| section-break | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| quote | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| image-frame | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| focus | <marks> | <form> | <what it shows> | <focus-visible> | <quiet or loud> | <file> |
| states | <marks> | <form> | <what it shows> | <loading / empty / error> | <quiet or loud> | <file> |
| not-found | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |
| page-loading | <marks> | <form> | <what it shows> | <first load / reduced motion> | <quiet or loud> | <file> |
| page-transition | <marks> | <form> | <what it shows> | <leave / arrive / reduced motion> | <quiet or loud> | <file> |
| motion | <marks> | <form> | <what it shows> | <once / reduced motion> | <quiet or loud> | <file> |
| footer | <marks> | <form> | <what it shows> | <static> | <quiet or loud> | <file> |

## 6. Restraint

Signature mark: <the one loud mark (the framed or object form)>
Signature model: <stage (default: the signature in one §8 section, the rest calm) or medium (<the frame, world or character the whole page is made of>)>
Themes: <light and dark, or one (<why: the ground is the concept's medium>) with a §7 decision>
Signature contrast: light <n>:1, dark <n>:1 (<the edge that makes it recognisable> against <what is next to it>)
Palette: accent <colour>, ground <colour>, dark accent <colour>, dark ground <colour>

## 7. Decisions

| Date | Decision | Instead of | Why | Cost if wrong |
|---|---|---|---|---|

## 8. Page

<!-- The home page, top to bottom: one row per section inside <main>, in order. Kind = what sort of
     thing the section is (framed notice, numbered steps, large figures and prose, plain list…).
     Answers = the visitor question or the page's job this section serves. Marks from §4, or —. -->

| Order | Section | Kind | Marks | Answers |
|---|---|---|---|---|
| 1 | <section name> | <kind> | <marks or —> | <visitor question or job> |
| 2 | <section name> | <kind> | <marks or —> | <visitor question or job> |
| 3 | <section name> | <kind> | <marks or —> | <visitor question or job> |

## 10. Assets

<!-- Every picture the concept needs: photos, illustrations, 3D, generated images, drawn marks. Written with §8.
     Source: client's own, commissioned photo, commissioned illustration, commissioned 3D, stock, generated,
     drawn in code, or none. Cost: money and time. Rights: who owns it; a generated asset names its model and
     licence and says "no exclusive rights" (not copyrightable in the US, likely not in the EU, under review in the UK). Approved: the owner's yes, or pending. -->

| Asset | Section | Source | Why | Cost | Rights | Approved |
|---|---|---|---|---|---|---|
| <asset> | <§8 section> | <source> | <why this source> | <money, time> | <who owns it> | <yes / pending> |

## 9. Corrections

<!-- Polish rounds after the build (references/polish.md). One row per owner decision, chosen or rejected.
     Owner said = their words verbatim, in quotes. Rule = what it teaches, stated so it applies beyond
     this element; apply it everywhere it fits and list those places in Changed to. -->

| # | Date | Axis | Element | Shown | Owner said | Changed to | Rule |
|---|---|---|---|---|---|---|---|
