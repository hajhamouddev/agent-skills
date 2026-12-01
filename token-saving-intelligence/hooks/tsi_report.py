#!/usr/bin/env python3
"""Summarize TSI routing decisions: python3 tsi_report.py [days]"""
import collections, json, os, sys, time

ECODE = os.environ.get("ECODE", os.path.expanduser("~/Documents/Ecode"))
log = f"{ECODE}/logs/tsi-routing.ndjson"
days = float(sys.argv[1]) if len(sys.argv) > 1 else 7
since = time.time() - days * 86400
c = collections.Counter()
try:
    for line in open(log):
        try:
            r = json.loads(line)
            if r.get("t", 0) >= since:
                c[r["tier"]] += 1
        except Exception:
            pass
except FileNotFoundError:
    sys.exit(f"No log yet: {log}")
total = sum(c.values()) or 1
print(f"TSI routing, last {days:g} days ({total} prompts)")
for tier, n in c.most_common():
    print(f"  {tier:<14} {n:>5}  {n*100/total:5.1f}%")

# Claude usage (ccusage, local logs, offline pricing)
import shutil, subprocess
cc = shutil.which("ccusage") or os.path.expanduser("~/.local/bin/ccusage")
if os.path.exists(cc):
    try:
        out = subprocess.run([cc, "daily", "--since", time.strftime("%Y%m%d", time.localtime(since)), "--offline"],
                             capture_output=True, text=True, timeout=60).stdout
        print("\nccusage daily:\n" + out.strip())
    except Exception as e:
        print(f"ccusage daily failed: {e}")
