# First Day Fund · Fundraising and economic viability

**The demo raised $0.** Every receipt is simulated. No shelter partnership, payment service, donor demand or production margin has been verified. All amounts below are USD.

## One weekly appeal

Individual donors could give voluntarily through an authorized shelter's own checkout for first-day care of incoming stray cats and dogs. The shelter would receive the funds directly. Platform revenue is zero. A visible target that falls with each gift might help donors understand what remains compared with a generic request. That hypothesis needs testing.

The frozen Poisson models estimate next week's arrivals. Price each species after rounding counts with floor(p + 0.5), add both costs and subtract commitments and confirmed gifts. Floor the balance at zero, reject excess gifts and close at zero. The demo enforces this only within one browser session.

## Retrospective checks

Run `node --test tests/app.test.mjs` and `python3 -B src/evaluate_economics.py` from the project root with the [Stage 3 environment](MODEL_REPORT.md). All 13 Node tests passed. The [script](src/evaluate_economics.py) verified the unchanged model and CSV hashes, scored the exported weights without fitting and reproduced the original errors before varying assumptions.

All scenarios reuse **55 paired Austin test weeks** ending in 2024–April 2025. B1 averages the previous four weeks. B2 repeats arrivals 52 weeks earlier. Each method and the recorded counts share one commitment, a percentage of that week's rounded B1 care cost. Use integer cents, round commitments half up and compare gaps before gifts. Prices and commitments are fictional.

| Case| Cat/dog cost| Committed| Recorded-count gap zero, weeks| ML gain vs B1|  vs B2| ML losses vs B1/B2, weeks|
|-----|------------:|---------:|------------------------------:|-------------:|------:|-------------------------:|
|    A|        30/40|       80%|                              8|        12.81%| 12.36%|                     18/27|
|    B|        15/20|       80%|                              8|        12.81%| 12.36%|                     18/27|
|    C|        60/80|       80%|                              8|        12.81%| 12.36%|                     18/27|
|    D|        40/30|       80%|                              7|         6.52%|  4.02%|                     26/27|
|    E|        30/40|       50%|                              1|        11.65%| 14.63%|                     18/24|
|    F|        30/40|        0%|                              0|        11.53%| 14.48%|                     18/24|
|    G|        30/40|      100%|                             25|        11.05%| 18.44%|                     12/19|

Gain = 100 × (1 − ML absolute error total / baseline total), undefined for a zero denominator. A loss means strictly higher absolute error that week. Below, error equals estimated gap minus recorded-count gap. MAE averages its magnitude. Under and over average the negative and positive parts as positive amounts, respectively. Each mean and frequency uses **all 55 weeks**, including zero errors. U/O/T counts under-asks, over-asks and exact ties. Zero counts weeks the method would make no appeal. Means are rounded independently.

| Case| Method|     MAE|  Under|   Over|    U/O/T| Zero|
|-----|-------|-------:|------:|------:|--------:|----:|
|    A|     ML|  682.11| 363.82| 318.29|  29/25/1|    0|
|    A|     B1|  782.29| 459.27| 323.02|  30/25/0|    0|
|    A|     B2|  778.33| 448.25| 330.07|  27/23/5|   10|
|    B|     ML|  341.05| 181.91| 159.15|  29/25/1|    0|
|    B|     B1|  391.15| 229.64| 161.51|  30/25/0|    0|
|    B|     B2|  389.16| 224.13| 165.04|  27/23/5|   10|
|    C|     ML| 1364.22| 727.64| 636.58|  29/25/1|    0|
|    C|     B1| 1564.58| 918.55| 646.04|  30/25/0|    0|
|    C|     B2| 1556.65| 896.51| 660.15|  27/23/5|   10|
|    D|     ML|  838.98| 526.18| 312.80|  32/23/0|    0|
|    D|     B1|  897.53| 559.09| 338.44|  32/23/0|    0|
|    D|     B2|  874.15| 520.80| 353.35|  30/21/4|   10|
|    E|     ML|  759.82| 363.82| 396.00|  29/25/1|    0|
|    E|     B1|  860.00| 459.27| 400.73|  30/25/0|    0|
|    E|     B2|  890.00| 518.18| 371.82|  30/25/0|    0|
|    F|     ML|  768.91| 363.82| 405.09|  29/25/1|    0|
|    F|     B1|  869.09| 459.27| 409.82|  30/25/0|    0|
|    F|     B2|  899.09| 518.18| 380.91|  30/25/0|    0|
|    G|     ML|  408.55| 339.64|  68.91| 26/15/14|   18|
|    G|     B1|  459.27| 459.27|   0.00|  30/0/25|   55|
|    G|     B2|  500.91| 280.18| 220.73| 21/16/18|   29|

**ML had lower pooled MAE in all seven cases.** Halving or doubling prices only rescales dollar errors. Reversing the price ratio (D) narrowed the advantage over B2 to 4.02%. In G, B1 always asked zero by construction. B2 had less mean under-asking than ML in D and G.

In A, ML under-asked in 29/55 weeks (52.73%) and over-asked in 25/55 (45.45%), including all eight weeks without a recorded-count gap. A shelter should review the target before opening an appeal. Both species models lost to B1 on count MAE. Opposing biases can cancel when pooled. These checks reuse one shelter's outcomes and provide no independent validation. Defaults remain unchanged.

