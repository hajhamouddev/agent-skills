---
name: token-saving-intelligence
description: Routes every task to the cheapest model/agent that can do it well (Haiku/Sonnet/Opus subagents, Gemini, OpenCode Go, Canva/Drive). Use on every non-trivial request, when planning a project, or when the [TSI route] note appears.
effort: low
---

# Token Saving Intelligence (TSI)

Goal: highest accuracy per token. Claude (main session) = manager: classify → plan → split → delegate → review. Claude does NOT do bulk work itself when a cheaper worker can.

## 0. Model policy
Main session = Sonnet (owner decision 2026-11-02, matches ecode-manager). Hook: trivial → subagent `tsi-haiku`; hard/architecture → `tsi-opus-architect`, then Sonnet/Haiku execute. Escalate one tier only after a real failure.

## 1. Routing table

| Tier | Signals | Who does it |
|---|---|---|
| T0 trivial | lookup, git, rename, typo, format, list files, short question | subagent `tsi-haiku` (effort low) or answer directly in ≤5 lines |
| T1 normal | normal coding/edit/fix in 1–3 files | main session (Sonnet). No extra ceremony |
| T2 hard | architecture, security, deep debugging, schema/migration, multi-file design, performance | Plan Mode (opusplan → Opus) or subagent `tsi-opus-architect` → then execute steps with `tsi-sonnet-builder` / `tsi-haiku` |
| EXT-research | research, compare, summarize, translate, drafting, captions, long docs | Gemini CLI: `$ECODE/team/delegate.sh gemini "<task card>"` — Claude writes the card + reviews |
| EXT-bulk-code | scaffolding, boilerplate, CRUD, many repetitive files, tests generation | OpenCode Go (Kimi): `$ECODE/team/delegate.sh opencode "<task card>"` (model from team/models.json; override with `LLM_MODEL=<id>` or `TASK_KIND=...`) |
| EXT-design | posters, social posts, banners, simple visuals | Canva MCP (brand kit first); store/share via Google Drive MCP |
| EXT-ui-polish | UI/design polish, visual QA | plugin `impeccable` |
| EXT-site-debug | site debugging, performance, console/network | plugin `chrome-devtools-mcp` (Chrome DevTools MCP) |
| EXT-video | marketing/promo video | plugin `hyperframes` |
| EXT-ui-fix | a11y / SEO metadata / animation-jank fixes | skills `fixing-accessibility`, `fixing-metadata`, `fixing-motion-performance` |
| MSc | applications/scholarships | ChatGPT via Codex: `$ECODE/team/delegate.sh codex "<task card>"`; Claude reviews only |

`$ECODE` = `~/Documents/Ecode`. CLI: `delegate.sh <opencode|hermes|gemini|codex> "<task card>"` — prints the inbox file path (`team/inbox/<agent>-<time>.md`); read it to review. Hermes = scheduled/background jobs. Roles/costs: `team/AGENTS.md`.

**Workers via `$ECODE/team/delegate.sh <opencode|gemini|codex|hermes> "<card>"`** (prints the inbox file to review):
- opencode = direct API `team/llm.py opencode` (no MCP); model chosen from `team/models.json` by `TASK_KIND` (fast | code | reasoning | long-context) → new models are used automatically after `python3 $ECODE/team/llm.py list`.
- gemini = Gemini CLI headless (`gemini -p`, Google AI Pro login, no API key). codex = `codex exec` (ChatGPT login). hermes = `hermes -z`.
- **Fallback (automatic, every call + fallback logged to `$ECODE/logs/tsi-routing.ndjson`):** gemini → opencode → subagent `tsi-sonnet-builder`; opencode → `tsi-sonnet-builder`; codex → Claude Sonnet. Check the `<!-- delegate: answered by ... -->` line when reviewing.

## 2. Manager loop (for anything bigger than T1)
1. Classify in one line: `TSI: <tier> → <worker> (why)`.
2. Plan in ≤10 bullets. Split into task cards.
3. Task card format (English, sent to the worker):
   `GOAL / CONTEXT (only needed files+paths) / CONSTRAINTS / OUTPUT FORMAT / DONE WHEN`
4. Delegate. Never paste whole files into a card — give paths.
5. Review the result against DONE WHEN. Fix small issues yourself; send big ones back.

## 3. Token rules (always)
- Read only the files you need; prefer Grep/Glob over reading whole dirs.
- Before reading many files in a project, run `graphify query "<question>"` on its existing graphify-out/graph.json first (needs the graphify CLI).
- Library/API docs → Context7 MCP (`context7`), not web search or memory.
- Search/explore → `tsi-haiku`, never the main model.
- No recaps of what you did step by step; final answer = result + 1 next step.
- Escalate one tier only after a worker actually fails, not "just in case".
- If the user forces a tier with `[haiku] [sonnet] [opus] [gemini] [opencode] [canva] [skip]` at the start of the prompt, obey it.

## 4. Where this does NOT apply automatically
claude.ai chat and the phone app have no hooks: the model can't switch itself there. In those surfaces, state the tier in one line and tell the user which model to pick only if it differs from the current one.

## 5. Logs
Each routing decision is appended to `$ECODE/logs/tsi-routing.ndjson`. Run `python3 $ECODE/skills/token-saving-intelligence/hooks/tsi_report.py` for a summary.
