# First Day Fund: Forecasting Shelter Needs, Funding Their First Day

*One shelter. One week. One transparent ask.*

## How much should a shelter ask for on Monday?

Shelters need supplies ready before the first stray arrives on Monday. Ask for too little and staff may face a shortfall. Ask for too much and donors may fund a need that was already covered.

[First Day Fund](https://ebookdigital.github.io/FirstDayFund/) helps a shelter decide what to ask for. Two Poisson models forecast weekly stray cat and dog arrivals in the browser. The prototype prices first-day care and caps the appeal at the shortfall. Donors can inspect the calculation before giving.

Across 55 Austin test weeks, the models reduced mean absolute error in the simulated funding gap by 12.81% versus a four-week mean despite worse forecasts for both species. The difference came partly from errors cancelling across a shared budget.

For the week of 5 February 2024 in Austin, three forecasts imply targets of **USD 740, USD 1,270 or USD 1,960** under identical budget assumptions. Which would you approve?

**Every budget, gift and receipt is simulated. The demo has raised USD 0.**

## Follow the money

Open the first replay. The models forecast 53 stray cats and 66 stray dogs. At fictional first-day prices of USD 30 per cat and USD 40 per dog, estimated care totals USD 4,230. Subtract USD 2,960 already committed and the appeal opens at USD 1,270.

Open **What if arrivals differ?** Pricing both species at the low ends of their displayed prediction ranges gives USD 2,440. Both high ends give USD 6,090. These scenarios carry no joint 80% guarantee and leave the target unchanged.

Try changing last week's cat count from 57 to 66. The browser recalculates the forecast to 56 cats. Why does the appeal rise by only USD 18 when three more cats cost USD 90? Automatic commitments follow 80% of the care estimate from the four-week baseline. That estimate also rose, increasing commitments by USD 72. The new gap is **USD 1,288**. Users can set commitments manually to hold them fixed.

Preview a USD 30 gift. The fee illustration leaves USD 27.30 for care after USD 1.20 processing and USD 1.50 administration. Confirmation reduces the gross balance by the full USD 30 to **USD 1,258** and produces a simulated receipt. The app rejects excess gifts, prevents duplicate confirmation and closes at zero. Editing inputs clears gifts and hides recorded outcomes. No personal or payment details are collected.

Reset to the original week and reveal the outcome. Austin recorded 65 cats and 73 dogs. At the same assumed prices, the gap would have been USD 1,910. The 52-week baseline's USD 1,960 came closest that week. The model would have asked for USD 640 too little. The four-week mean would have asked for just USD 740.

## What the forecast can know

The City of Austin's [Animal Center Intakes](https://data.austintexas.gov/d/wter-evkm) is [public domain](https://data.austintexas.gov/api/views/wter-evkm.json). Daily aggregates from October 2013 to May 2025 include **117,484 stray admission events** before exclusions. Repeat visits count again.

An absent count can mean a quiet day or missing reporting. We inferred zero for a species only when both overall intake activity and the other stray species were recorded. Eleven dates remained unknown. We excluded incomplete weeks and forecasts missing required history. Calculating lags on the continuous calendar kept a 52-week lag exactly 364 days apart. These exclusions may underrepresent holiday weeks.

The resulting 506 eligible weeks give 1,012 species-week observations. In training, weekly cat arrivals averaged 41.7 in January and 153.0 in May.

For each Monday, a separate Poisson regression per species uses last week's count, the preceding four-week mean and sine and cosine terms for the time of year. We fitted standardization and regression only on 364 weeks through 2021. Two simple forecasts provided benchmarks. **B1** uses the preceding four-week mean. **B2** repeats the count 52 weeks earlier.

Across 45 validation weeks in 2022, a regression had to beat both benchmarks on mean absolute error (MAE). We tested regularization strengths of 0.01, 0.1 and 1.0. The lowest errors came at 0.01 for cats and 1.0 for dogs. We froze the models before calibrating intervals on 42 weeks in 2023. Each rolling forecast used only earlier completed weeks.

## Why the ranking reverses

On **55 paired held-out weeks** in 2024 through April 2025, **both species models lost to B1 on count MAE**. We measured count errors on continuous forecasts. For costs, we rounded to whole animals and calculated in integer cents.

| Mean weekly error | Poisson models | B1 | B2 |
|---|---:|---:|---:|
| Cat MAE | 24.304 | 23.305 | 22.600 |
| Dog MAE | 10.895 | 10.705 | 13.109 |
| Sum of absolute species cost errors (USD) | 1,164.18 | 1,126.91 | 1,202.36 |
| Combined care cost MAE (USD) | 768.91 | 869.09 | 899.09 |
| Funding-gap MAE (USD) | **682.11** | 782.29 | 778.33 |

**The ranking reverses before commitments enter the calculation.** Adding each species' absolute cost error favors B1. Combining the signed errors first favors the models. On average they underestimated cats by 7.249 and overestimated dogs by 6.478 per week. Those errors partially cancel in a shared budget. A shelter purchasing species-specific supplies cannot rely on that offset, which may disappear elsewhere.

We then subtracted identical weekly commitments from each method's costs and the cost implied by recorded arrivals. We floored each gap at zero before comparing them. Pooled funding-gap MAE was **USD 682.11**, down **12.81% against B1 and 12.36% against B2**.

The models had lower pooled MAE in **all seven retrospective financial scenarios**, with gains of 6.52–12.81% against B1 and 4.02–18.44% against B2. These scenarios reuse the same weeks. Halving or doubling both prices simply rescales errors. Reversing the price ratio narrowed the advantage. The comparisons establish neither independent replication nor statistical superiority.

## When should a shelter intervene?

The model under-asked in **29 of 55 weeks** and over-asked in 25. In **all eight weeks** when recorded counts implied no funding need, it would have requested between USD 436 and USD 1,740. A cap limits gifts to the forecast. It cannot correct a mistaken forecast.

The nominal 80% intervals used the 35th smallest absolute calibration error for each species. They covered **40/55 cat weeks** and **45/55 dog weeks**. Serial dependence, incomplete reporting and changes in intake patterns limit coverage. Staff should review each target against current funds and capacity before inviting donations.

## What would reach the shelter?

In an authorized deployment, individual donors would give directly to the shelter through its approved checkout. The platform would take no revenue.

Suppose 1% of 1,000 monthly active users gave USD 10 each. The January 2025 replay's USD 866 cap accommodates all ten gifts. From **USD 100 in hypothetical gross contributions**, a fictional processing fee of 3% plus USD 0.30 per gift would cost USD 6. A 5% administration reserve leaves **USD 89 for care**. Meeting a gross target could still leave a shortfall after fees. No donor conversion has been measured.

## Budget deployment

Native JavaScript runs both models without backend inference, paid APIs or third-party runtime dependencies. Five assets total **65,764 bytes**. Including the root redirect, an uncached visit takes six requests and 66,070 uncompressed bytes. Under current [GitHub Pages terms](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), estimated monthly demo hosting and server inference cost **USD 0 per 1,000 active users**. Live payment operations remain unpriced.

The median time to a visible funding gap was 770 ms across five fresh Chromium sessions on the public site. The smallest sampled mobile control dimension was 44 px. These [browser checks](https://github.com/EBookDigital/FirstDayFund/blob/main/TEST_DEPLOYMENT_REPORT.md) used emulation. Automated tests passed (18/18).

## A shelter pilot

There is no verified shelter partnership or independent Malaysian validation. Human usability testing and shelter feedback are pending. We would ask volunteers to explain the target, complete a simulated gift and say whether money moved. We would ask shelter staff to check forecasts and costs against local records.

The demo cap applies only within one browser session. A pilot would require shelter approval, a shared server-side cap, duplicate payment checks, reconciliation, surplus rules and privacy safeguards.

## Reproduce the work

The [notebook source](https://github.com/EBookDigital/FirstDayFund/blob/main/submission/First_Day_Fund.ipynb) and [public repository](https://github.com/EBookDigital/FirstDayFund) document the forecasts, financial comparisons and browser export. The project shares original code under MIT and documentation under CC BY 4.0. Codex assisted with engineering, analysis, testing and writing. OpenAI generated the cover illustration. Kokoro synthesized the English narration.
