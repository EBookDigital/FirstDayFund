"""Offline Stage 5 checks. Print results without training or writing any artifacts."""

import hashlib
import json
import math

from prepare_data import ROOT, SPECIES
from train_model import DATA_SHA, DEST, ORDER, budget, infer, load_inputs

MODEL_SHA = "265a3cb99fb050b1f8937d5abde3c837f8155809a6dc589b49db2dc22b281b3f"
METHODS = ("selected", "B1", "B2")
N = 55
MAU = 1000
SCENARIOS = {  # Cat and dog unit costs in cents, then percent of B1 committed.
    "A": (3000, 4000, 80), "B": (1500, 2000, 80), "C": (6000, 8000, 80),
    "D": (4000, 3000, 80), "E": (3000, 4000, 50), "F": (3000, 4000, 0),
    "G": (3000, 4000, 100),
}


def rounded(numerator, denominator):
    """Round a nonnegative ratio half up using integers."""
    assert numerator >= 0 and denominator > 0
    return (2 * numerator + denominator) // (2 * denominator)


def money(cents):
    return f"{cents // 100}.{cents % 100:02d}"


def gain(error, base):
    if not base:
        return "n/a"
    sign = "-" if error > base else ""
    return sign + money(rounded(abs(base - error) * 10000, base)) + "%"


def predict(model, order, row):
    assert model["type"] == "poisson"
    terms = (w * ((float(row[key]) - mu) / scale)
             for key, w, mu, scale in zip(order, model["coefficients"], model["mean"],
                                         model["scale"], strict=True))
    return math.exp(model["intercept"] + sum(terms))


def frozen_weeks():
    raw = DEST.read_bytes()
    assert hashlib.sha256(raw).hexdigest() == MODEL_SHA
    assert (ROOT / "app/model.json").read_bytes() == raw
    doc = json.loads(raw)
    assert doc["schema_version"] == 1 and doc["dataset_sha256"] == DATA_SHA
    assert tuple(doc["feature_order"]) == ORDER
    data = load_inputs()  # Stage 3 checksum, Sunday split and paired-date checks only.
    weeks = {}
    for s in SPECIES:
        for row in data[s]["test"]:
            points = weeks.setdefault(row["week_start"], {k: {} for k in (*METHODS, "actual")})
            points["selected"][s] = predict(doc["models"][s], ORDER, row)
            for key, field in doc["baselines"].items():
                points[key][s] = float(row[field])
            points["actual"][s] = int(row["intake_count"])
    assert len(weeks) == N
    for replay in doc["replays"]:
        date = replay["week_start"]
        check = infer(doc, date, replay["inputs"])
        for s in SPECIES:
            for k in METHODS:
                assert abs(weeks[date][k][s] - check["forecasts"][s][k]) <= 1e-8
        assert weeks[date]["actual"] == replay["reveal_only"]
    return doc, weeks


def evaluate(weeks, scenario):
    cat, dog, rate = SCENARIOS[scenario]
    terms = {"cost_cents": {"Cat": cat, "Dog": dog}, "commitment_percent_of_B1": rate}
    gaps = {}
    for date, points in weeks.items():
        record = budget(points, terms)  # Stage 3 round-before-pricing, one common commitment.
        costs = record["cost_cents"]
        common = rounded(costs["B1"] * rate, 100)
        gaps[date] = record["gap_cents"]
        assert gaps[date] == {k: max(0, cost - common) for k, cost in costs.items()}
    assert len(gaps) == N
    totals = {}
    rows = {}
    for k in METHODS:
        errors = [g[k] - g["actual"] for g in gaps.values()]
        under = [-v for v in errors if v < 0]
        over = [v for v in errors if v > 0]
        ties = errors.count(0)
        assert len(under) + len(over) + ties == N
        totals[k] = sum(map(abs, errors))
        assert totals[k] == sum(under) + sum(over)
        rows[k] = (rounded(totals[k], N), rounded(sum(under), N), rounded(sum(over), N),
                   len(under), len(over), ties, sum(g[k] == 0 for g in gaps.values()))
    return gaps, totals, rows


def reproduce():
    doc, weeks = frozen_weeks()
    gaps, totals, rows = evaluate(weeks, "A")
    assert tuple(rows[k][0] for k in METHODS) == (68211, 78229, 77833)
    assert tuple(totals.values()) == (3751600, 4302600, 4280800)
    # Under, over, equal, in that order.
    assert [rows[k][3:6] for k in METHODS] == [(29, 25, 1), (30, 25, 0), (27, 23, 5)]
    for replay in doc["replays"]:
        for k in METHODS:
            assert gaps[replay["week_start"]][k] == replay["expected"]["funding"]["gap_cents"][k]
    print("Original 55-week MAE in USD", {k: money(rows[k][0]) for k in METHODS})
    return weeks, (gaps, totals, rows)


