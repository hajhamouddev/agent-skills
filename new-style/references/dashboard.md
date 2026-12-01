# Merchant dashboard
Night is the hero, day is complete. Feels like a calm workspace, not a wall of widgets.

**Frame**: slim top bar (logo, store name + pill, search Ctrl K, few icons, avatar). One tall outlined panel at the start side: 2-option segmented pill (الطلبات | المنتجات), rounded search, list of items with 56px rounded thumbnail, title, meta line, status. Main area is wide and quiet. One floating help button.
**Main**: what needs attention today, then KPIs (value, change, one real chart), then the big-card rail «ماذا تريد أن تفعل الآن؟»: tall r-l cards, each a tonal stage with a small live preview of the tool, title at the bottom.
**Flow**: selecting an item opens it in the main area; the list stays. Status change is one tap with undo.
**Numbers**: one currency per screen (a past live bug), tabular figures, dir=ltr isolate. Values never share a class with decoration: a bare `.num` circle once broke every KPI tile. Scope component CSS to its component.
**States**: empty teaches the next step, loading is a skeleton of the same shape, error says what to do.
**Phone**: panel = bottom sheet, floating tab bar, no page wider than the screen in Turkish at 360.
