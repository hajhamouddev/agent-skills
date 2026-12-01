#!/usr/bin/env python3
"""Token Saving Intelligence — UserPromptSubmit hook.
Local keyword classifier: no API calls, ~0 latency. Injects a short routing
note only when the task should NOT stay on the default main model (T1 = silent).
"""
import json, os, re, sys, time

ECODE = os.environ.get("ECODE", os.path.expanduser("~/Documents/Ecode"))
DELEGATE = f"{ECODE}/team/delegate.sh"

try:
    data = json.load(sys.stdin)
except Exception:
    sys.exit(0)

prompt = (data.get("prompt") or "").strip()
if not prompt or prompt.startswith("/"):
    sys.exit(0)
low = prompt.lower()

def has(words):
    return any(w in low for w in words)

T2 = ["architect", "architecture", "security", "vulnerab", "refactor", "race condition",
      "deadlock", "memory leak", "performance", "optimi", "schema", "migration", "design system",
      "root cause", "معمار", "أمان", "امان", "ثغر", "اختراق", "خطة كاملة", "مشكلة صعبة",
      "تحسين الأداء", "قاعدة البيانات", "هيكلة", "ريفاكتور"]
RESEARCH = ["research", "compare", "summarize", "summarise", "translate", "draft", "caption",
            "article", "blog", "بحث", "ابحث", "قارن", "لخص", "لخّص", "ترجم", "مقال", "كابشن", "بوست", "منشور"]
DESIGN = ["canva", "poster", "flyer", "banner", "thumbnail", "instagram post", "story design",
          "بوستر", "تصميم بسيط", "بانر", "ستوري", "صورة إعلان", "اعلان"]
BULK = ["boilerplate", "scaffold", "crud", "generate tests", "unit tests for all", "for every file",
        "all files", "كل الملفات", "قوالب", "سكافولد"]
CODE = ["implement", "feature", "bug", "debug", "error", "traceback", "function", "class ", "component", "endpoint", "build a", "write code", "fix the", "refactor",
        "flutter", "django", "react", "next.js", "صلح", "صلّح", "برمج", "اكتب كود", "خطأ", "ميزة", "كومبوننت"]
T0 = ["what is", "where is", "git status", "rename", "typo", "format ", "list ", "which file",
      "version", "شو هو", "شو يعني", "وين", "سمّي", "غير اسم", "خطأ إملائي"]

forced = re.match(r"^\[(haiku|sonnet|opus|gemini|opencode|canva|skip)\]", low)
if forced:
    tier = {"haiku": "T0", "sonnet": "T1", "opus": "T2", "gemini": "EXT-research",
            "opencode": "EXT-bulk-code", "canva": "EXT-design", "skip": "SKIP"}[forced.group(1)]
elif has(DESIGN):
    tier = "EXT-design"
elif has(T2) or len(prompt) > 2500:
    tier = "T2"
elif has(RESEARCH):
    tier = "EXT-research"
elif has(BULK):
    tier = "EXT-bulk-code"
elif has(CODE):
    tier = "T1"
elif has(T0) and len(prompt) < 300:
    tier = "T0"
else:
    tier = "T1"

def pick(provider, kind):
    """Model id from team/models.json (built by `llm.py list`), so new models are used automatically."""
    try:
        d = json.load(open(f"{ECODE}/team/models.json")).get("defaults", {}).get(provider, {})
        return d.get(kind) or "default"
    except Exception:
        return "default (run team/llm.py list)"

KIND = "long-context" if len(prompt) > 2500 or has(["long doc", "pdf", "whole", "كامل", "ملف طويل"]) else (
       "reasoning" if has(T2) else "fast")

NOTES = {
    "T0": "Trivial task. Answer in ≤5 lines, or hand tool work to subagent `tsi-haiku`. Read nothing extra.",
            "T2": "Hard task. Plan first (Plan Mode / subagent `tsi-opus-architect`), then execute steps with `tsi-sonnet-builder` or `tsi-haiku`.",
    "EXT-research": f"Delegate to Gemini (CLI, AI Pro login): `{DELEGATE} gemini \"<task card>\"`; on failure it falls back to OpenCode ({pick('opencode', KIND)}) then tsi-sonnet-builder. Read the printed inbox file; you only review.",
    "EXT-bulk-code": f"Delegate bulk code to OpenCode Go: `TASK_KIND=code {DELEGATE} opencode \"<task card>\"` (model {pick('opencode', 'code')} via team/llm.py; auto-fallback to tsi-sonnet-builder; `TASK_KIND=fast|reasoning|long-context` picks another registry model). You review the diff.",
    "EXT-design": "Use the Canva MCP (brand kit first); save/share via Google Drive MCP. Don't hand-build visuals.",
}

try:
    os.makedirs(f"{ECODE}/logs", exist_ok=True)
    with open(f"{ECODE}/logs/tsi-routing.ndjson", "a") as f:
        f.write(json.dumps({"t": int(time.time()), "tier": tier, "len": len(prompt),
                            "cwd": data.get("cwd", "")}) + "\n")
except Exception:
    pass

if tier in NOTES:
    print(json.dumps({"hookSpecificOutput": {
        "hookEventName": "UserPromptSubmit",
        "additionalContext": f"[TSI route: {tier}] {NOTES[tier]} (skill: token-saving-intelligence)"}}))
sys.exit(0)