def sensitivity(weeks, original):
    print("Scenario, Cat/Dog cents, commitment %, actual zero-gap weeks, gains and loss counts vs B1/B2")
    print("  Method: MAE / under / over (USD), weeks under / over / tied / forecast zero")
    for name, assumptions in SCENARIOS.items():
        gaps, total, rows = original if name == "A" else evaluate(weeks, name)
        assert set(gaps) == set(weeks)
        if name in ("B", "C"):
            for date, g in gaps.items():
                for k in g:
                    assert g[k] * 3000 == original[0][date][k] * assumptions[0]
        if name == "G":
            assert rows["B1"][-1] == N
        zero = sum(g["actual"] == 0 for g in gaps.values())
        losses = [sum(abs(g["selected"] - g["actual"]) > abs(g[k] - g["actual"])
                      for g in gaps.values()) for k in ("B1", "B2")]
        print(name, assumptions, zero, *(gain(total["selected"], total[k]) for k in ("B1", "B2")), *losses)
        for method, row in rows.items():
            print(" ", method, *(money(v) for v in row[:3]), *row[3:])


def static_cost():
    assets = {p.name: p.stat().st_size for p in (ROOT / "app").rglob("*") if p.is_file()}
    assert set(assets) == {"index.html", "styles.css", "app.mjs", "inference.mjs", "model.json"}
    assert max(assets.values()) <= 25 * 1024**2 and len(assets) <= 20_000
    size = sum(assets.values())
    print("Static bytes", assets, "per load", size)
    for loads in (1, 5, 10):
        print(loads, "loads/user:", size * MAU * loads, "bytes/month")
    # Current free-tier, static-only demo assumption. No live-payment infrastructure.
    costs = dict(hosting=0, inference=0, provider_subdomain=0, database=0, paid_apis=0)
    print("Monthly demonstration costs (cents)", costs)
    return sum(costs.values())


def receipts(intent, gift, cap, tech, fixed=30):
    """Uniform gift intentions. A smaller final gift requires separate consent."""
    potential = intent * gift
    gross = min(potential, cap)
    full, partial = divmod(gross, gift)
    accepted = full + int(partial > 0)
    assert 0 <= accepted <= intent and gross <= cap
    # Fictional 3% plus the fixed fee per successful charge, rounded individually.
    fees = full * (rounded(3 * gift, 100) + fixed)
    if partial:
        fees += rounded(3 * partial, 100) + fixed
    admin = rounded(5 * gross, 100)  # Illustrative bookkeeping and operations reserve.
    net = gross - fees - admin - tech
    assert net >= 0 and net + fees + admin + tech == gross
    return accepted, potential, gross, fees, admin, net


def fundraising(cap, tech):
    print("One replay, 2025-01-27, no prior gifts. Gross cap USD", money(cap))
    print("Rate, intended/accepted donors, gift, potential, gross, processing, admin, "
          "care, care without fixed fee, tech, tech/gross")
    for bps in (0, 50, 100, 200, 500):
        intended, extra = divmod(MAU * bps, 10000)
        assert extra == 0
        for gift in (500, 1000, 2000):
            accepted, potential, gross, fees, admin, net = receipts(intended, gift, cap, tech)
            no_fixed = receipts(intended, gift, cap, tech, fixed=0)[-1]
            assert no_fixed - net == 30 * accepted
            share = money(rounded(tech * 10000, gross)) + "%" if gross else "n/a"
            print(money(bps) + "%", f"{intended}/{accepted}",
                  *(money(v) for v in (gift, potential, gross, fees, admin, net, no_fixed, tech)), share)


def main():
    if not __debug__:
        raise RuntimeError("Run without -O to enable checks")
    weeks, original = reproduce()
    sensitivity(weeks, original)
    cap = original[0]["2025-01-27"]["selected"]
    assert cap == 86600 and gain(0, 0) == "n/a"
    tech = static_cost()
    fundraising(cap, tech)
    assert receipts(50, 2000, cap, tech) == (44, 100000, 86600, 3918, 4330, 78352)
    print("Integrity checks passed.")


if __name__ == "__main__":
    main()
