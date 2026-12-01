# unique-design

A Claude Code skill for the concept phase of a website: it finds a concept in the client's own world and turns it into a binding component sheet before any build. See `SKILL.md`; the design is in `docs/superpowers/specs/2026-10-01-unique-design-skill-design.md`.

## Install

    ln -s "$PWD" ~/.claude/skills/unique-design
    ln -s "$PWD" ~/.claude-work/skills/unique-design

## Test

    node --test 'scripts/test/*.test.mjs'

## Quality eval

`evals/QUALITY.md`: before adopting a change that claims to improve quality, build pages with and without it and let the owner judge them blind (`scripts/eval-pairs.mjs`).

## Evals

    evals/run.sh evals/concept-charity 1      # one headless run of a case, into eval-runs/skill/
    evals/run.sh evals/concept-company 1
    evals/run.sh evals/pressure-quick 1

Each run is a full headless `claude -p` session (about $13–25 and 25–40 minutes with the skill). Grade the `response.md` files against `evals/<case>/graders/` with a fresh judge, labels shuffled. The no-skill baseline and the results are in `evals/BASELINE.md` and `evals/RESULTS.md`. (`claude plugin eval` does not fit: this is a plain skill, not a plugin, and its no-plugin arm would still load the symlinked skill.)
