# SmartSpend Plan

- Data flow: `bank.csv` -> `src/csv.js` (validate + dedupe) -> `src/store.js` (`expenses.json`) -> `src/report.js` & `server.js` -> `public/` dashboard.
- Money: `src/money.js` parses rupees to integer paise (no float rounding bugs) and formats with `en-IN`.
- Brain: `src/brain.js` trains a custom Naive Bayes classifier only on `training.csv` and `confirmed: true` expenses.
- Exam: holds out every 5th example in `exam()` to measure accuracy without data leakage.
- CLI: `cli.js` uses `node:util` `parseArgs` for `add`, `list`, `import`, `report`, and `brain`.
- Web API: `server.js` serves `public/` and exposes `/api/months`, `/api/summary`, `/api/expenses`, and `/api/guess`.
- UI: `public/` renders month selector, 3 KPIs, clickable category bars, live guess input (stale-response guard), and expense table.
- Git workflow: one branch/PR per milestone; keep `test/*.test.js` untouched.