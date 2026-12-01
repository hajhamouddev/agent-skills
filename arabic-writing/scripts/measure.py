#!/usr/bin/env python3
"""
Tier-1 Arabic style metrics — standard library only, no installs.

Measures the seven stylometric signals that do NOT require morphological analysis,
so you can build a real baseline before setting up CAMeL Tools.

    py measure.py corpus/                      # measure a folder, print the table
    py measure.py corpus/ -o baseline.json     # save a baseline
    py measure.py draft.txt -b baseline.json   # check one text against the baseline

Input: UTF-8 .txt files. One document per file. Blank line = paragraph break.
"""

import argparse
import json
import re
import statistics
import sys
import unicodedata
from pathlib import Path

# ---------------------------------------------------------------- normalisation

TATWEEL = "ـ"
DIACRITICS = re.compile("[ً-ْٰٓ-ٕ]")
BIDI_CTRL = re.compile("[‎‏‪-‮⁦-⁩؜]")
ARABIC_RANGE = re.compile("[؀-ۿ]")

# Sentence terminators. NOTE: the Arabic comma (،) is deliberately NOT here —
# it is an intra-sentential connector, not a boundary.
# A full stop directly followed by a Latin letter or digit is inside a token — example.com,
# 93.184.215.14, v2.1 — not a sentence boundary. Splitting there manufactured 1-4 word
# "sentences" and inflated the short-sentence rate wherever prose mentions domains or IPs.
SENT_END = re.compile(r"(?:[!?؟؛…]|\.(?![A-Za-z0-9]))+")

PUNCT_STRIP = " \t\r\n.,!?:;،؛؟…()[]{}«»\"'‘’“”-–—/\\"


def normalize(text: str) -> str:
    text = unicodedata.normalize("NFC", text)
    text = BIDI_CTRL.sub("", text)
    text = text.replace(TATWEEL, "")
    text = DIACRITICS.sub("", text)
    return text


# ---------------------------------------------------------------- segmentation

# Minimum words for a block to count as prose. Below this it is a heading, a caption,
# a nav crumb, or a list item - all of which are nominal fragments that would deflate
# the verb-initial ratio and distort sentence-length stats.
PROSE_MIN_WORDS = 15


def paragraphs(text: str, prose_only: bool = True):
    for block in re.split(r"\n\s*\n", text):
        block = block.strip()
        if not block:
            continue
        if prose_only and len(block.split()) < PROSE_MIN_WORDS:
            continue
        yield block


def sentences(block: str):
    """Split on terminal punctuation. Arabic under-punctuates, so this
    UNDER-counts sentences in poorly punctuated text — see README caveat."""
    for part in SENT_END.split(block):
        part = part.strip()
        if part:
            yield part


def tokens(s: str):
    out = []
    for raw in s.split():
        t = raw.strip(PUNCT_STRIP)
        if t:
            out.append(t)
    return out


def is_arabic(tok: str) -> bool:
    return bool(ARABIC_RANGE.search(tok))


# ---------------------------------------------------------------- signal lexicons

ANALYTIC_PASSIVE = re.compile(r"(?<![؀-ۿ])(تم|تمت|يتم|تتم|جرى|جرت|يجري|تجري)(?![؀-ۿ])")

EXISTENTIAL = re.compile(r"(?<![؀-ۿ])(هناك|هنالك|يوجد|توجد|ثمة)(?![؀-ۿ])")

# Independent subject pronouns — the verb already inflects, so these are usually imported.
PRONOUNS = re.compile(r"(?<![؀-ۿ])(هو|هي|هم|هن|نحن|أنا|أنت|أنتم|أنتن)(?![؀-ۿ])")

# Analytic adverb: بشكل / بصورة / بطريقة / على نحو + adjective
ANALYTIC_ADVERB = re.compile(r"(?<![؀-ۿ])(بشكل|بصورة|بطريقة|على نحو)(?![؀-ۿ])")

# Multi-word "heavy" connectives. Deliberately excludes و and ف: native Arabic
# conjoins heavily with those, and stripping them is itself a translationese move.
HEAVY_CONNECTIVES = [
    "بالإضافة إلى ذلك", "علاوة على ذلك", "فضلا عن ذلك", "فضلاً عن ذلك",
    "من الجدير بالذكر", "تجدر الإشارة إلى", "يشار إلى", "من المهم الإشارة",
    "من ناحية أخرى", "من جهة أخرى", "على صعيد آخر", "في هذا الصدد",
    "في هذا السياق", "من هذا المنطلق", "في ضوء ما تقدم", "بناء على ما سبق",
    "نتيجة لذلك", "وبالتالي", "مما لا شك فيه", "يمكن القول إن",
    "في الختام", "على سبيل المثال لا الحصر", "في إطار", "على صعيد",
    "فيما يتعلق", "بالنسبة لـ", "من شأنه أن", "الأمر الذي",
]
CONNECTIVE_RE = re.compile("|".join(re.escape(c) for c in HEAVY_CONNECTIVES))

