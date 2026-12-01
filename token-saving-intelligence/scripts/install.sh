#!/usr/bin/env bash
# Token Saving Intelligence installer (idempotent). Usage: bash install.sh
set -euo pipefail
SRC="$(cd "$(dirname "$0")/.." && pwd)"
ECODE="${ECODE:-$HOME/Documents/Ecode}"
DEST="$ECODE/skills/token-saving-intelligence"
CL="$HOME/.claude"
TS=$(date +%Y%m%d-%H%M%S)

mkdir -p "$ECODE/skills" "$ECODE/logs" "$CL/skills" "$CL/agents"

# 1) Skill lives in Ecode (home base); Claude Code sees it via symlink
if [ "$SRC" != "$DEST" ]; then rm -rf "$DEST"; cp -r "$SRC" "$DEST"; fi
chmod +x "$DEST"/hooks/*.py "$DEST"/scripts/*.sh
ln -sfn "$DEST" "$CL/skills/token-saving-intelligence"

# 2) Subagents (model-pinned workers)
for a in "$DEST"/agents/*.md; do ln -sf "$a" "$CL/agents/$(basename "$a")"; done

# 3) Hook + model settings merged into ~/.claude/settings.json (backup first)
[ -f "$CL/settings.json" ] && cp "$CL/settings.json" "$CL/settings.json.bak-$TS"
python3 - "$CL/settings.json" "$DEST/hooks/tsi_route.py" <<'PY'
import json, os, sys
path, hook = sys.argv[1], sys.argv[2]
s = json.load(open(path)) if os.path.exists(path) else {}
cmd = f"python3 {hook}"
ups = s.setdefault("hooks", {}).setdefault("UserPromptSubmit", [])
if not any(h.get("command") == cmd for g in ups for h in g.get("hooks", [])):
    ups.append({"hooks": [{"type": "command", "command": cmd, "timeout": 5}]})
s.setdefault("model", "opusplan")          # Opus plans, Sonnet executes
s.setdefault("env", {}).setdefault("ECODE", os.path.expanduser("~/Documents/Ecode"))
# NOTE: do NOT set CLAUDE_CODE_SUBAGENT_MODEL - it overrides every agent's model field.
json.dump(s, open(path, "w"), indent=2, ensure_ascii=False)
print("settings.json updated:", path)
PY

# 4) Smoke test
echo '{"prompt":"refactor the auth architecture","cwd":"/tmp"}' | python3 "$DEST/hooks/tsi_route.py" | grep -q "T2" \
  && echo "OK: hook routes T2" || { echo "FAIL: hook"; exit 1; }
echo '{"prompt":"fix this button color","cwd":"/tmp"}' | python3 "$DEST/hooks/tsi_route.py" | grep -q . \
  && { echo "FAIL: T1 should be silent"; exit 1; } || echo "OK: T1 silent"
echo "Done. Restart Claude Code. Report: python3 $DEST/hooks/tsi_report.py"
