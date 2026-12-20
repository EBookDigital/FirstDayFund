"""Train, freeze, calibrate and verify First Day Fund from pinned local data."""

import csv
import hashlib
import json
import math
import warnings
from dataclasses import dataclass
from datetime import date
from decimal import Decimal, ROUND_HALF_UP

import numpy as np
from sklearn.exceptions import ConvergenceWarning
from sklearn.linear_model import PoissonRegressor
from sklearn.pipeline import Pipeline, make_pipeline
from sklearn.preprocessing import StandardScaler
from threadpoolctl import threadpool_limits

import prepare_data as prep

DATA_SHA = "356799f80d18807687ece70a73128874142ae5daec7f0c62f5685c681a14d9ff"
DEST = prep.ROOT / "artifacts/model.json"
ORDER = ("lag_1", "trailing_mean_4", "annual_sin", "annual_cos")
BASES = {"B1": "trailing_mean_4", "B2": "lag_52"}
SIZES = {"train": 364, "validation": 45, "calibration": 42, "test": 55}
FINANCE = {"currency": "USD", "cost_cents": {"Cat": 3000, "Dog": 4000},
           "commitment_percent_of_B1": 80, "simulated": True}


def load_inputs():
    assert hashlib.sha256(prep.OUTPUT.read_bytes()).hexdigest() == DATA_SHA
    with prep.OUTPUT.open(newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    assert len(rows) == 1012 and tuple(rows[0]) == prep.FIELDS
    data = {s: {name: [] for name in SIZES} for s in prep.SPECIES}
    for r in rows:
        start = date.fromisoformat(r["week_start"])
        end = date.fromisoformat(r["week_end"])
        assert start.weekday() == 0 and end == start + 6 * prep.DAY
        assert prep.split_for(end) == r["split"]
        data[r["species"]][r["split"]].append(r)
    for split, size in SIZES.items():
        cat, dog = ([r["week_start"] for r in data[s][split]] for s in prep.SPECIES)
        assert cat == dog == sorted(set(cat)) and len(cat) == size
    print("Verified dataset", DATA_SHA, SIZES, "weeks per species")
    return data


def column(rows, key="intake_count"):
    return np.array([float(r[key]) for r in rows])


def design(rows):
    return np.column_stack([column(rows, name) for name in ORDER])


def mae(actual, predicted):
    return float(np.mean(np.abs(predicted - actual)))


def gains(error, errors):
    return {b: round(100 * (1 - error / errors[b]), 4) for b in BASES}


@dataclass(frozen=True)
class Choice:
    kind: str
    pipeline: Pipeline | None = None

    def predict(self, rows):
        if self.kind in BASES:
            return column(rows, BASES[self.kind])
        return self.pipeline.predict(design(rows))

    def parameters(self):
        if self.kind in BASES:
            return {"type": self.kind, "rule": BASES[self.kind]}
        scaler, reg = self.pipeline
        return {"type": "poisson", "mean": scaler.mean_.tolist(),
                "scale": scaler.scale_.tolist(), "coefficients": reg.coef_.tolist(),
                "intercept": float(reg.intercept_)}


def select(species, train, valid):
    x, y, truth = design(train), column(train), column(valid)
    candidates = {b: Choice(b) for b in BASES}
    iterations = {}
    with warnings.catch_warnings(), threadpool_limits(limits=1):
        warnings.simplefilter("error", ConvergenceWarning)
        for alpha in (0.01, 0.1, 1.0):
            pipe = make_pipeline(StandardScaler(), PoissonRegressor(
                alpha=alpha, max_iter=2000, tol=1e-9))
            pipe.fit(x, y)
            assert pipe[0].n_samples_seen_ == len(train)
            np.testing.assert_allclose(pipe[0].mean_, x.mean(axis=0), atol=1e-12)
            np.testing.assert_allclose(pipe[0].scale_, x.std(axis=0), atol=1e-12)
            candidates[alpha] = Choice("poisson", pipe)
            iterations[alpha] = int(pipe[1].n_iter_)
    errors = {k: mae(truth, m.predict(valid)) for k, m in candidates.items()}
    assert all(math.isfinite(v) for v in errors.values())
    baseline = min(BASES, key=errors.get)  # B1 first on an exact tie.
    best = min(iterations, key=lambda a: (errors[a], -a))
    winner = best if errors[best] < errors[baseline] else baseline
    print(species, "iterations", iterations, "validation MAE", errors)
    print("Best Poisson", best, "gain %", gains(errors[best], errors),
          "selected", winner, "gain %", gains(errors[winner], errors))
    return candidates[winner], float(np.quantile(y, 0.9, method="linear"))


def freeze(data):
    decisions = {s: select(s, d["train"], d["validation"]) for s, d in data.items()}
    models = {s: m for s, (m, _) in decisions.items()}
    thresholds = {s: q for s, (_, q) in decisions.items()}
    print("Frozen", {s: m.kind for s, m in models.items()}, "surge thresholds", thresholds)
    return models, thresholds


def calibrate(model, rows):
    assert all(r["split"] == "calibration" for r in rows)
    residuals = np.sort(np.abs(column(rows) - model.predict(rows)))
    n = len(residuals)
    k = min(n, math.ceil((n + 1) * 0.80))
    assert (n, k) == (42, 35)
    return float(residuals[k - 1])


def evaluate(species, rows, model, threshold, radius):
    assert all(r["split"] == "test" for r in rows)
    y = column(rows)
    forecasts = {key: column(rows, name) for key, name in BASES.items()}
    forecasts["selected"] = model.predict(rows)
    errors = {key: mae(y, p) for key, p in forecasts.items()}
    for key, p in forecasts.items():
        assert np.all(np.isfinite(p) & (p >= 0))
        diff = p - y
        print(species, key, "MAE, RMSE, signed error, gains %",
              errors[key], float(np.sqrt(np.mean(diff**2))),
              float(diff.mean()), gains(errors[key], errors))
    p = forecasts["selected"]
    low, high = np.maximum(0, p - radius), p + radius
    covered = (y >= low) & (y <= high)
    surge = y >= threshold
    print(species, "q", radius, "covered", int(covered.sum()), "/", len(y),
          "width", float(np.mean(high - low)), "surges", int(surge.sum()),
          "surge MAE", mae(y[surge], p[surge]) if surge.any() else "undefined")
    return forecasts, low, high


def whole(p):
    assert math.isfinite(p) and p >= 0
    return math.floor(p + 0.5)


def budget(points, finance):
    """One pooled appeal. Each method shares the same B1-based commitment."""
    costs = {method: sum(whole(counts[s]) * cents
                         for s, cents in finance["cost_cents"].items())
             for method, counts in points.items()}
    committed = (costs["B1"] * finance["commitment_percent_of_B1"] + 50) // 100
    return {"committed_cents": committed, "cost_cents": costs,
            "gap_cents": {k: max(0, cost - committed) for k, cost in costs.items()}}


def backtest(weeks):
    # Means include zero-error weeks. Keep totals exact until the final cent.
    n = len(weeks)
    assert n == SIZES["test"]
    errors = {key: [w[key] - w["actual"] for w in weeks] for key in (*BASES, "selected")}
    total = {k: sum(map(abs, values)) for k, values in errors.items()}
    for k, values in errors.items():
        over = [v for v in values if v > 0]
        under = [-v for v in values if v < 0]
        assert sum(over) + sum(under) == total[k]
        means = [(2 * amount + n) // (2 * n) for amount in (total[k], sum(over), sum(under))]
        print(k, "gap MAE, over, under (cents)", means, "over/under/tie weeks",
              len(over), len(under), n - len(over) - len(under), "gains %", gains(total[k], total))


def contract(models, radii):
    return {
        "schema_version": 1, "dataset_sha256": DATA_SHA,
        "feature_order": list(ORDER),
        "features": {
            "previous_4": "Complete weekly counts from t-4 through t-1, oldest first",
            "lag_1": "previous_4[3]", "trailing_mean_4": "sum(previous_4)/4",
            "lag_52": "Count for Monday t minus 364 calendar days",
            "phase": "2*pi*(UTC days from Jan 1 to Monday t)/(365 or 366 in t's year)",
            "annual_sin": "round(sin(phase),12)", "annual_cos": "round(cos(phase),12)",
        },
        "baselines": BASES, "models": {
            s: {**m.parameters(), "q": radii[s]} for s, m in models.items()
        },
        "poisson": "exp(intercept + sum(coefficients[i]*(x[i]-mean[i])/scale[i]))",
        "interval": {"nominal": 0.8, "lower": "max(0,p-q)", "upper": "p+q"},
        "rounding": {"animals": "floor(p+0.5) before pricing each species",
                     "display_interval": "floor(lower), ceil(upper)",
                     "commitment_cents": "floor((B1_cost_cents*commitment_percent_of_B1+50)/100)"},
        "finance": FINANCE,
    }


def history(weeks, monday):
    return {s: {"previous_4": [weeks[monday - i * prep.WEEK][s] for i in (4, 3, 2, 1)],
                "lag_52": weeks[monday - 52 * prep.WEEK][s]} for s in prep.SPECIES}


def reconstruct(week_start, inputs):
    t = date.fromisoformat(week_start)
    jan = date(t.year, 1, 1)
    angle = 2 * math.pi * (t - jan).days / (date(t.year + 1, 1, 1) - jan).days
    counts = inputs["previous_4"]
    assert t.weekday() == 0 and len(counts) == 4
    assert all(type(v) is int and v >= 0 for v in [*counts, inputs["lag_52"]])
    return {"lag_1": counts[-1], "trailing_mean_4": sum(counts) / 4,
            "annual_sin": round(math.sin(angle), 12), "annual_cos": round(math.cos(angle), 12),
            "lag_52": inputs["lag_52"]}


def infer(doc, week_start, inputs):
    """Reference scoring from JSON and past inputs only. No estimator or target."""
    forecasts = {}
    for s, params in doc["models"].items():
        values = reconstruct(week_start, inputs[s])
        if params["type"] == "poisson":
            terms = [w * ((values[key] - mu) / scale) for key, w, mu, scale in zip(
                doc["feature_order"], params["coefficients"], params["mean"],
                params["scale"], strict=True)]
            p = math.exp(params["intercept"] + sum(terms))
        else:
            p = values[params["rule"]]
        lo, hi = max(0, p - params["q"]), p + params["q"]
        forecasts[s] = {
            "selected": p, "animals": whole(p), "interval": [lo, hi],
            "display_interval": [math.floor(lo), math.ceil(hi)],
            **{k: values[name] for k, name in doc["baselines"].items()},
        }
    points = {k: {s: f[k] for s, f in forecasts.items()} for k in (*doc["baselines"], "selected")}
    return {"forecasts": forecasts, "funding": budget(points, doc["finance"])}


def replay_dates(dates):
    return [dates[0], next(t for t in dates if t.month in (5, 6)),
            next(t for t in dates if t.year == 2025)]


def fixtures(doc, dates, weeks):
    doc["replays"] = []
    for t in replay_dates(dates):
        inputs = history(weeks, t)
        expected = infer(doc, t.isoformat(), inputs)
        doc["replays"].append({"week_start": t.isoformat(), "inputs": inputs,
                               "expected": expected, "reveal_only": weeks[t]})
    # Change only the latest Cat week. This also exercises a B1 half-animal tie.
    inputs = history(weeks, dates[0])
    inputs["Cat"]["previous_4"][-1] += 9
    first = dates[0].isoformat()
    doc["modified_input"] = {"week_start": first, "inputs": inputs,
                             "expected": infer(doc, first, inputs)}


def verify_export(doc, models, test, results, dates, weeks):
    """Cross-check serialized predictions and money against independent calculations."""
    assert doc["feature_order"] == list(ORDER) and doc["baselines"] == BASES
    assert [whole(x) for x in (0, 0.49, 0.5, 1.5, 2.5)] == [0, 0, 1, 2, 3]
    for s, model in models.items():
        params = doc["models"][s]
        if model.pipeline is not None:
            x = design(test[s])
            z = (x - params["mean"]) / params["scale"]
            np.testing.assert_allclose(z, model.pipeline[0].transform(x), atol=1e-12, rtol=0)

    cases = {r["week_start"]: r for r in doc["replays"]}
    assert list(cases) == [t.isoformat() for t in replay_dates(dates)]
    edited = doc["modified_input"]
    assert "reveal_only" not in edited and edited["week_start"] == dates[0].isoformat()
    max_point = max_bound = 0.0
    gaps = []
    for i, t in enumerate([*dates, dates[0]]):
        modified = i == len(dates)
        start = t.isoformat()
        inputs = history(weeks, t)
        if modified:
            inputs["Cat"]["previous_4"][-1] += 9
        out = infer(doc, start, inputs)
        if modified or start in cases:
            case = edited if modified else cases[start]
            assert case["inputs"] == inputs and case["expected"] == out
            if not modified:
                assert case["reveal_only"] == weeks[t]

        points = {key: {} for key in (*BASES, "selected")}
        for s, m in models.items():
            values = reconstruct(start, inputs[s])
            f = out["forecasts"][s]
            if modified:
                p = float(m.predict([values])[0])
                q = doc["models"][s]["q"]
                low, high = max(0, p - q), p + q
                row = values
            else:
                row = test[s][i]
                assert row["week_start"] == start and int(row["intake_count"]) == weeks[t][s]
                assert all(values[k] == float(row[k]) for k in values)
                forecasts, lower, upper = results[s]
                p, low, high = (float(a[i]) for a in (forecasts["selected"], lower, upper))
            for b, key in BASES.items():
                points[b][s] = float(row[key])
                assert f[b] == points[b][s]
            points["selected"][s] = p
            assert math.isfinite(p) and p >= 0 and f["animals"] == whole(p)
            max_point = max(max_point, abs(f["selected"] - p))
            max_bound = max(max_bound, abs(f["interval"][0] - low), abs(f["interval"][1] - high))
            assert f["display_interval"] == [math.floor(low), math.ceil(high)]

        # Separate decimal rounding path verifies cents and the common commitment.
        costs = {k: sum(int(Decimal(str(v[s])).to_integral_value(rounding=ROUND_HALF_UP)) * price
                        for s, price in (("Cat", 3000), ("Dog", 4000))) for k, v in points.items()}
        committed = costs["B1"] * 4 // 5  # Defaults make this exact.
        expected_gaps = {k: max(0, c - committed) for k, c in costs.items()}
        assert out["funding"] == {"committed_cents": committed, "cost_cents": costs,
                                  "gap_cents": expected_gaps}
        if not modified:
            actual = 3000 * weeks[t]["Cat"] + 4000 * weeks[t]["Dog"]
            gaps.append({**expected_gaps, "actual": max(0, actual - committed)})
    assert max_point <= 1e-8 and max_bound <= 1e-8
    print("Verified 110 test rows and modified pair. Max point and endpoint errors",
          max_point, max_bound, "All cents exact.")
    return gaps


def export(models, radii, test, results):
    dates = [date.fromisoformat(r["week_start"]) for r in test["Cat"]]
    weeks = prep.aggregate(prep.daily_calendar(prep.read_counts("all"), prep.read_counts("stray")))
    doc = contract(models, radii)
    fixtures(doc, dates, weeks)
    payload = (json.dumps(doc, allow_nan=False, separators=(",", ":")) + "\n").encode()
    gaps = verify_export(json.loads(payload), models, test, results, dates, weeks)
    DEST.parent.mkdir(exist_ok=True)
    DEST.write_bytes(payload)
    assert DEST.read_bytes() == payload
    print(DEST.name, len(payload), "bytes", hashlib.sha256(payload).hexdigest())
    return gaps


def main():
    if not __debug__:
        raise RuntimeError("Run without -O to enable integrity checks")
    data = load_inputs()
    models, thresholds = freeze(data)
    frozen = {s: m.parameters() for s, m in models.items()}
    radii = {s: calibrate(m, data[s]["calibration"]) for s, m in models.items()}
    test = {s: parts["test"] for s, parts in data.items()}
    results = {s: evaluate(s, test[s], m, thresholds[s], radii[s]) for s, m in models.items()}
    assert frozen == {s: m.parameters() for s, m in models.items()}
    backtest(export(models, radii, test, results))


if __name__ == "__main__":
    main()
