# First Day Fund · Stage 6 optimization

**20 December 2026 · COMPLETE** · [Live application](https://ebookdigital.github.io/FirstDayFund/) · [Source](https://github.com/EBookDigital/FirstDayFund)

## Recovery and scope

Local and remote main matched `262d43a`. The five files on `gh-pages` at `87563e4` matched `main:app`. Only the state file had tracked edits. Unpublished later-stage drafts were preserved outside Git and paused. They predate the new application and require a future consistency review. No change to data, training, model selection, default appeal, licensing or the Pages publishing source.

## Measured changes

| Check | Recovered | Optimized |
|---|---:|---:|
| Application payload, bytes | 59,243 | 65,764 |
| Initial requests including redirect | 6 | 6 |
| Monthly MB, 1,000 users × one uncached root visit | 59.549 | 66.070 |
| Median public load, five fresh Chromium sessions | 727 ms | 770 ms |
| Passing Node tests | 15 | 18 |
| Smallest sampled mobile control dimension | 35 px | 44 px |

The extra 6,521 bytes cover explanations, accessible controls, arithmetic and styles. No runtime asset or dependency was added. Load times varied and the median increased by 43 ms. See [test conditions and release IDs](TEST_DEPLOYMENT_REPORT.md#current-release). Under current [GitHub Pages terms](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), hosting and server inference remain an estimated $0 per 1,000 monthly users for this noncommercial simulation.

**Implementation.** In `app/index.html`, `styles.css` and `app.mjs`, the first mobile screen now shows the balance, a jump to the appeal and a labeled evidence button. The historical reveal quantifies the miss. An invalid model disables checkout and offers reload. The evidence dialog explains both baselines, chronology, interval coverage, seven shared-budget comparisons and the shelter workflow. Ten-second comprehension has yet to be tested with people.

**Financial safeguards.** `app/inference.mjs` prices the low endpoints together and the high endpoints together. The first replay spans $2,440–$6,090 in illustrative costs. No joint probability is assigned. The $1,270 opening appeal stays fixed. A simulated $30 gift illustrates $1.20 processing and $1.50 administration, leaving $27.30 for care. The cap still falls by $30. Real receipts remain zero. Three new tests in `tests/app.test.mjs` cover endpoint arithmetic, fee rounding and on-page evidence against public reports and intake totals.

## What the same test weeks tell us

We rechecked 55 pairs with the frozen parameters. Price each species' rounded count error, then compare three ways to pool it. All values are mean weekly absolute errors in USD.

| Calculation | Models | B1 | B2 |
|---|---:|---:|---:|
| Add absolute cost errors separately | 1,164.18 | 1,126.91 | 1,202.36 |
| Combine signed costs before taking absolute error | 768.91 | 869.09 | 899.09 |
| Subtract common commitments and floor each gap at zero | 682.11 | 782.29 | 778.33 |

The ranking reverses **before** commitments are applied. The models lost to B1 for both animal counts. Opposing errors helped the pooled estimate. That offset may fail elsewhere. The model under-asked 29 times and opened an appeal in all eight weeks with zero implied need. Staff review is essential. The seven scenarios reuse these same outcomes.

## Internal assessment

The [official rubric](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/evaluation) weights are unchanged. These conservative internal judgments give no basis to assert 90/100, a rank or an award.

| Criterion | Weight | Assessment and missing evidence |
|---|---:|---|
| Data science and modeling | 30% | Strong temporal controls and exact replay. Cat coverage was 40/55 and no dog surge week qualified. |
| Impact and viability | 30% | Largest gap. A clear simulated cap cannot demonstrate donor demand, local relevance or real net receipts. |
| Functionality and UX | 20% | Strong automated journeys and recovery. Human comprehension and assistive technology checks remain open. |
| Operating cost and margin | 10% | Small, static and dependency-free. Fees are illustrative and production controls are unpriced. |
| Writeup and demo | 10% | Deferred. No submission or media score claimed. |

**Publication.** Both branches were pushed without rewriting history. Signed-out HTTPS checks verified module MIME types, bytes, fresh predictions, gift confirmation, closure and recovery. README now shows a [live dashboard capture](.github/first-day-fund.png), quick start and evidence index. Updated the economics, deployment and project state reports. The GitHub integration denied metadata, topic and Actions permission access (403). No CI workflow or badge was added. No owner change is necessary for the working site.

**Owner evidence.** Follow [USER_VALIDATION.md](USER_VALIDATION.md) with 5–10 consenting adults. Measure unaided completion, time, understanding of the cap and payment status, then ask willingness separately. The owner can invite one independent shelter representative to review costs, overfunding and authorization. Store anonymous rows privately and publish only permitted aggregate findings. Both reviews remain pending. No organization was contacted.