## Monthly demo cost per 1,000 active users

Verified official Cloudflare documentation **20 December 2026 UTC**. Assume [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/index.md) on [Workers Free](https://developers.cloudflare.com/workers/platform/pricing/index.md), [assets only](https://developers.cloudflare.com/workers/static-assets/direct-upload/index.md), no Worker script or optional billable caching. Static hosting $0, browser inference $0 server cost, included [workers.dev subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/index.md) $0, database $0 and paid APIs $0. **Estimated total $0/month**, conditional on current terms. Recheck pricing and access before launch. The subdomain suits a demonstration.

Measured five files totaling **59,203 bytes** per full load, largest 20,092 bytes, within [Free limits](https://developers.cloudflare.com/workers/platform/limits/index.md) of 20,000 files and 25 MiB each. At 1, 5 and 10 loads per user, estimated monthly payloads are 59.203, 296.015 and 592.030 decimal MB. These estimates assume no caching or compression and exclude protocol overhead. No production traffic was measured.

## Hypothetical contributions

Apply 1,000 monthly active users to **one replay only**, Monday 27 January 2025. With no prior gifts, 51 cats × $30 + 72 dogs × $40 − $3,544 committed leaves an **$866 gross cap**. Assume each converter intends one gift. Potential equals intended donors × gift. Gross is limited to the cap. Donors shows intended/accepted counts. Static technology cost is $0 throughout, 0% of positive gross and undefined at zero.

Fictional processing costs are 3% plus $0.30 per accepted transaction. Reserve a further illustrative 5% of gross for shelter administration and operations. Care equals gross less processing, reserve and demo technology cost. The final column removes only the fixed fee. Processing takes 9% of a $5 gift versus 4.5% of $20. Actual production hosting, payment terms, staff costs, compliance and refunds remain unpriced.

| Conversion| Gift| Donors| Potential| Gross|  Fees| Admin|   Care| Care at 3% only|
|-----------|----:|------:|---------:|-----:|-----:|-----:|------:|---------------:|
|         0%|    5|    0/0|         0|     0|  0.00|  0.00|   0.00|            0.00|
|         0%|   10|    0/0|         0|     0|  0.00|  0.00|   0.00|            0.00|
|         0%|   20|    0/0|         0|     0|  0.00|  0.00|   0.00|            0.00|
|       0.5%|    5|    5/5|        25|    25|  2.25|  1.25|  21.50|           23.00|
|       0.5%|   10|    5/5|        50|    50|  3.00|  2.50|  44.50|           46.00|
|       0.5%|   20|    5/5|       100|   100|  4.50|  5.00|  90.50|           92.00|
|         1%|    5|  10/10|        50|    50|  4.50|  2.50|  43.00|           46.00|
|         1%|   10|  10/10|       100|   100|  6.00|  5.00|  89.00|           92.00|
|         1%|   20|  10/10|       200|   200|  9.00| 10.00| 181.00|          184.00|
|         2%|    5|  20/20|       100|   100|  9.00|  5.00|  86.00|           92.00|
|         2%|   10|  20/20|       200|   200| 12.00| 10.00| 178.00|          184.00|
|         2%|   20|  20/20|       400|   400| 18.00| 20.00| 362.00|          368.00|
|         5%|    5|  50/50|       250|   250| 22.50| 12.50| 215.00|          230.00|
|         5%|   10|  50/50|       500|   500| 30.00| 25.00| 445.00|          460.00|
|         5%|   20|  50/44|      1000|   866| 39.18| 43.30| 783.52|          796.72|

At maximum demand, 43 gifts of $20 plus one **separately approved** $6 gift reach $866. Six offers remain unaccepted. Without approval the total stops at $860. Even at the cap, $82.48 goes to assumed costs, leaving $783.52 for care. A full progress bar cannot establish that net care needs were met.

## Stage 6 usability protocol and future evidence

Use the original 5 February 2024 replay with consenting volunteers. Without coaching, ask each person to explain the gap, change last week's cats from 57 to 66, preview $30, confirm once and explain whether money moved. Score one point for each observable success.

1. Explain $4,230 estimated care less $2,960 committed leaves $1,270.
2. Obtain 56 forecast cats and a $1,288 gap after the edit.
3. Preview $30 with $1,258 remaining and no confirmed gift yet.
4. Obtain one simulated receipt and a $1,258 balance.
5. State that no real transfer occurred.

Record anonymously as `random_id | five pass flags | seconds | help Y/N | willing Y/N/unsure/skip | issue code`. Full completion requires 5/5 unaided. Report comprehension and preview-to-confirm success among all starters, plus confirmation among previewers. Ask willingness separately. No participant data have been collected.

Before live use, obtain written shelter authorization, validate local intake and costs, approve payment processing and enforce atomic server-side caps, rate limits and deduplicated payment confirmations. Reconcile settlements, fees and refunds, disclose surplus handling and meet local privacy and fundraising rules. Track weekly gap MAE separately from actual underfunding frequency and mean shortfall after commitments and net receipts. Measure real conversion and reconciled funds available for care only after authorization.
