# Project state

**Current stage** — 7 of 8, competition submission materials · 20 December 2026 UTC

**Stage status** — AWAITING USER ACTION

## Completed and confirmed

- **First Day Fund** targets Main Track and Budget Deployment. [Kaggle](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview) deadline 28 February 2027 at 23:59 UTC. Video screens the Top 100. Keep links live through judging. Never access live PetFinder.my.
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

## Reproduce

Follow [README](README.md). Both model copies match.

## Stage 5 results

- `python3 -B src/evaluate_economics.py` reproduced the original MAEs, 21 method/scenario combinations and 15 [donation projections](ECONOMICS_REPORT.md).
- ML had lower pooled MAE in all seven retrospective cases. Gains over B1 ranged from 6.52% to 12.81%, over B2 from 4.02% to 18.44%. Original ML under-asked 29/55 weeks.
- Static demo estimate $0 per 1,000 monthly active users on GitHub Pages. At 1% giving $10 each, hypothetical $100 gross leaves $89 after assumed fees and administration. Demo raised $0. No partnership or demand validation.

## Stage 6 optimization

[GitHub](https://github.com/EBookDigital/FirstDayFund) and [public demo](https://ebookdigital.github.io/FirstDayFund/) use Pages on main at root. App tree `44febc9` matches gh-pages. [Optimization](STAGE6_OPTIMIZATION_REPORT.md) and [deployment tests](TEST_DEPLOYMENT_REPORT.md) cover HTTPS, simulations, recovery and browser emulation. 18/18 tests, 65,764 asset bytes, 66,070 bytes including redirect, six requests, 770 ms median across five runs.

Human and shelter validation **PENDING**. Invite 5–10 consenting adults and an independent shelter representative using the [protocol](USER_VALIDATION.md). No outreach sent.

## Stage 7

Recovered unpublished drafts against `836ad57`. [Notebook](submission/First_Day_Fund.ipynb) refreshed for the optimized app. Two local CPU runs passed, including offline without Node. 22/22 code cells, six figures and exact data/model hashes. Exclude submission materials from the Pages build. No entry submitted.

[Writeup](submission/KAGGLE_WRITEUP.md) revised to 1,348 words including the cost decomposition, eight false appeals, test limitations and updated deployment measurements.

Original 1920 × 1080 cover retained. Reviewed four new [screenshots](submission/media/) from the verified public app, including the paired outcome and methodology views.

[Script](submission/DEMO_SCRIPT.md) and [video](submission/First_Day_Fund_Demo.mp4) use a fresh public recording, 318 narrated words and captions. 173 s at 1080p. Full FFmpeg decode and six Chromium playback points passed. Published to [GitHub](https://github.com/EBookDigital/FirstDayFund/tree/main/submission) through `c9d9b27`. All nine content files matched anonymous downloads.

[Checklist](submission/SUBMISSION_CHECKLIST.md) contains the official checks and owner steps. Publish the offline notebook on Kaggle and the MP4 on YouTube. Return both public URLs for verification. No Stage 8 work started.
