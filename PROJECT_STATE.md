# Project state

**Current stage** — 8 of 8, final audit · 21 December 2026 UTC

**Stage status** — AWAITING USER ACTION

## Completed and confirmed

- **First Day Fund** targets Main Track and Budget Deployment. [Kaggle](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview) deadline 28 February 2027 at 23:59 UTC, 1 March at 07:59 MYT. Video screens the Top 100. Keep links live through judging. Never access live PetFinder.my.
- [Austin intake metadata](https://data.austintexas.gov/api/views/wter-evkm.json) confirms Public Domain. Both snapshots reconcile against 53,615 stray cat and 63,869 stray dog admissions.

## Locked scope

One weekly appeal for first-day stray cat and dog care. Browser forecasts drive a capped gap after commitments. Editable historical replays, simulated checkout and outcome reveal. Static hosting, MIT code and CC BY 4.0 documentation. No live transactions, accounts or personal data. Keep assumed costs and gifts separate from admissions. See [submission criteria](PROJECT_BLUEPRINT.md).

## Verified inputs

[Weekly CSV](DATA_REPORT.md) SHA-256 `356799f80d18807687ece70a73128874142ae5daec7f0c62f5685c681a14d9ff` reproduced. Preserve all 1,012 rows, date-aligned features and Sunday splits. Each species has 364 train, 45 validation, 42 calibration and 55 test weeks. Eleven unknown days and dependent windows were excluded.

## Stage 3 results

- All fits converged. 2022 MAE selected the models. Cat Poisson α=0.01 scored 17.929 and Dog Poisson α=1.0 scored 13.147. Both beat B1 (four-week mean) and B2 (52-week lag). No later refitting.
- Test MAE was 24.304 for cats and 10.895 for dogs. B1 beat both. The 2023 calibration rank was 35/42. Test coverage reached 40/55 cats and 45/55 dogs. Dog surge performance is unknown. There were no qualifying weeks.
- Illustrative pooled gap MAE was USD 682.11 versus B1 782.29 and B2 778.33. Opposing biases may offset. No evidence of donation conversion. Export reproduced exactly.

Frozen [model](artifacts/model.json) SHA-256 `265a3cb99fb050b1f8937d5abde3c837f8155809a6dc589b49db2dc22b281b3f`. See [MODEL_REPORT.md](MODEL_REPORT.md) and [src/train_model.py](src/train_model.py).

## Stage 5 results

- `python3 -B src/evaluate_economics.py` reproduced the original MAEs, 21 method/scenario combinations and 15 [donation projections](ECONOMICS_REPORT.md).
- ML had lower pooled MAE in all seven retrospective cases. Gains over B1 ranged from 6.52% to 12.81%, over B2 from 4.02% to 18.44%. Original ML under-asked 29/55 weeks.
- Static demo estimate $0 per 1,000 monthly active users on GitHub Pages. At 1% giving $10 each, hypothetical $100 gross leaves $89 after assumed fees and administration. Demo raised $0. No partnership or demand validation.

## Stage 6 optimization

[GitHub](https://github.com/EBookDigital/FirstDayFund) and [public demo](https://ebookdigital.github.io/FirstDayFund/) use Pages on main at root. App tree `44febc9` matches gh-pages. [Optimization](STAGE6_OPTIMIZATION_REPORT.md) and [deployment tests](TEST_DEPLOYMENT_REPORT.md) cover HTTPS, simulations, recovery and browser emulation. 18/18 tests, 65,764 asset bytes, 66,070 bytes including redirect, six requests, 770 ms median across five runs.

Human and shelter validation **PENDING**. Invite 5–10 consenting adults and an independent shelter representative using the [protocol](USER_VALIDATION.md).

## Stage 7

**AWAITING USER ACTION**. The [notebook](submission/First_Day_Fund.ipynb), [Writeup](submission/KAGGLE_WRITEUP.md), [media](submission/media/), [script](submission/DEMO_SCRIPT.md) and [173-second video](submission/First_Day_Fund_Demo.mp4) are in GitHub. No verified Kaggle Notebook or YouTube URL. No entry submitted.

## Stage 8

Verified `f01ee46` and [final package](https://github.com/EBookDigital/FirstDayFund/tree/c7b84b0952b824b974c60b3cb74bb3e252343fdd/submission). Both hashes reproduced from raw inputs in isolation. Two offline notebook runs passed. The run with Node matched all 30 saved outputs across 22 code cells including six figures. 18/18 tests and all seven budgets reproduced. Rechecked signed-out public assets, browser journeys and failure recovery. All eight zero-need weeks triggered simulated appeals of USD 436–1,740. Updated the opening, risk and AI disclosures. Final Writeup has 1,391 words. Verified 27 lower weekly errors, 27 higher and one tie against B2. Host confirms automatic category award consideration. [Audit](submission/FINAL_AUDIT_REPORT.md) estimates 68–79/100 internally, conditional on eligibility and publication.

[Owner checklist](submission/FINAL_SUBMISSION_CHECKLIST.md) covers registration, identity, team, rights and outstanding links. Publish Kaggle early, before the unconfirmed 22 February 2027 07:59:59 MYT cutoff. Verify both public URLs signed out. No final submission without explicit approval. [Latest SHA](https://api.github.com/repos/EBookDigital/FirstDayFund/commits/main).
