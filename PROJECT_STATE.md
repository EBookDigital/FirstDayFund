# Project state

**Current stage** — 6 of 8, competitive optimization · 20 December 2026 UTC  
**Stage status** — PARTIAL

## Completed and confirmed

- **First Day Fund** targets Main Track and Budget Deployment. [Kaggle](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview) deadline 28 February 2027 at 23:59 UTC. Video screens the Top 100. Keep links live through judging. Never access live PetFinder.my.
- [Austin intake metadata](https://data.austintexas.gov/api/views/wter-evkm.json) confirms Public Domain. Both snapshots reconcile against 53,615 stray cat and 63,869 stray dog admissions.

## Locked scope

One weekly appeal for first-day stray cat and dog care. Browser forecasts drive a capped gap after commitments. Editable historical replays, simulated checkout and outcome reveal. Static hosting, MIT code and CC BY 4.0 documentation. No live transactions, accounts or personal data. Keep assumed costs and gifts separate from admissions. See [submission criteria](PROJECT_BLUEPRINT.md).

## Verified inputs

The two original CSVs in `data/raw/` and [src/prepare_data.py](src/prepare_data.py) reproduced [weekly_forecasting.csv](data/processed/weekly_forecasting.csv) offline with the exact [DATA_REPORT.md](DATA_REPORT.md) checksum. Preserve all 1,012 rows, date-aligned features and Sunday splits. Each species has 364 train, 45 validation, 42 calibration and 55 test weeks. Eleven unknown days and dependent windows were excluded.

## Stage 3 results

- All six training-only fits converged. Freeze by 2022 MAE. Cat Poisson α=0.01 scored 17.929 and Dog Poisson α=1.0 scored 13.147. Both beat B1 (four-week mean) and B2 (52-week lag). No later refitting.
- Test MAE was 24.304 for cats and 10.895 for dogs. B1 beat both. The 2023 calibration rank was 35/42. Test coverage reached 40/55 cats and 45/55 dogs. Dog surge performance is unknown. There were no qualifying weeks.
- Illustrative pooled gap MAE was USD 682.11 versus B1 782.29 and B2 778.33. Opposing biases may offset. No evidence of donation conversion. Reproduction matched the JSON byte-for-byte. Inference agreed within 5.69e-14 and money matched exactly.

Frozen [model](artifacts/model.json) SHA-256 `265a3cb99fb050b1f8937d5abde3c837f8155809a6dc589b49db2dc22b281b3f`. See [MODEL_REPORT.md](MODEL_REPORT.md) and [src/train_model.py](src/train_model.py).

## Stage 4 application

Serve the five [static files](app/) using `python3 -m http.server 3000 --bind 127.0.0.1 --directory app` and open `http://127.0.0.1:3000/`. The 4,257-byte schema 1 model copy matches the canonical artifact.

## Stage 5 results

- `python3 -B src/evaluate_economics.py` reproduced the original MAEs, 21 method/scenario combinations and 15 [donation projections](ECONOMICS_REPORT.md).
- ML had lower pooled MAE in all seven retrospective cases. Gains over B1 ranged from 6.52% to 12.81%, over B2 from 4.02% to 18.44%. Original ML under-asked 29/55 weeks.
- Static demo estimate $0 per 1,000 monthly active users on GitHub Pages. At 1% giving $10 each, hypothetical $100 gross leaves $89 after assumed fees and administration. Demo raised $0. No partnership or demand validation.

## Stage 6 checkpoint

- [Verification report](TEST_DEPLOYMENT_REPORT.md) records both unchanged hashes and all seven scenarios. Fixed the method button name and explicit live announcements in `app/index.html`. `node --test tests/app.test.mjs` passed 13 original plus two new tests. Four fixtures matched within 5.69e-14 with exact cents.
- Six local and four public journeys passed in Chromium, Firefox and WebKit at 320–1366 px. Five app files total 59,243 bytes. Verified the 306-byte root redirect, HTTPS, MIME types, identical asset bytes, fresh forecasts and simulated receipts. No physical devices or screen reader tests.

## Public release

[Repository](https://github.com/EBookDigital/FirstDayFund) and [live demo](https://ebookdigital.github.io/FirstDayFund/) verified without login. Merged owner history `6d099a7` with `a273b08` without force. Tested Pages release `d7141b5` uses `main` root with Jekyll exclusions and redirect to `app/`. Published `gh-pages` commit `87563e4` matches `main:app`.

Human and shelter validation **PENDING**. No participants or outreach. See [owner protocol](USER_VALIDATION.md).

## Stage 6 recovery

Recovered main `262d43a` and `gh-pages` `87563e4` with identical app trees. Only the state file had tracked edits. Preserved unpublished notebook, Writeup, media and script drafts locally. Later-stage work paused. No application changes were outstanding. Pages still serves main at root. Verified mobile balance link, fee illustration, cost scenarios and historical gap comparison. 17 Node checks passed. Evidence and public verification pending.