# Filler that should simply be deleted (subset of the above, tracked separately).
DELETE_LIST = re.compile("|".join(re.escape(c) for c in [
    "تجدر الإشارة إلى", "من الجدير بالذكر", "يمكن القول إن",
    "مما لا شك فيه", "في ضوء ما تقدم", "في هذا الصدد", "من هذا المنطلق",
]))


def per_1000(count: int, total_tokens: int) -> float:
    return round(count / total_tokens * 1000, 2) if total_tokens else 0.0


# ---------------------------------------------------------------- measurement

def measure_text(text: str) -> dict:
    text = normalize(text)

    sent_lengths, para_sent_counts = [], []
    waw_initial = 0
    all_tokens = []

    for block in paragraphs(text):
        sents = list(sentences(block))
        if not sents:
            continue
        para_sent_counts.append(len(sents))
        for s in sents:
            toks = tokens(s)
            if not toks:
                continue
            sent_lengths.append(len(toks))
            all_tokens.extend(toks)
            first = toks[0]
            if first.startswith("و") and len(first) > 1:
                waw_initial += 1

    n_tok = len(all_tokens)
    n_sent = len(sent_lengths)
    if not n_sent:
        return {}

    arabic_tokens = [t for t in all_tokens if is_arabic(t)]

    def pct(p):
        return round(percentile(sent_lengths, p), 1)

    return {
        "tokens": n_tok,
        "sentences": n_sent,
        "paragraphs": len(para_sent_counts),
        "arabic_token_share": round(len(arabic_tokens) / n_tok, 3) if n_tok else 0,

        "sent_len_mean": round(statistics.fmean(sent_lengths), 1),
        "sent_len_median": round(statistics.median(sent_lengths), 1),
        "sent_len_p10": pct(10),
        "sent_len_p25": pct(25),
        "sent_len_p75": pct(75),
        "sent_len_p90": pct(90),
        "sent_len_max": max(sent_lengths),
        "pct_sent_under_10w": round(sum(1 for x in sent_lengths if x < 10) / n_sent * 100, 1),
        "pct_sent_over_25w": round(sum(1 for x in sent_lengths if x > 25) / n_sent * 100, 1),
        "pct_sent_over_30w": round(sum(1 for x in sent_lengths if x > 30) / n_sent * 100, 1),

        "sents_per_para_mean": round(statistics.fmean(para_sent_counts), 1),

        "waw_initial_sent_pct": round(waw_initial / n_sent * 100, 1),

        "analytic_passive_per_1k": per_1000(len(ANALYTIC_PASSIVE.findall(text)), n_tok),
        "existential_per_1k": per_1000(len(EXISTENTIAL.findall(text)), n_tok),
        "pronoun_per_1k": per_1000(len(PRONOUNS.findall(text)), n_tok),
        "analytic_adverb_per_1k": per_1000(len(ANALYTIC_ADVERB.findall(text)), n_tok),
        "heavy_connective_per_1k": per_1000(len(CONNECTIVE_RE.findall(text)), n_tok),
        "delete_list_per_1k": per_1000(len(DELETE_LIST.findall(text)), n_tok),
    }


def percentile(values, p):
    if not values:
        return 0.0
    xs = sorted(values)
    k = (len(xs) - 1) * (p / 100)
    lo, hi = int(k), min(int(k) + 1, len(xs) - 1)
    return xs[lo] + (xs[hi] - xs[lo]) * (k - lo)


# ---------------------------------------------------------------- corpus driver

# Metrics where a HIGHER value is the warning sign.
HIGHER_IS_WORSE = {
    "sent_len_mean", "sent_len_p90", "pct_sent_over_25w", "pct_sent_over_30w",
    "analytic_passive_per_1k", "existential_per_1k", "pronoun_per_1k",
    "analytic_adverb_per_1k", "heavy_connective_per_1k", "delete_list_per_1k",
    "sents_per_para_mean",
}
# Metrics where a LOWER value is the warning sign.
LOWER_IS_WORSE = {"waw_initial_sent_pct", "pct_sent_under_10w"}

REPORT_ORDER = [
    "sent_len_mean", "sent_len_median", "sent_len_p90", "sent_len_max",
    "pct_sent_under_10w", "pct_sent_over_25w", "pct_sent_over_30w",
    "sents_per_para_mean", "waw_initial_sent_pct",
    "heavy_connective_per_1k", "delete_list_per_1k",
    "analytic_passive_per_1k", "existential_per_1k",
    "pronoun_per_1k", "analytic_adverb_per_1k",
]


def measure_corpus(paths):
    docs = []
    for p in paths:
        try:
            raw = p.read_text(encoding="utf-8")
        except (UnicodeDecodeError, OSError) as e:
            print(f"  skipped {p.name}: {e}", file=sys.stderr)
            continue
        m = measure_text(raw)
        if not m:
            print(f"  skipped {p.name}: no sentences found", file=sys.stderr)
            continue
        if m["arabic_token_share"] < 0.5:
            print(f"  skipped {p.name}: only {m['arabic_token_share']:.0%} Arabic tokens",
                  file=sys.stderr)
            continue
        m["_file"] = p.name
        docs.append(m)
    return docs


