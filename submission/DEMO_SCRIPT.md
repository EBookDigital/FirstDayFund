# First Day Fund · Demonstration

**02:53 total · 318 English narration words · 110 words/minute including pauses**
1920 × 1080 at 25 fps. English captions are burned in. The cut opens on the working interface at 00:06. Dollar amounts are USD. Use only historical Austin replays and simulated contributions.

## Storyboard and final narration

The quoted lines are the spoken script. The on-screen notes identify the principal labels, values and graphics. The analysis graphics use the [reproducible notebook](First_Day_Fund.ipynb).

### 00:00–00:06 · Opening question

Hold the original [cover](media/cover.png) over the question.

**On screen** — First Day Fund · One shelter. One week. One transparent ask.

> How much should a shelter ask for before the animals arrive?

### 00:06–00:12 · A week in Austin

Open the [public demo](https://ebookdigital.github.io/FirstDayFund/). Select May 6–12, 2024 before cutting to the live capture. Point at the week and funding panel.

**On screen** — Historical replay · Simulation only · No money changes hands.

> A shelter needs supplies on Monday. It cannot wait for Sunday's headcount.

### 00:12–00:19 · Price first-day care

Trace the two forecast cards. Keep the uncertainty ranges visible.

**On screen** — 152 cats × $30 + 83 dogs × $40 = $7,880 · Fictional unit costs

> First Day Fund forecasts stray arrivals and prices their first day of care.

### 00:19–00:28 · One capped appeal

Follow the care budget to the total and the outstanding balance.

**On screen** — Estimated $7,880 − committed $5,920 = $1,960 still needed

> Subtract existing commitments. What's left becomes one weekly appeal. These are historical replays with fictional budgets.

### 00:28–00:34 · Switch weeks

Choose Feb 5–11, 2024. Point to the opening gap in the [dashboard](media/dashboard.png).

**On screen** — 53 cats · 66 dogs · $4,230 − $2,960 = $1,270

> For February fifth, the starting gap is twelve hundred seventy dollars.

### 00:34–00:44 · Test a new input

Open Edit inputs. Replace the cat count for 1 week ago with 66. Pause on the new forecast. Select Done and point to the cat card. See the [mobile equivalent](media/mobile_inputs.png).

**On screen** — 57 → 66 last week · 53 → 56 forecast cats · 66 forecast dogs · $1,288 needed

> Change last week's cat count from fifty-seven to sixty-six. The browser now forecasts fifty-six cats.

### 00:44–00:51 · Explain the change

Move between total cost, automatic commitments and the gap. The four-week estimate also changed.

**On screen** — Care +$90 · Commitments +$72 · Appeal +$18

> Automatic commitments rise too. The new target is twelve hundred eighty-eight dollars.

### 00:51–00:59 · Check the gift

Choose $30 and Preview gift. Pause over the projected balance and fee example.

**On screen** — If confirmed, $1,258 remains · $1.20 processing + $1.50 administration leaves $27.30 for care

> Preview thirty dollars. Nothing moves until confirmation. After example fees, twenty-seven dollars and thirty cents could reach care.

### 00:59–01:08 · Confirm once

Confirm the simulated gift once. Hold on [receipt and fees](media/contribution_receipt.png). No payment details are requested.

**On screen** — Simulated receipt · $30 gross · $1,258 remaining · $0 real funds

> Confirm once. The receipt leaves twelve hundred fifty-eight dollars outstanding. No real payment occurred.

### 01:08–01:15 · Return to the original week

Choose Reset to original and Reveal actual arrivals. Hold the result. See [outcome and evidence](media/historical_evidence.png).

**On screen** — 65 cats and 73 dogs · Recorded-count gap $1,910 · Model $1,270 · 52-week lag $1,960

> Reset to reveal recorded arrivals. Our original appeal fell six hundred forty dollars short.

### 01:15–01:23 · Separate time periods

Cut to the chronological split. Each comparison uses eligible weeks only.

**On screen** — 117,484 stray admissions · 506 weeks per species · 364 train, 45 validation, 42 calibration, 55 test

> We used public Austin intake records, separating training, selection, calibration and testing by year.

### 01:23–01:31 · Count the misses

Compare the two count errors with the four-week mean (B1) and 52-week lag (B2). Lower MAE is better.

**On screen** — Cat and dog MAE · Models 24.304 and 10.895 · B1 23.305 and 10.705 · B2 22.600 and 13.109

> Across fifty-five test weeks, the four-week average beat both Poisson models on animal counts.

### 01:31–01:39 · Check the ranking

Compare errors priced separately with errors after adding signed costs for each week.

**On screen** — Before commitments · Models $1,164.18 → $768.91 · B1 $1,126.91 → $869.09 · B2 $1,202.36 → $899.09

> But cat underestimates partly offset dog overestimates. Pooling costs reversed the ranking, even before commitments.

### 01:39–01:47 · Evaluate the target

Show weekly funding-gap MAE for the original budget. All seven retrospective budgets use the same weeks.

**On screen** — Models $682.11 · B1 $782.29 · B2 $778.33 · 12.81% and 12.36% lower

> Our weekly funding gap missed by six hundred eighty-two dollars on average. That's nearly thirteen percent below the four-week baseline.

### 01:47–01:59 · Run locally in the browser

Show the five static files and estimated monthly cost under current GitHub Pages terms.

**On screen** — 65,764 bytes · 66,070 with redirect · Zero paid APIs or external runtime libraries

> Five files. About sixty-six kilobytes. Forecasts run inside your browser. No paid interfaces or inference servers.

### 01:59–02:12 · Price the demonstration

Show measured deployment statistics. Keep production costs separate from the conditional $0 demo estimate.

**On screen** — 6 requests · 18/18 tests · 44 px minimum sampled control · Median 770 ms, five Chromium runs

> Under current GitHub Pages terms, estimated demo hosting and inference cost zero dollars per thousand monthly users. A working shelter would also face operating costs.

### 02:12–02:22 · Follow a hypothetical $100

Show ten gifts under the $866 cap of the January 2025 replay. Apply fictional processing of 3% plus $0.30 per gift and a 5% administration reserve.

**On screen** — 1% of 1,000 users · $100 gross − $6 − $5 = $89 · $0 actual

> Suppose ten people give ten dollars each. After illustrative processing and administration, eighty-nine dollars remain for care. Actual donations are zero.

### 02:22–02:31 · Review before asking

Compare empirical coverage with the nominal 80% level. Flag all eight appeals with no need under recorded counts.

**On screen** — Cats 40/55 · Dogs 45/55 · Under-asked 29/55 · Eight false appeals

> The model asked for too little in twenty-nine weeks. A shelter must review the uncertainty before approving an appeal.

### 02:31–02:40 · Propose a local pilot

Pair the live mobile capture with the steps a shelter would have to verify.

**On screen** — Validate forecasts and costs · Review commitments · Authorize and reconcile · Validation pending

> Validate local costs and forecasts, then reconcile receipts. Malaysian performance and donor demand remain untested.

### 02:40–02:47 · Invite scrutiny

Return to the cover and hold the public URL.

**On screen** — ebookdigital.github.io/FirstDayFund/

> Try a different count. Inspect the gap. Decide whether the appeal makes sense.

### 02:47–02:53 · Close

Keep the identity and link readable through the last frame.

**On screen** — First Day Fund · One shelter. One week. One transparent ask.

> First Day Fund. One shelter. One week. One transparent ask.

## Production notes

Use a fresh browser session, desktop viewport 1200 × 832, on the public GitHub Pages URL. Keep automatic commitments enabled. The edited example has no historical answer. Use reset before revealing the original result. All receipt screens are simulated and the demo transfers no funds.

The screen recording and four stills show the actual public application. A pointer overlay follows the captured actions. The cover illustration was generated for this project with OpenAI image generation. Narration uses the synthetic English voice af_heart from [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) with Apache-2.0 model weights. No music or third-party recording was used. The visuals include original charts and City of Austin public-domain intake aggregates.
