# First Day Fund

An animal shelter has to budget for the first day of care before it knows how many strays will arrive. First Day Fund forecasts one week of cat and dog admissions and turns the unfunded care estimate into a capped appeal. An authorized shelter would be the intended beneficiary.

**Historical simulation only.** The demo collects no personal or payment information and has raised **$0**. There is no live shelter feed, partner or payment processor. Public repository and HTTPS demo verification are pending. See the [release report](TEST_DEPLOYMENT_REPORT.md).

## Try it locally

Serve the five files from the project root with Python 3. No install or frontend build is needed.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory app
```

Open [localhost](http://127.0.0.1:3000/). Choose a replay, inspect the ranges and reveal the recorded arrivals. Try changing last week's cat intake or a cost. Edits clear gifts and disable the historical comparison until reset. Preview a gift and confirm it once to see a simulated receipt. Each browser session has its own cap. Refreshing resets the demonstration.

The default appeal prices each forecast cat at $30 and dog at $40 after rounding to whole animals. It subtracts 80% of the four-week baseline's estimated cost and any confirmed simulated gifts. The remaining gap cannot fall below zero. Costs and commitments are fictional. All inference and integer-cent arithmetic run locally.

## What the historical test shows

Separate standardized Poisson regressions use last week's count, the previous four-week mean and two annual seasonal terms. Training ends in 2021. Validation MAE in 2022 selected regularization of 0.01 for cats and 1.0 for dogs. Absolute errors in 2023 set empirical 80% intervals. The test covers 55 eligible paired weeks in 2024–April 2025.

| Held-out result | Cats | Dogs |
|---|---:|---:|
| Mean absolute error, admissions | 24.304 | 10.895 |
| Interval coverage | 40/55 | 45/55 |

The four-week mean beat both models on admission MAE. With the default assumptions, the pooled weekly funding-gap MAE was **$682.11**, compared with **$782.29** for the four-week mean and **$778.33** for the 52-week lag. The models under-asked in 29 of 55 weeks. Opposing species biases may offset. Reporting gaps, changing conditions and dependence between weeks limit coverage. Transfer from Austin to Malaysia, local costs, donor comprehension and conversion remain untested.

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

## Owner publication

Use a workstation with the prepared Git history, GitHub CLI and authority to publish. From `main` with no remote, use browser authentication. Keep credentials and participant records outside the repository.

```sh
gh auth login --web --git-protocol https
gh auth setup-git
gh repo create first-day-fund --public --source=. --remote=origin
git push -u origin main
```

If an empty public repository already exists, replace the creation command with `git remote add origin https://github.com/OWNER/first-day-fund.git` using the actual owner. Check the public source from a signed-out browser.

### Preferred host · Cloudflare Workers Static Assets

Use Workers **Free**. In Workers & Pages, set up the account's [workers.dev subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) and check the service name is unused. Decline paid changes. Use Node 24, authorize Wrangler in the browser and verify the selected account. Run from a clean project root with only the five tracked files in `app/`.

```sh
export WRANGLER_SEND_METRICS=false
npx --yes wrangler@4.176.0 login
npx --yes wrangler@4.176.0 whoami
npx --yes wrangler@4.176.0 deploy --name first-day-fund --compatibility-date 2026-12-20 --assets ./app
```

This [assets-only deployment](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy) needs no Worker script, build, configuration file, database, tracking or custom domain. Use the provider HTTPS address. Check [billing and limits](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) before publishing.

### Fallback · GitHub Pages

If Cloudflare is unavailable, use this free, noncommercial simulation on a public repository under [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Never process payments there. In the prepared local repository, confirm the branch contains only the five matching assets.

```sh
git diff --exit-code main:app gh-pages^{tree} && git push origin gh-pages
```

In **Settings → Pages → Deploy from a branch**, choose **gh-pages** and **/(root)**, save and enforce HTTPS when available. Use the published project address including its trailing slash. For either host, complete the [public verification checklist](TEST_DEPLOYMENT_REPORT.md#public-verification-checklist) before adding the verified link here.

## Data and licenses

The City of Austin lists [Animal Center Intakes](https://data.austintexas.gov/d/wter-evkm) as [Public Domain](https://data.austintexas.gov/api/views/wter-evkm.json). Only daily aggregates and derived weekly values are included. Admissions count events and may include return visits. No restricted competition data is distributed.

© 2026 First Day Fund contributors. Original code and exported model parameters are available under [MIT](LICENSE). Original written documentation is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit the contributors, link the license and indicate changes. Third-party material retains its original terms.
