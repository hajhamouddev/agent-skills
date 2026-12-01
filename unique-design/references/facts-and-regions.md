# Facts step and regions

The facts step fixes what is true before anyone has an idea. It is short (about one page in `concept.md` §1) and it is the only shared input the three generators get.

## Read first
The brief, every client material (logo, photos, existing site, documents), and anything the owner said about limits. On an existing project, also read its current tokens and pages so the facts include what already exists.

## §1 subsections

**Client.** What the client is, who it serves, and the page's one job in one sentence ("a donation", "a quote request"). If the brief does not pin the job, pin it yourself and say so.

**Visitors.** Who comes to the page, how they arrive (a search, a letter, a referral, a video), on what device, and anything about how they read: age, language, hurry, doubt. Then the rules that follow, on one `Reading:` line: body size (16px at least; 18px for long reading or older readers), target size (24px at least, WCAG 2.2; 44px for older readers or hurried phone use), and anything else (plain words, no hover-only meaning, a phone number for people who'd rather call). Then the questions the first screen must answer at 390px, in the visitor's words: the five-second test's three (What is this? Is it for me? What do I do next?) and the doubt this particular visitor arrives with, which only the brief can tell you (a seller: "Will anyone push me?"; a donor: "Where does my money go?"). Write each with its answer. These are the page's acceptance test: the critic's fit test, the page mockup and stop 2 all hold the first screen to them.

**Own marks.** The logo (describe its shapes), colours already in use, photos and what they show, the client's own words (slogan, published claims, programme names). Only what exists.

**Hard limits.** What the site may not claim or show: licences not held, accreditations in progress, unverified numbers, safeguarding limits on children's photos, sacred material that should not be used for fundraising, legal names. Write each one plainly. Limits often turn into the concept: Global Hand's missing freight licences became hatched partner sections; a charity's honest count became a stitch-per-donor heart.

**Competitors.** The three closest, by name: competitors for a company, peer charities or campaigns for a nonprofit. Find them with a web search if the brief does not name them. The swap test uses these names.

**Colours taken.** Sample each competitor's live site, and the site of any company whose name is close to the client's (a trademark or name search turns these up; VastLink's real conflicts were two similarly named firms, not its competitors): `node <skill>/scripts/colours.mjs sample <url> --name "<company>"`. Paste the brand rows into the §1 table; a colour seen once or twice is usually a framework default (Tailwind's indigo, a validation red), so check it against a screenshot and drop it if the page doesn't show it. AI research reports guess colours; live CSS is the record. If a site can't be fetched, sample a screenshot's colours instead and say so in Source. The generators see this table as a hard limit, and the check holds the final palette (§6 `Palette:`) to it: under ΔE 0.03 is the same colour, under 0.08 needs a §7 decision naming the company.

**Roles.** Six or more ordinary people who work inside the subject's world, across all three regions, e.g. for freight: dock clerk, customs broker, seal inspector, trucker, forwarder's bookkeeper, warehouse tally clerk. Ordinary jobs, never famous people or "a creative director". The draw script picks the generator personas from this list.

**Regions.** One line each, saying what the region covers for this client:
1. **The client's own:** logo, name, words, people, photos, and three sources that are easy to miss:
   - **the product's own interface, motion and characters**, when the client sells software or a made thing: its panels, its icons, how it moves, its mascot. The site can be built from the product's real parts (the app's own panel shape as the header, its own animation as the page transition).
   - **the owner's origin**, for a personal brand or a founder-led firm: the first tool, the place, the trade they came from.
   - **the name taken literally**: what the word means, sounds like or contains.

   These pass the swap test by construction, because no competitor owns them. A spectacle borrowed from elsewhere (a famous film image, a stock 3D object) that only matches a product or version *name* is not the client's own: it fails meaning.
2. **The work itself:** objects, materials, tools, documents of the trade.
3. **The culture around it:** traditions, conventions, rituals, vernacular; for a charity, the beneficiaries' culture.

## Research brief
Fill `templates/research-brief.md` into `research-brief.md` at the project root. Tell the owner it exists and what it is for (a deep-research run when the subject is unfamiliar). Do not wait for those reports. If the owner hands some over, give each generator only the parts about its own region, through `{{RESEARCH_EXTRA}}`.
