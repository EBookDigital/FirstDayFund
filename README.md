# First Day Fund

**[Open the live demo](https://ebookdigital.github.io/FirstDayFund/)** · [Evidence and limitations](MODEL_REPORT.md) · [Public verification](TEST_DEPLOYMENT_REPORT.md)

A shelter needs to budget before next week's strays arrive. First Day Fund forecasts cat and dog admissions, prices first-day care and caps one appeal at the remaining shortfall.

**Historical simulation · $0 raised.** No real payments, donor details, live shelter feed or confirmed partnership.

On 55 paired test weeks, simulated funding-gap error averaged **$682.11** in absolute terms, **12.81% lower** than a four-week average and **12.36% lower** than a seasonal baseline. Both species models lost to the four-week average on count error.

**65,764 bytes** across five app files · No paid APIs or runtime libraries · Estimated **$0 per 1,000 monthly users** under current [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

Run `python3 -m http.server 3000 --bind 127.0.0.1 --directory app` from the project root. Open [localhost](http://127.0.0.1:3000/). No build step is required.

[![Actual public replay for 5 February 2024 showing 53 cats, 66 dogs and a simulated $1,270 gap](.github/first-day-fund.png)](https://ebookdigital.github.io/FirstDayFund/)

## Try the full decision

In the first replay, change last week's cat count from 57 to 66. The new forecast is 56 cats and the gap is $1,288. Preview a $30 gift. The example shows $27.30 for care after fictional fees. Confirm once and the gross balance falls to $1,258. Reset to reveal the original counts and the $640 under-ask.

**What if arrivals differ?** prices the displayed low and high counts together. These are illustrative scenarios with no joint coverage guarantee. Editing inputs clears gifts. The cap applies only to the current browser session.

The default appeal prices each forecast cat at $30 and dog at $40 after rounding to whole animals. It subtracts 80% of the four-week baseline's estimated cost and any confirmed simulated gifts. The remaining gap cannot fall below zero. Costs and commitments are fictional. All inference and integer-cent arithmetic run locally.

## What the historical test shows

Separate standardized Poisson regressions use last week's count, the previous four-week mean and two annual seasonal terms. Training ends in 2021. Validation MAE in 2022 selected regularization of 0.01 for cats and 1.0 for dogs. Absolute errors in 2023 set empirical 80% intervals. The test covers 55 eligible paired weeks in 2024–April 2025.

| Held-out result | Cats | Dogs |
|---|---:|---:|
| Mean absolute error, admissions | 24.304 | 10.895 |
| Interval coverage | 40/55 | 45/55 |

The four-week mean beat both models on admission MAE. With the default assumptions, the pooled weekly funding-gap MAE was **$682.11**, compared with **$782.29** for the four-week mean and **$778.33** for the 52-week lag. The models under-asked in 29 of 55 weeks. Opposing species biases may offset. Reporting gaps, changing conditions and dependence between weeks limit coverage. Transfer from Austin to Malaysia, local costs, donor comprehension and conversion remain untested.

## Find the evidence

| Question | Files |
|---|---|
| Where did the observations come from? | [Provenance, missing days and splits](DATA_REPORT.md) · [Preparation](src/prepare_data.py) |
| What was frozen? | [Training and selection](src/train_model.py) · [Parameters](artifacts/model.json) · [Test results and limitations](MODEL_REPORT.md) |
| How does a forecast become an appeal? | [App](app/) · [Browser calculations](app/inference.mjs) · [Regression tests](tests/app.test.mjs) |
| What would reach care? | [Seven financial scenarios](ECONOMICS_REPORT.md) · [Offline calculations](src/evaluate_economics.py) |
| What was verified? | [Deployment](TEST_DEPLOYMENT_REPORT.md) · [Optimization audit](STAGE6_OPTIMIZATION_REPORT.md) · [Volunteer and shelter protocol](USER_VALIDATION.md) |
| What can I reuse? | [Code license](LICENSE) · [Documentation and data rights](#data-and-licenses) |

## Shelter review before real use

Enter completed weeks, inspect uncertainty, then replace example prices and commitments with validated local figures. An authorized shelter would have to approve each target, provide its own compliant checkout, enforce a shared cap, reconcile receipts and fees, resolve surplus and compare the estimate with admissions. Human and shelter testing are pending. A fully pledged gross target may still leave care underfunded.

## Verify and reproduce

Run `node --test tests/app.test.mjs` using Node 24.22.3. For the offline economic checks, install the analysis dependencies in a separate environment with Python 3.12.14.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install numpy==2.3.5 scipy==1.17.0 scikit-learn==1.8.0 joblib==1.5.3 threadpoolctl==3.6.0
python3 -B src/evaluate_economics.py
sha256sum artifacts/model.json app/model.json data/processed/weekly_forecasting.csv
```

For independent reproduction **in a disposable clone**, the following commands rebuild the CSV and canonical model from the included daily snapshots. They overwrite generated files. Keep the deployed copy frozen and investigate any differences against the [expected hashes](TEST_DEPLOYMENT_REPORT.md).

```sh
python3 -B src/prepare_data.py
python3 -B src/train_model.py
cmp artifacts/model.json app/model.json
python3 -B src/evaluate_economics.py
node --test tests/app.test.mjs
```

See [data and exclusions](DATA_REPORT.md), [model selection and inference](MODEL_REPORT.md), [economic assumptions](ECONOMICS_REPORT.md) and the [anonymous validation protocol](USER_VALIDATION.md).

## GitHub Pages deployment

Publish the five files in `app/` together. The current project serves `main` at `/(root)` with provider HTTPS and an existing 306-byte redirect to the app. The Jekyll configuration excludes reports, data and analysis files. Keep the [five-file branch](https://github.com/EBookDigital/FirstDayFund/tree/gh-pages) synchronized. No Pages setting change is needed.

To check the branch against the tested app in a new clone, run the following from the repository root.

```sh
git fetch origin main gh-pages
git diff --exit-code origin/main:app origin/gh-pages^{tree}
```

Keep this [free public demo](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) noncommercial and simulation-only. Never send payment or participant data to Pages.

## Data and licenses

The City of Austin lists [Animal Center Intakes](https://data.austintexas.gov/d/wter-evkm) as [Public Domain](https://data.austintexas.gov/api/views/wter-evkm.json). Only daily aggregates and derived weekly values are included. Admissions count events and may include return visits. No restricted competition data is distributed.

© 2026 First Day Fund contributors. Original code and exported model parameters are available under [MIT](LICENSE). Original written documentation is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit the contributors, link the license and indicate changes. Third-party material retains its original terms.
