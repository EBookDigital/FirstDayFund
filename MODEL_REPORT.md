# First Day Fund · Stage 3 model report

**Decision.** Freeze separate Poisson models for cats (α 0.01) and dogs (α 1.0). Both won on 2022 validation. On the later test weeks, the four-week mean beat both models for species counts. The selected pair yielded the lowest simulated pooled funding-gap error under the specified assumptions.

## Reproduction and data integrity

From the project root, run with assertions enabled. Neither step needs network access once dependencies are installed.

```sh
python3 -B src/prepare_data.py
python3 -B src/train_model.py
```

The verified environment used CPython 3.12.14, NumPy 2.3.5, SciPy 1.17.0, scikit-learn 1.8.0, joblib 1.5.3 and threadpoolctl 3.6.0. The [training script](src/train_model.py) limits fitting to one thread. A standalone reproduction matched the first run's metrics and exported bytes.

An offline rebuild from both original [Austin snapshots](DATA_REPORT.md) reproduced the processed CSV byte-for-byte. SHA-256 `356799f80d18807687ece70a73128874142ae5daec7f0c62f5685c681a14d9ff`. All 1,012 rows pair cats and dogs on 506 eligible weeks. Per species, Sunday ending dates assign 364 training weeks through 2021, 45 validation weeks in 2022, 42 calibration weeks in 2023 and 55 test weeks from 2024 through April 2025.

Forecasts use one-week-ahead inputs available by the previous Sunday. Each rolling step can use actual preceding complete weeks within the same split. Preserved calendar lags span gaps correctly. The analysis assumes timely reporting. The archive cannot identify late corrections.

## Selection before calibration

**Validation MAE in animals per week** on identical dates within each species. B1 averages the preceding four calendar weeks. B2 repeats the count exactly 52 weeks earlier.

| Species | B1 | B2 | Poisson 0.01 | Poisson 0.1 | Poisson 1.0 | Selected gain vs B1 / B2 |
|---|---:|---:|---:|---:|---:|---:|
| Cat | 19.65556 | 23.53333 | **17.92874** | 17.92996 | 17.94218 | +8.79% / +23.82% |
| Dog | 13.60000 | 21.66667 | 13.18485 | 13.18114 | **13.14670** | +3.33% / +39.32% |

Each candidate fitted StandardScaler and L2-regularized PoissonRegressor exclusively on its species' training rows. All six L-BFGS fits converged without a convergence warning (16 iterations for cats, 12 for dogs, tolerance 1e-9, limit 2,000). A Poisson candidate had to beat both baselines strictly on unrounded MAE. Ties favor baselines, then B1, or stronger regularization among tied Poisson candidates. The cat α margin is small. Choices, preprocessing and weights were frozen before calibration. No subsequent refitting or retuning used later outcomes.

## Held-out forecasts

All metrics use continuous forecasts. Signed error is prediction minus actual. Gain equals 100 × (1 − method MAE / reference MAE). Negative values mean worse performance.

| Species | Method | MAE | RMSE | Mean signed error | Gain vs B1 | Gain vs B2 |
|---|---|---:|---:|---:|---:|---:|
| Cat | B1 | 23.305 | 30.333 | −3.877 | 0% | −3.12% |
| Cat | B2 | 22.600 | 28.187 | −4.891 | +3.02% | 0% |
| Cat | Selected | 24.304 | 30.526 | −7.249 | −4.29% | −7.54% |
| Dog | B1 | 10.705 | 13.140 | +1.486 | 0% | +18.34% |
| Dog | B2 | 13.109 | 16.578 | +0.236 | −22.46% | 0% |
| Dog | Selected | 10.895 | 14.104 | +6.478 | −1.78% | +16.89% |

For each frozen model, sort absolute residuals from 2023 alone. With n = 42, the radius q is the 35th smallest, using min(n, ceil((n+1) × 0.80)). Measure inclusive coverage and width on [max(0, p−q), p+q] before display rounding. A surge is a test count at or above the species' linearly interpolated training 90th percentile.

| Species | q | Test coverage | Mean width | Threshold | Surge weeks | Surge MAE |
|---|---:|---:|---:|---:|---:|---:|
| Cat | 32.801180 | 40/55 (72.73%) | 65.602 | 168.7 | 4 | 33.578 |
| Dog | 20.311446 | 45/55 (81.82%) | 40.623 | 159.0 | 0 | Undefined |

Cat coverage missed the nominal 80%. Few surges limit conclusions about high demand. Serial dependence, excluded weeks, possible policy shifts and small calibration samples prevent a coverage guarantee. One center cannot establish transferability to Malaysia.

## Illustrative weekly funding backtest

Pool both species for each of the same 55 weeks. Fictional prices are 3,000 cents per cat and 4,000 per dog. Round each forecast with floor(p+0.5) before pricing. Use 80% of the rounded B1 care cost as a common commitment, rounded half up to cents. Each gap is max(0, cost − commitment). The comparison gap uses recorded counts at those same assumed prices.

Let e equal predicted gap minus comparison gap. Mean absolute error, mean over-asking and mean under-asking respectively average |e|, max(e,0) and max(−e,0) across **all 55 weeks**, including ties. All arithmetic uses integer cents. Dollar means below are independently rounded to cents.

| Method | MAE USD | Mean over | Mean under | Over weeks | Under weeks | Ties |
|---|---:|---:|---:|---:|---:|---:|
| B1 | 782.29 | 323.02 | 459.27 | 25 (45.45%) | 30 (54.55%) | 0 |
| B2 | 778.33 | 330.07 | 448.25 | 23 (41.82%) | 27 (49.09%) | 5 |
| Selected | **682.11** | 318.29 | 363.82 | 25 (45.45%) | 29 (52.73%) | 1 |

Pooled MAE fell **12.81% vs B1** and **12.36% vs B2**. Under-asking still occurred in 29 weeks. Opposite species biases can offset in a pooled budget. Costs, B1-dependent commitments and clipping at zero affect this comparison. It measures simulated estimation error only. Actual receipts, donor conversion and welfare outcomes remain unmeasured.

## Stage 4 inference contract

Load [model.json](artifacts/model.json) schema 1 (4,257 bytes). All runtime parameters are included. No estimator library or server-side inference is required.

1. Read Monday `week_start` and each species' `inputs`. The four counts run oldest to newest. Compute `lag_1` from the last and `trailing_mean_4` from all four. Use `lag_52` for B2 only.
2. Compute 2π × zero-based UTC calendar day of Monday ÷ days in its year. Round sine and cosine to 12 decimals. Follow `feature_order` exactly. Standardize each value using its exported mean and scale. Compute exp(intercept + dot(coefficients, standardized values)).
3. Keep raw p for intervals. Display lower rounded down and upper rounded up. Round point counts separately before costs. Default commitments follow B1. Cap the simulated ask at the remaining nonnegative gap after commitments and simulated gifts.
4. The first eligible test Monday, first May/June Monday and first 2025 Monday are 2024-02-05, 2024-05-06 and 2025-01-27. Use `expected` only for assertions. Show `reveal_only` only for original scenarios. The modified fixture increases the first scenario's latest cat count by nine and carries no outcome.

Reconstruction from serialized JSON and raw calendar windows passed on 110 test rows plus the edited pair. Maximum absolute differences for predictions and interval bounds were both 5.69 × 10⁻¹⁴ or less (tolerance 1e-8). Feature order, scaler values, finiteness, nonnegativity, outward endpoints, half-up ties, original targets and independently calculated cents all passed. JavaScript parity remains a Stage 4 check.
