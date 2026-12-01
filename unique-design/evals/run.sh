#!/usr/bin/env bash
# Usage: evals/run.sh <case-dir> <label>
# Runs one eval case headless, the same way the Task 1 baseline ran, into eval-runs/skill/<case>-<label>/.
# The prompt is the case's prompt.md without its frontmatter. Writes response.md and meta.txt.
set -euo pipefail
repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
case_dir="$repo/$1"
out="$repo/eval-runs/skill/$(basename "$1")-$2"
mkdir -p "$out"
prompt="$(awk 'BEGIN{n=0} /^---$/{n++; next} n>=2{print}' "$case_dir/prompt.md")"
cd "$out"
claude -p "$prompt" \
  --allowedTools "Read,Write,Edit,Glob,Grep,Bash,WebSearch,WebFetch,Skill,Agent" \
  --permission-mode acceptEdits --output-format json > run.json 2> run.err || true
node -e '
  const fs = require("fs");
  const r = JSON.parse(fs.readFileSync("run.json", "utf8"));
  fs.writeFileSync("response.md", r.result ?? "");
  fs.writeFileSync("meta.txt", `cost ${r.total_cost_usd}\nturns ${r.num_turns}\nms ${r.duration_ms}\nsession ${r.session_id}\nerror ${r.is_error}\n`);
  console.log(fs.readFileSync("meta.txt", "utf8"));
'
