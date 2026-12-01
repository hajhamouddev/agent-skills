# Motion
**Meaning first.** Each moving thing says something about selling: an order arrives, a total rises, a reply lands. Delete motion that says nothing.
**Layers**: ambient (slow, 6 to 14 s, barely noticed) / story (loop with no visible jump, 8 to 16 s, at most one per viewport) / response (instant to press, spring on release).
**Falling shapes (owner, 2026-11-24)**: descend once on an eased, overdamped path, settle softly (zero restitution, no bounce, no hop, no jitter), then rest. After that: a barely visible breath and gentle, weighty drag with smooth return to a composed place. An order arriving is shown by the card, number and line, never by a jumping shape. Prefer authored spring paths (critically damped) over a physics engine; interpolate between fixed steps; pointer smoothing; no contact jitter.
**Budget**: transform and opacity only; no layout reads in the frame loop; 60 fps on a mid Android; stop rAF when off-screen or the tab is hidden; will-change only while moving.
**Reduced motion**: complete, designed still. Numbers show final values.
**No JS**: everything readable and clickable.
**SVG traps**: preserveAspectRatio="none" squashes dots and rings, so draw markers in HTML above the chart; keep room so a pulse is never clipped.
**Counting numbers**: reserve width (tabular), update text only, aria-live off; the final value is in the HTML.
**Pointer**: hover effects only under (hover: hover); tilt at most 6 degrees; drag threshold 6 px so taps still click.
**Lightness (owner 2026-11-24: «سلس وخفيف، بلا تجميد ولا تعليق ولا تقل»)**: no physics engine, no idle frame loop (0 rAF when nothing moves), WAAPI/CSS on the compositor, no backdrop-filter outside media, cached sizes. Budget, measured headless at 390 with 4x CPU slowdown: scroll 0 frames over 34 ms, CLS under 0.05, no long task over 200 ms after load, no layout read inside a frame.
