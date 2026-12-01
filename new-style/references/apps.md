# Apps (Flutter; prototype in HTML first, code only after the owner approves the look)
**Feel**: near-black, media first, one thumb. Headline huge over a scrim; one bright pill action, one quiet pill; round action rail at the end side; floating rounded tab bar above the safe area.
**Screens**: feed (full-bleed, snap), discover (round search, chips, 2-column tiles, one feature card, tonal icon tiles), detail, sheet. Work screens (orders, product edit) use the same tokens with dense lists, not media.
**Family**: Desk (merchant, existing features only), Vitrine (shopper), Partners (promoters), Atelier (photos). Shared components; each app differs by its home screen, not by new colours. Unreleased apps say «قريباً».
**Media**: own store photos only, faces unreadable, garment never cropped in a way that hides its cut, colour as sold. Text over photos has a scrim and passes AA at the lightest pixel behind it.
**Touch**: 44 px targets, springs on sheets and tabs, haptic on commit, swipe always has a visible button alternative.
**Delivery**: token table maps 1:1 to ThemeData; golden tests ar dark + en light per screen.

## Measured from the owner's reference code (2026-11-24): proportions to match, not code to reuse
- **Surface ladder** by tone, not borders: base, +1 list, +2 card, +3 raised, +4 pressed (reference steps 0e, 13, 1b, 1f, 2a, 35). Ours: #0B0B0A, #151513, #1E1D1B, #272622, #33312C.
- **Glass**: only over media: surface at about 60% + blur 24px + 1px line at 20%. Opaque fallback when blur is unsupported or reduced transparency is on; text keeps AA without the blur.
- **Media screen**: full-bleed cover; bottom scrim solid to clear (about 100%, 80% at a third, 0) + soft side scrim under the rail. Content sits bottom, 24px side padding, 128px above the bottom edge.
- **Action rail**: 56px circles, 24px gap, 16px from the end edge, icon 30px + label. Use inset-inline-end so it flips in RTL.
- **Headline** 48 to 60px, weight 700, line-height 1 (Arabic 1.2), tight Latin tracking only, never on Arabic. Text width at most 85%.
- **Pills**: primary 32px inline / 16px block padding; quiet glass pill beside it, 16px gap; press scale .95.
- **Tab bar**: floating pill, 90% width up to 448px, 24px above the safe area, active icon filled.
- **Radii**: 16 / 32 / 48 / full.
**Where we differ on purpose**: green accent instead of pink/cyan, flat button instead of gradient + neon glow, labels 12px minimum (reference 10 to 11), own fonts and icons bundled (no CDN), real buttons with names instead of bare divs and href="#", scrolling allowed on short screens, reduced motion.

## Discover screen: measured proportions (second reference file, 2026-11-24)
- Column up to 672px, 24px side padding; content clears the tab bar (at least 120px at the bottom).
- **Top bar**: sticky glass, 24/16 padding, icon + 24px bold title, one round icon button.
- **Search**: full pill, 16px block padding, +3 surface, icon inside at the start, focus ring 2px accent. 32px below it.
- **Chips**: scrolling rail that bleeds to the screen edges, 12px gap, 24/8 padding, 14px medium; selected = accent fill, others = +4 surface. Ours are 44px tall to touch.
- **Section**: 24px title + «عرض الكل» link, 24px to content, 48px between sections.
- **Masonry**: 2 columns, 16px gap, 32px radius, natural image heights, bottom scrim, 18px bold title + 12px meta at 16px inset. Garments are never cropped to fill: use the photo's own ratio.
- **Feature card**: 256px tall, scrim from the reading side (mirrors in RTL), 32px padding, small label, 30px title up to 200px wide, small pill. Slow 2 s image scale.
- **Tonal tiles**: 2 columns, 48px circle at 20% accent, centred title + count.
- **Tab bar**: active icon filled + 4px dot above it (no glow).
**Reference flaw to avoid**: its floating like/save/share rail stays on Discover and covers the cards. Ours has that rail on the media screen only; on Discover, save lives on each card (long press or a small button).
