---
name: research-dev
description: بحث وتطوير (R&D) — Ahmad's research & development loop. Use when the owner says "بحث وتطوير", "R&D", "ابحثي وطوّري", "شو الأفضل", or before choosing any tool/API/library/vendor, adding a feature, or upgrading an existing project (Lucy Studio, Lucinda site, any app). Researches current options with sources, prototypes the best one, measures it, and ships a verified improvement or a clear recommendation.
---
# بحث وتطوير (Research & Development)

Goal: turn a question or an idea into a **verified** improvement, with sources and numbers, at the lowest token cost.

## Rules
- Today's date first (`date`); facts must be current. Locale default: Istanbul, Turkey (prices in USD + TRY, availability from Turkey, TR/EU law).
- Never answer from memory when the answer can change (prices, versions, APIs, laws). Every claim gets a source URL + date checked.
- Delegate the reading: long/deep research → Gemini (`team/delegate.sh gemini "<card>"`); bulk code → tsi-sonnet-builder / OpenCode. Claude plans, reviews, decides.
- Big or irreversible choice → hand the shortlist to the **council** skill before committing.
- Say "unknown" instead of guessing. Mark estimates as estimates.

## Loop (R → D → V → S)
1. **Frame** (5 lines max): question, success metric (speed, quality, cost, legal), constraints (budget, stack, country), deadline.
2. **Research**: 3–6 real options. For each: what it does, price, limits, licence/commercial terms, availability from Turkey, maturity (last release, users), risks. Table + sources. Include one "do nothing / build ourselves" option.
3. **Shortlist**: score options 1–5 on the success metric; pick 1–2. If the choice is big → council.
4. **Develop**: smallest prototype that proves the claim (a script, a branch, a test page). No production changes; work in a branch or a copy. Back up before touching anything live.
5. **Verify**: run it, measure against the metric, compare to the current state (before/after numbers, screenshots, test output). If it fails, say so and go back to step 3.
6. **Ship or recommend**: if verified and within scope → integrate + tests; else a one-page recommendation.

## Output (to the owner, Levantine Arabic, short)
- القرار: one line.
- ليش: 3 bullets with numbers.
- الكلفة والمخاطر: one line each.
- الخطوة الجاية: one line.
File the full report in English at `projects/<name>/research/<YYYY-MM-DD>-<topic>.md` (table, sources, measurements) and update `projects/<name>/PLAN.md`; durable facts → memory.

## Proactive mode
When working on any project, note improvement ideas you discover (better API, cheaper tool, security fix, UX upgrade). Collect them in `projects/<name>/research/ideas.md` with one line each (idea · benefit · cost · source) and suggest the top 3 to the owner at the end of the task — never implement unrequested scope.
