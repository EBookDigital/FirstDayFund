# First Day Fund · Stage 6 verification

**20 December 2026 UTC · COMPLETE** · [Public application](https://ebookdigital.github.io/FirstDayFund/) · [GitHub](https://github.com/EBookDigital/FirstDayFund)

## Current release

[Main app release a911415](https://github.com/EBookDigital/FirstDayFund/commit/a911415d61c1d41070a8c7ea849c586f14c63f1e) passed the [Pages build](https://github.com/EBookDigital/FirstDayFund/actions/runs/50679096976). Published branch `gh-pages` at `fe70526` has the identical five-file tree `44febc94c82b4de2f76cf794f03d67b0b79d4815`. The site continues to serve `main` at `/(root)` with enforced HTTPS. No settings change is needed.

- Signed-out requests to the repository, redirect and all five assets returned 200. Each asset matched the working tree byte for byte. The modules returned `text/javascript`, the model `application/json`. The two frozen SHA-256 values below still match.
- Current bytes are 23,228 HTML, 17,186 CSS, 13,450 interface JS, 7,643 inference JS and 4,257 JSON. **65,764 bytes** or **66,070** with the 306-byte redirect. The README image adds no runtime request.
- Node 24.22.3 passed 18/18 tests. CPython 3.12.14 reproduced seven scenarios, all baseline errors and 15 hypothetical donor cases. See the [optimization audit](STAGE6_OPTIMIZATION_REPORT.md) for changes.
- Public Chromium 156 passed 320, 390, 768 and 1366 px across the optimization releases. The final 53-byte CSS reduction restored expanded controls to at least 44 px. Final public reruns covered the full 390 and 1366 journeys, including failure injection at 390. Firefox 153 at 768 and WebKit 26.5 at 390 passed the updated cost, receipt, reset and evidence interactions. All are headless emulations. No physical devices or screen readers were used.
- axe-core 4.14.1 found zero violations in ten states at each of 320 and 1366 px. Checked initial, evidence, expanded workflow, cost scenarios, invalid forecast, budget, outcomes, gift error, preview and receipt. The method trigger showed a 3 px focus outline and regained focus on Escape. No horizontal overflow at 683 px with 200% CSS zoom. This is not WCAG certification.
- Five fresh Playwright Chromium contexts per revision at 1366 × 850, reduced motion, unthrottled cloud network. Root navigation to visible application with the expected $1,270 balance took 1,409 / 715 / 674 / 727 / 767 ms before and 1,097 / 1,348 / 765 / 661 / 770 ms after. Medians rose from **727 to 770 ms**. No speed gain established. Six same-origin GETs per load and zero external requests, console or uncaught errors on the final runs. One earlier timing attempt during the intermediate rollout logged a console error without retaining its message. It did not recur in subsequent timings or normal journeys.

## Archived initial release · 262d43a

The historical counts, payloads, timings and build identifiers below describe the pre-optimization checkpoint.

| Release evidence | Status |
|---|---|
| Public GitHub URL | [EBookDigital/FirstDayFund](https://github.com/EBookDigital/FirstDayFund) · signed-out HTTP 200 |
| Public demo URL | [First Day Fund](https://ebookdigital.github.io/FirstDayFund/) · HTTPS enforced, opens the app under `./app/` |
| Verified Pages release | [d7141b5](https://github.com/EBookDigital/FirstDayFund/commit/d7141b505e87462f2ce2f9c2fd87eaece32bf6f6) · [successful build and deployment](https://github.com/EBookDigital/FirstDayFund/actions/runs/50649604840) from `main` at `/(root)` |
| Published five-file branch | [gh-pages](https://github.com/EBookDigital/FirstDayFund/tree/gh-pages) · `87563e4d1f6d39057eaaba69ccb4d6ff97e421bb` |
| Identical Git tree for `main:app` and `gh-pages` | `8892c10ead046fb376f3957be9c82d93c0572f7d` |
| Adult volunteers / shelter | Both **PENDING**. No participant sessions, contacts, feedback or payments. [Owner protocol](USER_VALIDATION.md). |

## Regression and integrity

- `node --test tests/app.test.mjs` on Node 24.22.3 passed the original **13/13**, then **15/15** including two accessibility regressions. Three original replays and the modified pair matched. Maximum absolute error over eight Poisson predictions and 16 continuous endpoints was 5.69 × 10⁻¹⁴ or less. Baselines, whole counts, displayed bounds and tested integer-cent outcomes matched exactly.
- `python3 -B src/evaluate_economics.py` on CPython 3.12.14 reproduced all [seven scenarios](ECONOMICS_REPORT.md) over 55 paired weeks each. Original weekly gap MAE was $682.11 for ML, $782.29 for B1 and $778.33 for B2. Relative gains ranged from 6.52–12.81% and 4.02–18.44% respectively. No fitting, reselection or data changes.
- A fresh local clone of the 23 tracked files passed both commands in the same environment. All 21 rows matched the Stage 5 economic table for MAE, mean under- and over-asking, frequencies, ties and zero forecasts. The checkout remained clean. The five-file fallback tree matched the app tree.

| SHA-256 verified locally | Digest |
|---|---|
| `artifacts/model.json` and `app/model.json`, 4,257 bytes each | `265a3cb99fb050b1f8937d5abde3c837f8155809a6dc589b49db2dc22b281b3f` |
| `data/processed/weekly_forecasting.csv` | `356799f80d18807687ece70a73128874142ae5daec7f0c62f5685c681a14d9ff` |

## Local browser results

Playwright 1.62.1 ran headless Linux browsers over loopback HTTP. These were emulated viewports, with no physical phone, Safari device or assistive technology session.

| Engine | Widths in CSS pixels | Journey result |
|---|---|---|
| Chromium 156.0.8078.79 | 320, 390, 768, 1366 | 4 passed |
| Firefox 153.0 | 1366 | 1 passed |
| WebKit WPE 26.5 | 390 | 1 passed |

- Loaded all three replays, revealed recorded outcomes and tested a fresh Monday, count changes, invalid dates and counts, recovery, manual and automatic commitments, malformed money, high counts up to 500 and the unit price ceiling. Editing disabled historical reveal and cleared pending and confirmed gifts. Restoring the original re-enabled reveal.
- Selected gifts, previewed, confirmed, tried duplicate confirmation, rejected excess amounts and applied sequential gifts through exact closure. Refresh cleared session state. A second Chromium check under `/first-day-fund/` at 390 × 812 verified the owner answer key. Changing 57 cats to 66 gave a $1,288 gap. A $30 preview retained $0 confirmed, then one receipt left $1,258.
- Injected a missing model, invalid JSON and incompatible schema. Each blocked checkout with a visible error. The intentional HTTP 404 produced a resource error in Chromium and WebKit. No uncaught exceptions across journeys, no console errors on ordinary runs and no unexpected external requests.

### Release branch recheck · 20 December 2026 UTC

Served the five blobs directly from local `gh-pages` under `/first-day-fund/` on loopback and verified their bytes against `app/`. The six browser/width combinations above passed again. WebKit used its WPE executable with the cached Linux libraries. Mobile widths used Asia/Kuala_Lumpur and larger widths used America/Chicago. All three original gaps matched ($1,270, $1,960, $866). For a new 13 March 2028 week based on the first replay, changing last week's cats to 66 and dogs two weeks back to 81 produced $1,334 in both zones. Setting cat cost to $33.05 and commitments to $123.45 produced $4,652.60. All six rejected one cent over the cap, counted $12.34 only once on a duplicate attempt, then closed at exactly $0. Initial load and reload each used five requests. No external calls or console errors occurred. This verifies local path handling. Public results follow below.

## Accessibility

axe-core 4.14.1 found a mismatch between the methodology button's accessible and visible names and flagged the editors' atomic status regions. Corrected the label and explicitly set polite live announcements in `app/index.html`. Both new tests caught the original issues. The repeat scan reported zero violations across nine Chromium states covering initial, methodology, both editors, outcomes, invalid gift, preview, receipt and invalid forecast. Automated checks cannot establish WCAG compliance.

Keyboard review covered visible 3 px focus, dialog entry, Escape and return to trigger. With a modal open, Tab and Shift+Tab did not reach background page controls. Reverse navigation briefly visited browser controls in Chromium. Editing, preview and confirmation worked by keyboard alone and focus reached the receipt. Inspected input labels, inline errors, alert/status regions and reduced motion (meter transition 0 s). Actual screen reader speech remains unverified.

Manual contrast checks for the meter's white and light text on forest green were 9.48:1 and 7.74:1. Error text on pale red measured 6.94:1. Focus amber on cream measured 4.77:1. At 390 px, visible form controls and buttons sampled on the page and editors measured at least 35 px wide and 36 px high. Some are smaller than 44 px. No page overflow at tested widths. At 683 px with 200% CSS zoom, the header wrapped and the page and tested dialogs fit horizontally. Native OS magnification and physical touch remain unchecked.

## Load and cost

| Local HTTP asset | Bytes | Content type |
|---|---:|---|
| index.html | 20,132 | text/html |
| styles.css | 15,829 | text/css |
| app.mjs | 12,253 | text/javascript |
| inference.mjs | 6,772 | text/javascript |
| model.json | 4,257 | application/json |

All five returned HTTP 200 and matched disk. **59,243 bytes** uncompressed after the 40-byte accessibility fix. Five initial requests, zero external runtime requests, paid APIs or third-party runtime dependencies. Source links require deliberate navigation. Five fresh Chromium contexts at 1366 × 850, reduced motion, unthrottled local HTTP, yielded median load-event end 188.9 ms, first contentful paint 216 ms and populated visible forecast 230.2 ms from navigation start. See the separate public timing below.

## Publication review

There was no prior local Git history. The release allowlist excludes account material, caches, restricted data and participant records. Reviewed text files, file types, credential/contact patterns and Git trees. Both raw CSVs contain daily counts only. Weekly features derive from [City of Austin Public Domain data](https://data.austintexas.gov/api/views/wter-evkm.json). No private records or restricted datasets were identified. Only the five application files belong on the demo host.

## Public release and owner setting

The owner's README-only commit `6d099a7` and prepared history `a273b08` were merged at `979b102`. Both remain ancestors of main. The push was fast-forward. Downloaded both release archives anonymously and compared each file byte for byte against disk. The test CSV, canonical model, five app files, tests, licenses and earlier analysis reports are unchanged.

GitHub returned HTTP 403 when the integration attempted to change the Pages source. The active `main` root uses a 306-byte HTML redirect with a fallback link and Jekyll exclusions in `_config.yml`. The requested URL now opens the real application. Eight sampled non-site paths, including both a raw and processed dataset, training code, tests, the canonical artifact and report, returned 404 on Pages. Source remains available in GitHub.

For direct five-file serving, the owner can open [Settings → Pages](https://github.com/EBookDigital/FirstDayFund/settings/pages), choose **Deploy from a branch → gh-pages → /(root) → Save** and leave **Enforce HTTPS** enabled. Verify the project root again after the switch. The root URL stays unchanged. Retire the two temporary main-branch deployment files only after verification.

## Live HTTPS results

- Anonymous HTTPS GETs verified the root and all five application resources. Each returned 200. All five bodies matched the table and local bytes, including both JavaScript modules as `text/javascript` and the frozen model digest. No login, third-party runtime traffic, checkout requests or uncaught application errors appeared.
- Fresh Playwright sessions opened the supplied root URL in Chromium at 390 and 1366 px, WebKit at 320 px and Firefox at 768 px. Firefox initially lacked the environment's proxy issuer. A disposable profile imported system-trusted certificates for the successful check. TLS verification stayed enabled. All four journeys passed with no horizontal overflow or console errors.
- Confirmed all three replays, outcome reveal and restrictions, invalid entries and recovery, automatic and manual budgets, fresh 2028 inputs and the $4,652.60 gap above. A one-cent excess failed. A $12.34 simulated gift produced one receipt despite a repeated confirmation attempt. The next gift closed the appeal at zero. Edits cleared gifts and pending amounts. Reload returned $1,270. No real money could move through this interface.
- Six initial requests include the redirect. From the root, three fresh Chromium contexts at 1366 × 850 with reduced motion reached the visible forecast and $1,270 gap in 997, 786 and 1,142 ms (median **997 ms**). This is Playwright wall time through the cloud test network, including navigation and polling. It cannot predict individual user latency.

## Hosting economics

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) serves this public noncommercial simulation. The [published limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) include 1 GB site size and soft limits of 100 GB/month and 10 builds/hour. Provider access logs may exist. Conditional technology cost remains **$0 per 1,000 monthly active users** with the provider subdomain and browser inference. The current root journey transfers 59,549 uncompressed bytes before headers. At 1, 5 or 10 uncached visits each, the estimated totals are 59.549, 297.745 and 595.490 decimal MB. This updates the Stage 5 hosting assumption. No production revenue or monthly usage was measured.
