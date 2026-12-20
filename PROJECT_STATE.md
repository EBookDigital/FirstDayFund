# Project state

**Current stage** — 6 of 8, competitive optimization · 20 December 2026 UTC  
**Stage status** — COMPLETE

## Completed and confirmed

- **First Day Fund** targets Main Track and Budget Deployment. [Kaggle](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview) deadline 28 February 2027 at 23:59 UTC. Video screens the Top 100. Keep links live through judging. Never access live PetFinder.my.
- [Austin intake metadata](https://data.austintexas.gov/api/views/wter-evkm.json) confirms Public Domain. Both snapshots reconcile against 53,615 stray cat and 63,869 stray dog admissions.

## Locked scope

One weekly appeal for first-day stray cat and dog care. Browser forecasts drive a capped gap after commitments. Editable historical replays, simulated checkout and outcome reveal. Static hosting, MIT code and CC BY 4.0 documentation. No live transactions, accounts or personal data. Keep assumed costs and gifts separate from admissions. See [submission criteria](PROJECT_BLUEPRINT.md).

## Verified inputs

Offline preparation from the two original snapshots reproduced the [DATA_REPORT.md](DATA_REPORT.md) checksum. Preserve all 1,012 rows, date-aligned features and Sunday splits. Each species has 364 train, 45 validation, 42 calibration and 55 test weeks. Eleven unknown days and dependent windows were excluded.

## Stage 3 results

- All fits converged. 2022 MAE selected the models. Cat Poisson α=0.01 scored 17.929 and Dog Poisson α=1.0 scored 13.147. Both beat B1 (four-week mean) and B2 (52-week lag). No later refitting.
- Test MAE was 24.304 for cats and 10.895 for dogs. B1 beat both. The 2023 calibration rank was 35/42. Test coverage reached 40/55 cats and 45/55 dogs. Dog surge performance is unknown. There were no qualifying weeks.
- Illustrative pooled gap MAE was USD 682.11 versus B1 782.29 and B2 778.33. Opposing biases may offset. No evidence of donation conversion. Reproduction matched the JSON byte-for-byte. Inference agreed within 5.69e-14 and money matched exactly.

Frozen [model](artifacts/model.json) SHA-256 `265a3cb99fb050b1f8937d5abde3c837f8155809a6dc589b49db2dc22b281b3f`. See [MODEL_REPORT.md](MODEL_REPORT.md) and [src/train_model.py](src/train_model.py).

## Stage 4 application

Serve the five [static files](app/) using `python3 -m http.server 3000 --bind 127.0.0.1 --directory app` and open `http://127.0.0.1:3000/`. The 4,257-byte schema 1 model copy matches the canonical artifact.

## Stage 5 results

- `python3 -B src/evaluate_economics.py` reproduced the original MAEs, 21 method/scenario combinations and 15 [donation projections](ECONOMICS_REPORT.md).
- ML had lower pooled MAE in all seven retrospective cases. Gains over B1 ranged from 6.52% to 12.81%, over B2 from 4.02% to 18.44%. Original ML under-asked 29/55 weeks.
- Static demo estimate $0 per 1,000 monthly active users on GitHub Pages. At 1% giving $10 each, hypothetical $100 gross leaves $89 after assumed fees and administration. Demo raised $0. No partnership or demand validation.

## Stage 6 optimization

Recovered main `262d43a` and `gh-pages` `87563e4` with identical app trees. Only state edits and local unpublished drafts existed. Drafts preserved.

[GitHub](https://github.com/EBookDigital/FirstDayFund) and [public demo](https://ebookdigital.github.io/FirstDayFund/) use Pages on main at root. The redirect opens app/. Release `13f6b09` added the mobile gap, fees, retry and cost scenarios.

[Optimization report](STAGE6_OPTIMIZATION_REPORT.md) and [deployment tests](TEST_DEPLOYMENT_REPORT.md) record the current findings. Release `3bf1e65` added comparison tables and shelter workflow. Public release `a911415` and `gh-pages` `fe70526` share the five-file tree `44febc9`. Verified HTTPS, same-origin assets and interactive forecasts, gifts, recovery and evidence in Chromium, Firefox and WebKit emulation. Physical devices, assistive technology and ten-second comprehension remain unverified.

18/18 Node tests and seven economic scenarios passed. Both frozen hashes match. Five app assets total 65,764 bytes. Six requests including redirect total 66,070 bytes. Median of five public runs increased from 727 to 770 ms. No deployment action is required. Metadata and Actions permissions were unavailable.

Human and shelter validation **PENDING**. Owner can invite 5–10 adults and one independent shelter representative using the [anonymous protocol](USER_VALIDATION.md). No outreach sent. Recheck any older draft figures and screenshots only when the next stage is authorized.