def aggregate(docs):
    """Corpus-level distribution: for each metric, the spread ACROSS documents.
    The p10/p90 of that spread is what your gate thresholds should be."""
    out = {"n_docs": len(docs),
           "total_tokens": sum(d["tokens"] for d in docs),
           "total_sentences": sum(d["sentences"] for d in docs),
           "metrics": {}}
    for key in REPORT_ORDER:
        vals = [d[key] for d in docs if key in d]
        if not vals:
            continue
        out["metrics"][key] = {
            "mean": round(statistics.fmean(vals), 2),
            "median": round(statistics.median(vals), 2),
            "p10": round(percentile(vals, 10), 2),
            "p90": round(percentile(vals, 90), 2),
        }
    return out


def print_baseline(agg):
    print(f"\n  {agg['n_docs']} documents  |  {agg['total_tokens']:,} tokens  |  "
          f"{agg['total_sentences']:,} sentences\n")
    if agg["n_docs"] < 30:
        print("  ** Fewer than 30 documents. Treat these as indicative, not a baseline. **\n")
    print(f"  {'metric':<26} {'p10':>8} {'median':>8} {'p90':>8}")
    print(f"  {'-'*26} {'-'*8} {'-'*8} {'-'*8}")
    for key in REPORT_ORDER:
        if key not in agg["metrics"]:
            continue
        m = agg["metrics"][key]
        print(f"  {key:<26} {m['p10']:>8} {m['median']:>8} {m['p90']:>8}")
    print()


def print_gates(agg):
    print("  Suggested gate thresholds (from your own corpus):\n")
    for key in REPORT_ORDER:
        if key not in agg["metrics"]:
            continue
        m = agg["metrics"][key]
        if key in HIGHER_IS_WORSE:
            print(f"    {key:<26} <= {m['p90']}")
        elif key in LOWER_IS_WORSE:
            print(f"    {key:<26} >= {m['p10']}")
    print()


def check_against(doc, agg):
    # A baseline is either a native corpus (p10/p90 of real writing) or a register
    # TARGET (kind: "target") such as accessible.json, whose bounds are editorial.
    target = agg.get("kind") == "target"
    lo_word, hi_word, span = ("below target", "above target", "target range") if target \
        else ("below native", "above native", "corpus p10-p90")
    if agg.get("label"):
        print(f"\n  checking against: {agg['label']}")
    print(f"\n  {doc['tokens']:,} tokens  |  {doc['sentences']:,} sentences\n")
    print(f"  {'metric':<26} {'yours':>9} {span:>18}   verdict")
    print(f"  {'-'*26} {'-'*9} {'-'*18}   {'-'*7}")
    flags = 0
    for key in REPORT_ORDER:
        if key not in agg["metrics"] or key not in doc:
            continue
        m, v = agg["metrics"][key], doc[key]
        # Flag BOTH directions. A text can sit far outside the native range on the
        # side the skill considers "good" - over-corrected prose that no native
        # writer would produce - and one-sided gates report that as clean.
        verdict = "ok"
        if v > m["p90"]:
            verdict = "HIGH" if key in HIGHER_IS_WORSE else hi_word
            flags += 1
        elif v < m["p10"]:
            verdict = "LOW" if key in LOWER_IS_WORSE else lo_word
            flags += 1
        print(f"  {key:<26} {v:>9} {str(m['p10']) + ' - ' + str(m['p90']):>18}   {verdict}")
    print(f"\n  {flags} metric(s) outside the {span}.\n")
    return flags


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("target", type=Path, help="corpus folder, or a single .txt to check")
    ap.add_argument("-o", "--out", type=Path, help="write the baseline to JSON")
    ap.add_argument("-b", "--baseline", type=Path, help="check the target against this baseline")
    ap.add_argument("--gates", action="store_true", help="print suggested gate thresholds")
    args = ap.parse_args()

    if args.baseline:
        agg = json.loads(args.baseline.read_text(encoding="utf-8"))
        doc = measure_text(args.target.read_text(encoding="utf-8"))
        if not doc:
            sys.exit("No sentences found in the target text.")
        sys.exit(1 if check_against(doc, agg) else 0)

    paths = sorted(args.target.rglob("*.txt")) if args.target.is_dir() else [args.target]
    if not paths:
        sys.exit(f"No .txt files found under {args.target}")

    print(f"\nMeasuring {len(paths)} file(s)...")
    docs = measure_corpus(paths)
    if not docs:
        sys.exit("No usable documents.")

    agg = aggregate(docs)
    print_baseline(agg)
    if args.gates:
        print_gates(agg)
    if args.out:
        args.out.write_text(json.dumps(agg, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"  baseline written to {args.out}\n")


if __name__ == "__main__":
    main()
