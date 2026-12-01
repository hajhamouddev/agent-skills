# Working and delivering
**Prototype first** for any new look (HTML, standalone folder), owner picks, then the real code, then the gate.
**Gate for real code**: Node 26, npm test, check 0 errors, build 0 warnings, smoke off and on, real-browser walk on seeded AND order-filled data, themed stores unchanged, live-data copy QA before a release.
**Verify three times**: tests, own eyes in a browser, independent pass over the diff. Re-measure after a fix; delete the fix if the measurement does not move.
**Browser**: headless only, never a new visible window; close what you open; kill only exact PIDs (a pattern kill once hit its own shell).
**Preview pack**: Desktop/معاينة-الحركة/<name>/ with stills + H.264 yuv420p +faststart mp4 + a live local link. Say what was not checked.
**Deploy**: only after the owner's OK, guarded script, one change set, quiet hour, live links checked after.
**Agents**: agy on its best model (owner) builds prototypes; claude1 reviews and fixes; one owner per folder; cards name this skill. Merchants are never forced through a step.
