# First Day Fund

**One shelter, one week, one transparent ask.** Show donors how much of next week's estimated first-day care for stray cats and dogs remains unfunded and let them contribute up to that gap.

## Competition and submission gates

Verified 20 December 2026 against Kaggle competition 179593, including published page text, track descriptions and submission settings.

- [Timeline](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/timeline) — Opened 15 December 2026. Submit before **28 February 2027, 23:59 UTC**. No separate entry or merger date was published. Recheck before merging or submitting. Keep everything available through judging, even if the anticipated 30 April 2027 announcement moves.
- [Rules A, B and C](https://www.kaggle.com/competitions/petfinder-ai-fur-good/rules) — Register individually, accept rules, complete identity verification, use one account and one team of at most five. Be at least 18 and of legal age locally unless the sponsor approves with guardian consent. Excludes residents of Crimea, DNR/LNR, Cuba, Iran and North Korea, and persons/entities subject to US export controls or sanctions. Check local law and employer consent where applicable. Competition-entity personnel generally cannot win prizes. Confirm team membership. Resubmit after a merger because it withdraws previous entries.
- [Overview](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview) and [Evaluation](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/evaluation) require working, purely digital fundraising with consequential data science and fresh inputs. No physical fulfillment. Video screening determines the Top 100 for technical review. Show the working journey early.
- [Tracks & Awards](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/tracks-and-awards) — Target **Main Track + Budget Deployment**. Both can be won together. Budget rewards the highest overall score with near-zero hosting and inference costs and no quality sacrifice. Community requires verified engagement converted to funds with abuse filtering. Premium needs demonstrated willingness to pay for a digital feature. Neither fits this direct appeal as closely.
- [Data](https://www.kaggle.com/competitions/petfinder-ai-fur-good/data) and Rules B4–6 permit historical Kaggle starters, documented synthetic data and equally accessible free external data. Other tools/data must meet accessibility and cost reasonableness standards. **Disqualification risk** includes any live PetFinder.my scraping, automated queries or copied listings. Avoid private cross-team code/data sharing, hand-labeling evaluation records, misrepresentation and third-party rights violations.
- Protect competition data from nonparticipants. Use only for permitted competition, noncommercial and academic purposes. Never republish it. Report unauthorized access to Kaggle immediately. Release original app, analysis and model code under MIT and documentation under CC BY 4.0. Preserve third-party terms. Winner obligations include reproducible source, environment, training/inference instructions and license rights permitting commercial and nonprofit reuse. Respond to prize notice within one week and return required documents within two weeks of notification.

### Final acceptance checklist

Per [Submission Requirements](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/submission-requirements) and the [Projects form](https://www.kaggle.com/competitions/petfinder-ai-fur-good/projects), verify all links signed out.

- [ ] One submitted Kaggle Writeup per team, 30–1,500 words. Explain payer, beneficiary, simulated steps, validation, limitations and monthly hosting plus inference per 1,000 active users versus expected funds. Drafts are excluded.
- [ ] Media Gallery with one cover, product screenshots and a YouTube walkthrough ≤3 minutes.
- [ ] Public, end-to-end Kaggle Notebook under Project Files with reproducible inputs, baselines, errors and browser export. Attached private Notebooks and datasets become public automatically after close. Exclude credentials and restricted data.
- [ ] Public GitHub repository for the separate app and a working live link. Use ungated access. Paid-API demos may use judge-only credentials via a separately shared, unattached private Notebook.

## Data feasibility

Kaggle's Data Explorer listed two directories in bundle 24910636 (3.52 GB unpacked). Inspected metadata, documentation and rules only. Nested Adoption files required rule acceptance. No starter rows inspected.

| Optional starter | Documented evidence | Limitation |
|---|---|---|
| [Adoption Prediction](https://www.kaggle.com/competitions/petfinder-adoption-prediction/data) · [rules](https://www.kaggle.com/competitions/petfinder-adoption-prediction/rules) | 14,993 labeled profiles. Train/test CSVs, breed/color/state lookups, JPEGs, metadata and sentiment JSON. Species, age, health, fee, quantity, rescuer and five AdoptionSpeed classes. | Group listings use last adoption. Rescuer overlap and later profile edits risk leakage. |
| [Pawpularity](https://www.kaggle.com/competitions/petfinder-pawpularity-score/data) · [rules](https://www.kaggle.com/competitions/petfinder-pawpularity-score/rules) | 9,912 photos. train.csv, test.csv, image directories, sample_submission.csv. Twelve composition flags and normalized page views. | Exposure and presentation bias. Hand-coded flags complicate fresh-photo inference. |

Neither provides donations or dated shelter admissions. Neither target measures donation probability. The starter licenses restrict use to competition and noncommercial research/education and prohibit redistribution to nonparticipants. Exclude both. Confirm rights separately before any commercial deployment of derived models.

**Selected external source.** City of Austin [Animal Center Intakes](https://data.austintexas.gov/d/wter-evkm), [Public Domain metadata](https://data.austintexas.gov/api/views/wter-evkm.json). Public CSV samples confirmed animal_type, intake_type, datetime and animal_id. [Grouped counts](https://data.austintexas.gov/resource/wter-evkm.json?$select=animal_type,count%28*%29,count%28distinct%20animal_id%29&$where=intake_type=%27Stray%27%20and%20animal_type%20in%28%27Cat%27,%27Dog%27%29&$group=animal_type) show 53,615 stray cat and 63,869 stray dog admissions from October 2013 through May 2025, versus 52,915 and 59,014 unique IDs respectively. Count events. Repeat visits may be legitimate. In 2023, monthly stray cat admissions ranged from 172 in February to 681 in May, motivating a seasonal baseline.

Only [daily counts by species](https://data.austintexas.gov/resource/wter-evkm.csv?$select=date_trunc_ymd%28datetime%29%20as%20day,animal_type,count%28*%29%20as%20n&$where=intake_type=%27Stray%27%20and%20animal_type%20in%28%27Cat%27,%27Dog%27%29&$group=date_trunc_ymd%28datetime%29,animal_type&$order=day,animal_type&$limit=10000) are needed. Cite Austin and retain a dated, redistributable aggregate snapshot. No donor, cost or funding labels exist here. Shelter identity, costs, commitments and transactions in the demo will be explicitly fictional.

## Decision

Both options serve **individual donors** paying a shelter through its own checkout, simulated for judging. Both run locally in a static website.

| Candidate | Data science & modeling 30 | Impact & viability 30 | Functionality & UX 20 | Cost & margin 10 | Writeup & video 10 | /100 |
|---|---:|---:|---:|---:|---:|---:|
| **First Day Fund** | 4 | 3 | 4 | 4 | 3 | **90** |
| Stay Sponsor | 3 | 3 | 3 | 4 | 3 | 77.5 |

Planning estimates only. Sum each 0–4 grade ÷ 4 × column weight. First Day Fund makes the funding decision testable against recorded admissions, supports instant recalculation and avoids per-animal matching. Donor uptake and presentation remain untested.

**Reject Stay Sponsor.** Long stays strain care budgets. Enter a dog's age and intake condition, estimate days in care capped at 14 using a small regression tree, then sponsor a share of pooled care. Compare MAE against a species median on later admissions with disjoint animal IDs. [Austin Outcomes](https://data.austintexas.gov/d/9t4d-g238) is [public domain](https://data.austintexas.gov/api/views/9t4d-g238.json). Samples matched three intake IDs, but repeat episodes, mixed timestamp formats and censored exits complicate labels. A recorded exit also says little about costs. Explaining that uncertainty per pet weakens checkout clarity.

## Locked product and validation

The problem is funding first-day assessments before the shelter knows how many strays will arrive. One weekly appeal avoids creating individual listings. The hypothesis is that seeing a specific remaining need and how a gift reduces it gives donors a reason to act.

1. Open a labeled historical replay. Show separate forecast counts, uncertainty, assumed first-day cost per species and existing funds. Judges can vary recent counts and budget. Show how each change moves the goal.
2. Compute the remaining ask in cents as **max(0, sum of forecast admissions × species unit cost − committed funds − simulated gifts)**. Enter a gift, preview the balance, confirm once and see a simulation receipt. Reject excess gifts. Close at zero. Reset when scenarios change.
3. Reveal recorded arrivals and baseline error for the original inputs only. Edited counts are hypothetical. Never claim guaranteed care, live demand or money raised.

**Video example.** Replay a spring week. Change last week's cat count, then restore it. With a hypothetical US$15 gap, simulate US$5, show US$10 remaining, close the gap and reveal the historical result. Label every financial figure as simulated.

**Forecast.** Predict next Monday–Sunday admissions separately for cats and dogs. Compare regularized Poisson regression using annual sine/cosine terms, previous-week count and trailing four-week mean against that mean alone and the count 52 weeks ago. Audit duplicates, reporting gaps, partial weeks and policy changes. Distinguish confirmed zero admissions from missing reports. Use past complete weeks only. Exclude identifiers and outcome fields.

**Evidence gate.** Fit through 2021, select by rolling weekly mean absolute error (MAE) in 2022, calibrate empirical 80% prediction intervals on 2023 errors, then evaluate once on complete weeks in 2024–April 2025. Freeze parameters before calibration. Prefer the simpler baseline if regression fails to improve validation MAE. Report species MAE, bias, coverage, interval width and surge-week failures. Backtest the frequency and dollar size of over- and under-asking against actual arrivals under identical fictional budgets. Compare with both baselines. Report negative findings.

**Delivery.** Python, pandas and scikit-learn in Kaggle export parameters, intervals and replay aggregates as JSON. Plain HTML/CSS/JavaScript scores in-browser. Test Notebook parity to one cent, invalid and extreme inputs, double taps, zero gaps, mobile and keyboard use. Observe whether testers can explain the ask and finish checkout. Measure completion separately from willingness to give.

**Safeguards.** No accounts, payment fields, trackers, public counters or persistent donor records. Browser caps apply per session only. Real use requires locally validated forecasts and costs, shelter approval, disclosed surplus handling and an authorized hosted checkout settling directly to the shelter. Require server-side caps, rate limits and deduplicated payment confirmations before counting real gifts. No integration is assumed. Austin policy and seasonality may differ materially from Malaysia.

**Economics.** At 1,000 monthly active users, assume free [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), provider subdomain, no Worker script or paid API, [assets under 25 MiB](https://developers.cloudflare.com/workers/platform/limits/#static-assets). Estimated monthly hosting and server inference **US$0**. Demo receipts **US$0**. Illustrative gross at one US$5 gift per converting user and 0%, 1% or 2% conversion is US$0, US$50 or US$100, capped by available gaps. These are sensitivity cases. Validate conversion, gift size, processing fees, labor and production infrastructure before claiming a net margin.
