# Prompt for Claude Code (paste as-is)

Install and integrate the "token-saving-intelligence" (TSI) skill package from ~/Downloads/token-saving-intelligence.zip into our system home base ~/Documents/Ecode.

1. Unzip to a temp dir, read SKILL.md, hooks/tsi_route.py and scripts/install.sh fully before running anything.
2. Read ~/Documents/Ecode/CLAUDE.md and ~/Documents/Ecode/team/AGENTS.md. Check that team/delegate.sh exists and note its exact CLI for Gemini and OpenCode Go.
   - If delegate.sh takes different arguments than SKILL.md/tsi_route.py assume, update the TSI files (not delegate.sh) to match.
3. Run: bash <unzipped>/scripts/install.sh  (it backs up ~/.claude/settings.json, installs the skill to Ecode/skills, symlinks it + 3 subagents into ~/.claude, adds the UserPromptSubmit hook, sets model=opusplan only if no model is set, and smoke-tests).
4. Add one short section to Ecode/CLAUDE.md: "Routing: follow skill token-saving-intelligence. Force a tier with [haiku]/[sonnet]/[opus]/[gemini]/[opencode]/[canva]/[skip] at the start of a prompt." Keep CLAUDE.md short; if an older routing rule conflicts, delete the weaker one.
5. Check MCP: `claude mcp list`. If Canva / Google Drive are missing in Claude Code, tell me the exact `claude mcp add` commands; don't add servers yourself.
6. Do NOT run scripts/arabic-display.sh (needs sudo) — print the command for me to run.
7. Report in ≤8 lines: what was installed, any conflicts fixed, and the output of `python3 ~/Documents/Ecode/skills/token-saving-intelligence/hooks/tsi_report.py`.
