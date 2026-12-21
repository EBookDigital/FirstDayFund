# First Day Fund · Final competitive audit

**21 December 2026 UTC · Stages 7 and 8 — AWAITING USER ACTION**

The [public demo](https://ebookdigital.github.io/FirstDayFund/) and [source](https://github.com/EBookDigital/FirstDayFund) passed the technical audit. No verified public Kaggle Notebook, YouTube watch page, personal eligibility record or submission confirmation was available. No entry was created or submitted. See the [field map and owner checks](FINAL_SUBMISSION_CHECKLIST.md).

Local and remote main and the Pages build initially matched `f01ee46`. The [audited content revision](https://github.com/EBookDigital/FirstDayFund/commit/c7b84b0952b824b974c60b3cb74bb3e252343fdd) adds the result and tradeoff to the opening, quantifies false appeals and weekly losses, and clarifies abuse controls and AI credits. Subsequent audit documentation leaves the application, data, notebook, tests, media and model untouched. [Latest main SHA](https://api.github.com/repos/EBookDigital/FirstDayFund/commits/main) appears in the first field.

## Reproducibility

Rebuilt the data and models in an isolated copy following the [pinned environment](../README.md#verify-and-reproduce). Ran `python3 -B src/prepare_data.py` and `python3 -B src/train_model.py`. Both outputs matched the originals byte for byte.

| Artifact | Verified SHA-256 |
|---|---|
| Weekly CSV | `356799f80d18807687ece70a73128874142ae5daec7f0c62f5685c681a14d9ff` |
| Canonical, browser and deployed model | `265a3cb99fb050b1f8937d5abde3c837f8155809a6dc589b49db2dc22b281b3f` |
| Executed notebook source | `3f611dfc25d3c64a0a0ae60d60e100d47cdeb4e9df2eed74157924b99ddadc00` |
| Video | `8eb527bfd36e177265f9033ce627ec7069be50e24bdfae6569791880c420b282` |

- [City metadata](https://data.austintexas.gov/api/views/wter-evkm.json) confirms Public Domain. The [two daily aggregates](../DATA_REPORT.md) total 53,615 stray cat and 63,869 stray dog admissions, 117,484 events. Reported all-intake activity plus the other stray species supported 94 cat and 21 dog zero inferences. Partial reporting remains possible. Eleven dates stayed unknown, ten weeks were incomplete and 88 lacked history.
- Checked all 1,012 targets and lag windows against the daily calendar. No future counts detected. Prior complete weeks can update later forecasts within a split. Monday seasonality is deterministic. Sunday cutoffs yielded 364/45/42/55 eligible weeks per species.
- Scalers and separate Poisson regressions used training data through 2021. The lowest 2022 validation MAE among α values of 0.01, 0.1 and 1 selected 0.01 for cats and 1 for dogs. No refitting on later targets. The 35th of 42 absolute errors in 2023 calibrated each nominal 80% interval. Serial dependence and reporting gaps limit coverage.
- Two offline local CPU runs regenerated all 22 code cells. With Node, all 30 saved outputs matched, including six figures. Without Node, only the optional JavaScript check was skipped. Embedded inputs matched two public aggregate snapshots, the redirect and five app files. Python export checks and JavaScript agreed with reference results within 7.11 × 10⁻¹⁴ across 110 test rows and the edited pair. Four fixtures and cents matched. Kaggle execution remains unverified.

## What changed when errors were combined?

All comparisons use the same 55 paired test weeks in 2024 through April 2025. B1 averages the previous four weeks. B2 repeats the count 52 calendar weeks earlier.

| Weekly mean absolute error | Poisson | B1 | B2 |
|---|---:|---:|---:|
| Cats, continuous forecast | 24.304 | 23.305 | 22.600 |
| Dogs, continuous forecast | 10.895 | 10.705 | 13.109 |
| Sum of absolute species cost errors, USD | 1,164.18 | 1,126.91 | 1,202.36 |
| Absolute combined care cost error, USD | 768.91 | 869.09 | 899.09 |
| Absolute funding-gap error, USD | **682.11** | 782.29 | 778.33 |

Both models lost to B1 on count MAE. Cat coverage was 40/55 and dog coverage 45/55. No test week met the dog surge threshold. Mean signed errors were −7.249 cats and +6.478 dogs. Pooling signed costs before taking absolute values reversed the B1 ranking even before commitments. That offset cannot reliably price separate supplies elsewhere.

Recomputed with whole counts rounded by floor(p + 0.5), USD 30/40 cat/dog prices, integer cents and identical commitments of 80% of rounded B1 cost. Each gap stops at zero. Compared with recorded-count gaps, MAE fell 12.81% versus B1 and 12.36% versus B2. Weekly errors were smaller/equal/larger in 37/0/18 and 27/1/27 comparisons respectively. The model under-asked 29 times, over-asked 25 times and matched once. **All eight zero-need weeks triggered appeals of USD 436–1,740.** A shelter must review the target before publication.

`python3 -B src/evaluate_economics.py` reproduced all [seven scenarios and 15 gift projections](../ECONOMICS_REPORT.md). Gains ranged from 6.52–12.81% against B1 and 4.02–18.44% against B2. Scaling both prices simply rescales errors. Reusing one test sample cannot establish independent replication or statistical superiority.

## Deployment and economics

- `node --test tests/app.test.mjs` passed 18/18. Signed-out HTTPS returned 200 for the repository, redirect and all five assets. All site bytes matched Git. Both modules served as JavaScript and the model as JSON. Pages uses main at root, with the same app tree `44febc94c82b4de2f76cf794f03d67b0b79d4815` on gh-pages.
- Public Chromium 156 at 390 and 1366 px passed all replays, a new 2028 date and count, bad dates/counts/money, auto and manual funds, range scenarios, reset, refresh and outcome restrictions. The edit 57 → 66 produced 56 cats and USD 1,288. Preview, cancel, confirmation, receipt, duplicate prevention, sequential gifts, excess rejection and closure passed. A USD 30 gift left USD 1,258 gross outstanding and USD 27.30 hypothetical net care funds. At 390 px injected missing, malformed and unsupported models blocked checkout and retry recovered. Normal journeys produced no external requests, POSTs or application errors.
- Firefox 153 at 768 px and WebKit 26.5 at 390 px passed selected cost, gift and reveal checks. Smallest sampled control dimension was 44 CSS px. axe-core 4.14.1 reported zero violations across ten states each at 320 and 1366 px. Keyboard focus, Escape return and 200% zoom reflow passed. Emulation only. Physical devices, screen readers and WCAG conformance remain unverified.
- The five files total 65,764 bytes. Six requests including the redirect total 66,070 bytes. At 1,000 monthly users, 1/5/10 uncached visits each imply **66.07/330.35/660.70 MB** of uncompressed content. Actual traffic varies. The unchanged release retains the [five-run median of 770 ms](../TEST_DEPLOYMENT_REPORT.md#current-release), not a latency guarantee.
- [GitHub Free supports public Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). [Limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) include 1 GB published size, soft 100 GB/month and ten builds/hour, with a custom Actions build exception. No commercial checkout or sensitive payments belong on this demo. Browser inference needs no server, database, paid API, external runtime library, tracker or purchased domain. Conditional monthly hosting and inference estimate **USD 0 per 1,000 users**.
- If 1% of 1,000 users gave USD 10 each, all ten gifts would fit the January USD 866 cap. USD 100 gross less USD 6 processing (3% + USD 0.30 each) and USD 5 administration leaves USD 89. Real donations and platform proceeds are zero. Staff, payment reconciliation, shared caps, privacy, fraud controls and future production hosting are unpriced.

## Communication and rights

The 1,391-word [Writeup](KAGGLE_WRITEUP.md), [notebook](First_Day_Fund.ipynb) and [walkthrough](DEMO_SCRIPT.md) disclose cancellation, shared weeks, under-asking, eight false appeals and missing Malaysian and conversion evidence. The app panel and README omit the eight-week count. The [economic report](../ECONOMICS_REPORT.md) supplies it. Keep this warning in the submitted text. Stills illustrate individual states.

Reviewed all five PNGs, the original capture record and 18 sampled film frames. Complete decode passed. Chromium playback advanced at six positions. The 173-second 1080p film has 4,325 frames, intelligible sampled English narration and legible burned-in captions. The live interface appears at six seconds. By 28 seconds, USD 7,880 less USD 5,920 shows the USD 1,960 simulated May appeal before switching to February. Fine print is easier to inspect in the gallery. No rebuild warranted.

[MIT code and CC BY 4.0 text](../README.md#data-and-licenses) match the written rules. No competition starter data, private participant records or obvious credential patterns found. First-party capture and charts, OpenAI-generated cover and synthetic af_heart narration are credited. [OpenAI terms](https://openai.com/policies/terms-of-use/) address output rights subject to applicable law. [Kokoro weights](https://huggingface.co/hexgrad/Kokoro-82M) are Apache 2.0. No music or third-party recordings. Owner must confirm the rights warranty under the terms applicable to their account.

## Skeptical judge review

Internal weighted ranges for the prepared work, conditional on eligibility and publication. The [rubric](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/evaluation) uses 0–4 per criterion. These estimates are neither official scores nor ranking predictions.

| Criterion | Points | Strongest evidence | Weak point and likely objection | Response and remaining improvement |
|---|---:|---|---|---|
| Data science | 22–25 / 30 | Exact time-based reproduction and cost decomposition | Both count models lost. Why use ML? | The joint budget had smaller errors, with fragile offsets. Test prospectively at a second site against B1. |
| Impact | 14–18 / 30 | Editable cap, disclosed fees and explicit beneficiary | Why would anyone donate? No demand evidence. | Specific targets are a hypothesis. Test comprehension and seek an independent shelter review. |
| Functionality | 16–18 / 20 | Live fresh inputs and failure recovery | Can a donor overfund from another tab? | Session-only simulation. Require a shared transactional cap in production. Test with assistive technology. |
| Operating cost | 8–9 / 10 | Six requests and local inference | Could a real shelter operate for free? | Only demo infrastructure is priced at zero. Obtain processor and staffing quotes. |
| Writeup and video | 8–9 / 10 | Early working demo and negative findings | Can judges open the final public versions? | Source files play and reproduce locally. Verify both platform links signed out and inspect the gallery crop. |

**Total 68–79/100.** The five largest risks in order are missing public artifacts or eligibility, no observed donor behavior, no local shelter validation, unreliable offsets and false appeals, and unpriced real payment controls. Human and shelter feedback remain **PENDING**. No outreach or outcome claims.
