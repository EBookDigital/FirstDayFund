# First Day Fund · Stage 6 verification

**20 December 2026 UTC · AWAITING USER ACTION.** Local checks passed. Publication and independent HTTPS checks are outstanding.

| Release evidence | Status |
|---|---|
| Public GitHub URL | Unverified. No project remote or matching accessible repository. GitHub denied repository creation to the integration. |
| Public demo URL | Unverified. Wrangler has no authenticated Cloudflare account. Pages requires a published repository. |
| Deployed version | None verified. No public functionality or remote MIME checks claimed. |
| Local source commit containing tested assets | `4db2a4ff82134073fa23b7e4bbe665e3a94d2245` |
| Local Pages fallback commit | `87563e4d1f6d39057eaaba69ccb4d6ff97e421bb` |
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

Served the five blobs directly from local `gh-pages` under `/first-day-fund/` on loopback and verified their bytes against `app/`. The six browser/width combinations above passed again. WebKit used its WPE executable with the cached Linux libraries. Mobile widths used Asia/Kuala_Lumpur and larger widths used America/Chicago. All three original gaps matched ($1,270, $1,960, $866). For a new 13 March 2028 week based on the first replay, changing last week's cats to 66 and dogs two weeks back to 81 produced $1,334 in both zones. Setting cat cost to $33.05 and commitments to $123.45 produced $4,652.60. All six rejected one cent over the cap, counted $12.34 only once on a duplicate attempt, then closed at exactly $0. Initial load and reload each used five requests. No external calls or console errors occurred. This verifies local path handling. Public serving and TLS remain pending.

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

All five returned HTTP 200 and matched disk. **59,243 bytes** uncompressed after the 40-byte accessibility fix. Five initial requests, zero external runtime requests, paid APIs or third-party runtime dependencies. Source links require deliberate navigation. Five fresh Chromium contexts at 1366 × 850, reduced motion, unthrottled local HTTP, yielded median load-event end 188.9 ms, first contentful paint 216 ms and populated visible forecast 230.2 ms from navigation start. Public network performance is unknown.

## Publication review

There was no prior local Git history. The release allowlist excludes account material, caches, restricted data and participant records. Reviewed text files, file types, credential/contact patterns and Git trees. Both raw CSVs contain daily counts only. Weekly features derive from [City of Austin Public Domain data](https://data.austintexas.gov/api/views/wter-evkm.json). No private records or restricted datasets were identified. Only the five application files belong on the demo host.

Checked official documentation on 20 December 2026 UTC. [Workers Free static asset requests](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) incur no asset request charge. [Free limits](https://developers.cloudflare.com/workers/platform/limits/#static-assets) include 20,000 files per version and 25 MiB per file. [Wrangler deploy](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy) 4.176.0 read five assets with no bindings in a dry run. Use a [workers.dev address](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) for the demo.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) is a fallback for this public, noncommercial simulation. [Limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) include 1 GB site size and soft limits of 100 GB/month and 10 builds/hour. Keep real transactions off Pages. Providers may retain access logs. The conditional demo technology estimate remains $0 per 1,000 active users on either free option. Uncached asset payloads at 1, 5 or 10 loads each would total 59.243, 296.215 or 592.430 decimal MB, excluding headers. No production traffic or costs were measured.

## Public verification checklist

On the latest access check the GitHub integration returned `Resource not accessible by integration` for repository creation. No matching repository was visible. The owner can [create an empty public repository](https://github.com/new?name=first-day-fund&visibility=public), grant the GitHub connection access and share the repository URL. Leave README, ignore rules and license initialization unchecked because the local history includes them.

1. Follow [owner publication steps](README.md#owner-publication). Use an empty public GitHub repository, authorize access and publish the reviewed source. Open the repository and download its files signed out. Record the public URL and source SHA.
2. Deploy only `app/` through Workers Free or select the [Pages branch root](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Record the provider version or published commit.
3. From a clean, signed-out session verify provider HTTPS and all five 200 responses, JavaScript module MIME types, JSON digest and asset bytes against the table. Confirm absence of login, tracking, payment requests and unexpected errors.
4. Repeat a replay, fresh input change, capped gift preview, confirmation, receipt, reset and reveal on the public desktop and mobile layouts. Confirm no money moves. Record evidence and add verified links to README, this report and project state before closing Stage 6.
