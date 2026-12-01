---
name: new-style
description: Use when designing, building, restyling or reviewing anything visual for Lucy Store (getlucystore.com) - the platform website, entry/sign-in page, pricing, merchant dashboard, or the Lucy apps (Desk, Vitrine, Partners, Atelier) - or when the owner says «النمط الجديد», "the new style", "labs style" or "stitch style". Not for Lucinda or merchants' own themed storefronts.
---

# النمط الجديد (Lucy new style)

Owner's direction, 2026-11-24. One family, three surfaces:

| Surface | Owner's reference | Read |
|---|---|---|
| Website, entry page | labs.google | [references/site.md](references/site.md) |
| Merchant dashboard | stitch.google.com home | [references/dashboard.md](references/dashboard.md) |
| Apps | Stitch dark "vertical feed + discover" concept | [references/apps.md](references/apps.md) |

Always: [motion.md](references/motion.md), [tokens.css](references/tokens.css), [components.md](references/components.md). Find your screen in [screens.md](references/screens.md). Logo, photos, words: [media-and-voice.md](references/media-and-voice.md). Building, previewing, shipping: [delivery.md](references/delivery.md). What exists and where: [status.md](references/status.md). Before showing: [review.md](references/review.md). Owner's words: [log/owner-corrections.md](log/owner-corrections.md).

This skill is the single home for Lucy Store design: site, dashboard, apps, emails, social and store images. New design decisions are written here, not in chat.

## The idea in one line
A calm beige (day) or black (night) room where a few big, confident, physical Lucy objects are alive.

## Laws (owner's words win over taste)
1. **Colour.** Day base beige, night base black. Green is the accent, never the page background. Original green logo, tile visible in both modes. Saffron only in the logo dot and tiny state dots; warm shape colours only on big flat shapes. No navy, champagne gold, purple, neon.
2. **Alive.** Every first screen has something really moving that tells the product's story. Static = not finished. Motion never blocks reading or the main button.
3. **Inspired, never copied.** No Google or third-party names, logos, fonts (no Google Sans), icons, copy, images, code, or exact shapes/layouts. The shapes are Lucy's: bag, price tag, parcel, coin, speech bubble, L loop.
4. **Honest.** Illustrative scenes say «مثال توضيحي» / «بيانات تجريبية». No invented customers, numbers or reviews. Plan promises come from `src/lib/planmatrix.ts`; what is not live says «قريباً».
5. **Never:** particles, WebGL, 3D, arches, silk ribbons, gradient text, brush scripts, empty dead space, two copies of one photo, cropped garments or logos.
6. **Arabic first**, then tr and en. Turkish is the overflow test. RTL and LTR both composed, not mirrored by accident.
7. **Themed stores are untouched.** Lucinda and merchants keep their own look; scope styles to platform and unthemed console.
8. **Owner sees it before it ships.** Moving preview (H.264 mp4 + live link), then his OK, then deploy.

## Workflow
1. Name the surface and the one job of the screen. Read its reference file.
2. Write the living idea in one sentence (what moves, why it means something). If it fits any other company, rewrite it.
3. Build on the tokens. Real product UI, real photos (faces unreadable).
4. Run `node scripts/check.mjs <files or folders>`; fix every error.
5. Review at 360, 390, 768, 1440, 1920 x ar/tr/en x day/night with your own eyes, and watch it move.
6. Two improvement rounds with review.md. Only then show the owner.
7. When the owner corrects something, append his words and the rule to `log/owner-corrections.md` and fix the file it belongs to.

## Precedence
For Lucy Store it also replaces the old "no auto-playing loops" and navy/champagne identity rules; loops stay pausable and off for reduced motion.
Replaces the static part of "quiet luxury" for Lucy Store (its restraint, whitespace and typography stay). Owner's latest message beats this file. Pair with: apple-design (springs), arabic-writing, turkish-writing, fixing-accessibility, fixing-motion-performance.
