# First Day Fund · Stage 2 data report

**1,012 rows across 506 eligible Monday–Sunday weeks.** Each week has one Cat and one Dog row. The target counts stray intake events at one Austin center. Repeat admissions count again. No personal, payment or fundraising data enter the table.

## Source and checksums

City of Austin, [Animal Center Intakes](https://data.austintexas.gov/d/wter-evkm). The [metadata](https://data.austintexas.gov/api/views/wter-evkm.json) identified the license as **Public Domain** (`PUBLIC_DOMAIN`) and `datetime` as `calendar_date`. Retrieved **2026-12-20 UTC**. Both CSV responses returned HTTP 200, UTF-8 text/csv. The original response bodies are saved unchanged.

Exact Socrata GET requests use `https://data.austintexas.gov/resource/wter-evkm.csv` with the following URL-decoded parameters.

**[daily_stray_intakes.csv](data/raw/daily_stray_intakes.csv)** · 8,331 rows · header `day,animal_type,n`

```text
$select=date_trunc_ymd(datetime) as day,animal_type,count(*) as n
$where=intake_type='Stray' and animal_type in ('Cat','Dog')
$group=date_trunc_ymd(datetime),animal_type
$order=day,animal_type
$limit=10000
```

**[daily_all_intakes.csv](data/raw/daily_all_intakes.csv)** · 4,230 rows · header `day,n`

```text
$select=date_trunc_ymd(datetime) as day,count(*) as n
$group=date_trunc_ymd(datetime)
$order=day
$limit=10000
```

Separate aggregate controls on `wter-evkm.json` used `$select=count(*) as total,count(distinct date_trunc_ymd(datetime)) as days,min(datetime) as first,max(datetime) as last`. For strays, prepend `animal_type,` to the select expression, reuse the stray filter and set `$group=animal_type`. All totals, distinct days and date bounds matched. The 4,234-day span allows at most 8,468 species-day keys. Both queries fit one page.

| File | SHA-256 |
|---|---|
| daily_stray_intakes.csv | `ed6b17f21caed6f92944b3e37c79a4a6fed78afc9ed7272b50c6f8e9a1b6b877` |
| daily_all_intakes.csv | `71478893b91105eb320b6f68cb06da95e26148ce325615e8948d09bf04ff2f89` |
| weekly_forecasting.csv | `356799f80d18807687ece70a73128874142ae5daec7f0c62f5685c681a14d9ff` |

## Coverage and retention

Both snapshots span **2013-10-01 through 2025-05-04**, despite the catalog title ending May 5. Preserve source calendar days from `YYYY-MM-DDT00:00:00.000` without timezone conversion. The timestamps have no offset. There were no duplicate keys, malformed dates, invalid counts, unexpected columns or daily stray totals above all admissions.

| Group | Observed days | Inferred zero days | Unknown days | Admissions | Change from Stage 1 |
|---|---:|---:|---:|---:|---:|
| Stray cats | 4,129 | 94 | 11 | 53,615 | 0 |
| Stray dogs | 4,202 | 21 | 11 | 63,869 | 0 |
| All intakes | 4,230 | 0 | 4 | 173,812 | — |

Build a continuous daily calendar. Retain reported counts. Infer zero for a missing species only when both all-intake activity and the other stray species are observed. Reporting may still be partial. Leave both species unknown on these dates, with no interpolation.

- **No all-intake record** — 2021-02-14, 2021-02-15, 2021-12-25, 2024-12-25.
- **Other admissions only** — 2019-12-25, 2021-02-18, 2023-01-01, 2023-02-01, 2023-12-31, 2024-11-28, 2024-12-24.

Of 605 calendar weeks, exclude the first partial week, nine weeks touching unknown dates and the complete week ending 2025-05-04 beyond cutoff. Of 594 complete in-scope targets, 52 lack initial history and 36 more lack a required history week due to gaps. This conservative rule may underrepresent quiet and holiday weeks.

## Forecast table

[weekly_forecasting.csv](data/processed/weekly_forecasting.csv) is ordered by ISO `week_start` (Monday) and `species` (Cat, Dog). `week_end` is Sunday. `intake_count` sums the seven daily counts. For Monday **t**, compute features against the unfiltered calendar, then remove unusable rows.

| Feature | Definition |
|---|---|
| `lag_1` | Week starting t − 7 days |
| `trailing_mean_4` | Sum over t − 28 through t − 1 days, divided by four |
| `lag_52` | Week starting t − 364 days |
| `annual_sin`, `annual_cos` | Sine and cosine of 2π × elapsed calendar days since January 1 of t's year ÷ days in that year, rounded to 12 decimals. Use UTC date arithmetic in JavaScript to avoid daylight-saving shifts. |

Use completed observations only, including earlier weeks within a split. A complete week can supply history even if it lacks its own features. No fitted preprocessing. Reporting delays or historical corrections cannot be reconstructed from this snapshot.

| `split` by inclusive Sunday boundary | First Monday to last Sunday retained | Cat | Dog | Rows |
|---|---|---:|---:|---:|
| train through 2021-12-31 | 2014-10-06 to 2021-12-19 | 364 | 364 | 728 |
| validation in 2022 | 2022-01-24 to 2022-12-18 | 45 | 45 | 90 |
| calibration in 2023 | 2023-03-06 to 2023-12-24 | 42 | 42 | 84 |
| test from 2024-01-01 through 2025-04-30 | 2024-02-05 to 2025-04-27 | 55 | 55 | 110 |

## Training-only findings

| Species | Mean ± sample SD | Min / Q1 / median / Q3 / max | Lowest and highest monthly means |
|---|---|---|---|
| Cat | 92.75 ± 51.23 | 11 / 53 / 83.5 / 127 / 257 | January 41.7 to May 153.0 |
| Dog | 119.69 ± 38.56 | 17 / 104.75 / 128 / 145 / 215 | April 109.9 to February 128.6 |

| Pearson correlation with intake | lag_1 | trailing_mean_4 | lag_52 | annual_sin | annual_cos |
|---|---:|---:|---:|---:|---:|
| Cat | 0.876 | 0.863 | 0.600 | −0.056 | −0.669 |
| Dog | 0.788 | 0.835 | 0.327 | 0.017 | 0.042 |

Recent counts correlate strongly for both species. Cats show stronger annual seasonality. By Monday year, eligible weekly means in 2019, 2020 and 2021 were 120.9, 46.6 and 76.8 for cats and 145.2, 59.5 and 73.4 for dogs (50, 48 and 44 weeks). Unequal coverage and possible operational shifts limit causal interpretation and transfer to other shelters. These associations do not establish forecast accuracy.

## Reproduction and validation

Run `python3 src/prepare_data.py` from the project root with Python 3.10+ and the two raw files. Standard library only. The script checks the pinned inputs, rebuilds the processed CSV and prints training summaries. Keep assertions enabled.

Two network-disabled reruns under Python 3.12.14 reproduced identical bytes. Independent checks on the saved CSV confirmed exact eligible keys, ordering, nonoverlapping splits, Monday–Sunday boundaries, complete nonnegative integer targets, finite features and exact historical windows. All 228 eligible weeks with intervening gaps preserved the 364-day lag. No model fitting, calibration or held-out performance analysis was performed.
