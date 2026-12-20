"""Build First Day Fund weekly inputs offline from the two Austin snapshots."""

import csv
import hashlib
import math
import re
import statistics as stats
from collections import Counter
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "data/processed/weekly_forecasting.csv"
SHA256 = {
    "stray": "ed6b17f21caed6f92944b3e37c79a4a6fed78afc9ed7272b50c6f8e9a1b6b877",
    "all": "71478893b91105eb320b6f68cb06da95e26148ce325615e8948d09bf04ff2f89",
}
SPECIES = ("Cat", "Dog")
DAY = timedelta(days=1)
WEEK = 7 * DAY
SPLITS = {
    "train": date(2021, 12, 31),
    "validation": date(2022, 12, 31),
    "calibration": date(2023, 12, 31),
    "test": date(2025, 4, 30),
}
FIELDS = ("week_start", "week_end", "species", "intake_count", "lag_1",
          "trailing_mean_4", "lag_52", "annual_sin", "annual_cos", "split")


def read_counts(kind):
    path = ROOT / "data/raw" / f"daily_{kind}_intakes.csv"
    header = ["day", "animal_type", "n"] if kind == "stray" else ["day", "n"]
    counts = {}
    with path.open(encoding="utf-8", newline="") as handle:
        reader = csv.reader(handle, strict=True)
        if next(reader, None) != header:
            raise ValueError(f"Unexpected columns in {path}")
        for line, row in enumerate(reader, 2):
            if (len(row) != len(header) or not re.fullmatch(r"[1-9][0-9]*", row[-1])
                    or (kind == "stray" and row[1] not in SPECIES)):
                raise ValueError(f"Invalid grouped count or species at {path}:{line}")
            day = date.fromisoformat(row[0][:10])
            key = (day, row[1]) if kind == "stray" else day
            if row[0] != f"{day}T00:00:00.000" or key in counts:
                raise ValueError(f"Invalid day or duplicate key at {path}:{line}")
            counts[key] = int(row[-1])
    if hashlib.sha256(path.read_bytes()).hexdigest() != SHA256[kind]:
        raise ValueError(f"Snapshot changed. Reconcile and review {path} before use.")
    return counts


def daily_calendar(all_counts, stray):
    if any(d not in all_counts for d, _ in stray):
        raise ValueError("Stray observation lacks an all-intake record")
    daily = {}
    inferred = Counter()
    d = min(all_counts)
    last = max(all_counts)
    while d <= last:
        observed = {s: stray[d, s] for s in SPECIES if (d, s) in stray}
        if sum(observed.values()) > all_counts.get(d, 0):
            raise ValueError(f"Stray counts exceed all admissions on {d}")
        # Without a target-group record, reporting for both groups is uncertain.
        daily[d] = None
        if observed:
            inferred.update(s for s in SPECIES if s not in observed)
            daily[d] = {s: observed.get(s, 0) for s in SPECIES}
        d += DAY
    print("Inferred zeros", dict(inferred))
    print("Unknown days", [d.isoformat() for d, v in daily.items() if v is None])
    return daily


def aggregate(daily):
    monday = min(daily) - min(daily).weekday() * DAY
    last = max(daily)
    weeks = {}
    while monday <= last:
        days = [daily.get(monday + i * DAY) for i in range(7)]
        weeks[monday] = None if None in days else {
            s: sum(d[s] for d in days) for s in SPECIES
        }
        monday += WEEK
    return weeks


def split_for(end):
    return next((name for name, limit in SPLITS.items() if end <= limit), None)


def features(weeks):
    """Index the full calendar by date. A gap never moves the lag origin."""
    audit = Counter()
    rows = []
    for start, target in weeks.items():
        end = start + 6 * DAY
        split = split_for(end)
        previous = [weeks.get(start - i * WEEK) for i in (1, 2, 3, 4, 52)]
        if split is None:
            audit["outside window"] += 1
        elif target is None:
            audit["incomplete"] += 1
        elif None in previous:
            audit["insufficient history"] += 1
        else:
            audit[split] += 1
            jan = date(start.year, 1, 1)
            year_days = (date(start.year + 1, 1, 1) - jan).days
            phase = math.tau * (start - jan).days / year_days
            for s in SPECIES:
                rows.append(dict(
                    week_start=start, week_end=end, species=s, intake_count=target[s],
                    lag_1=previous[0][s], trailing_mean_4=sum(w[s] for w in previous[:4]) / 4,
                    lag_52=previous[4][s], annual_sin=round(math.sin(phase), 12),
                    annual_cos=round(math.cos(phase), 12), split=split,
                ))
    print("Calendar weeks", dict(audit))
    return rows


def validate(rows, daily):
    """Recompute every target and lag directly from the underlying days."""
    keys = [(r["week_start"], r["species"]) for r in rows]
    assert keys == sorted(set(keys))
    assert keys == [(d, s) for d in sorted({d for d, _ in keys}) for s in SPECIES]
    counts = Counter((r["split"], r["species"]) for r in rows)
    last_end = date.min
    for name in SPLITS:
        assert counts[name, "Cat"] == counts[name, "Dog"] > 0
        block = [r for r in rows if r["split"] == name]
        assert last_end < block[0]["week_start"]
        last_end = block[-1]["week_end"]
    for row in rows:
        start, end, species = (row[k] for k in FIELDS[:3])
        assert start.weekday() == 0 and end == start + 6 * DAY and end.weekday() == 6
        assert row["split"] == split_for(end)
        assert type(row["intake_count"]) is int
        assert all(math.isfinite(row[k]) for k in FIELDS[3:9])
        assert all(row[k] >= 0 for k in FIELDS[3:7])
        for field, offset, length in (("intake_count", 0, 7), ("lag_1", -7, 7),
                                      ("trailing_mean_4", -28, 28), ("lag_52", -364, 7)):
            window = [daily[start + i * DAY] for i in range(offset, offset + length)]
            assert None not in window
            assert row[field] == sum(d[species] for d in window) / (length // 7)
    print("Verified rows", dict(counts))


def summarize(rows):
    for species in SPECIES:
        train = [r for r in rows if r["species"] == species and r["split"] == "train"]
        y = [r["intake_count"] for r in train]
        print(species, "train mean, SD, min, quartiles, max", round(stats.mean(y), 2),
              round(stats.stdev(y), 2), min(y), stats.quantiles(y, method="inclusive"), max(y))
        for period in ("month", "year"):
            groups = {}
            for r in train:
                groups.setdefault(getattr(r["week_start"], period), []).append(r["intake_count"])
            print(period, "means", {k: round(stats.mean(v), 1) for k, v in sorted(groups.items())})
        print("Train Pearson r", {k: round(stats.correlation(y, [r[k] for r in train]), 3)
                                  for k in FIELDS[4:9]})


def main():
    daily = daily_calendar(read_counts("all"), read_counts("stray"))
    rows = features(aggregate(daily))
    validate(rows, daily)
    summarize(rows)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=FIELDS, lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    print(OUTPUT.name, len(rows), "rows, SHA-256", hashlib.sha256(OUTPUT.read_bytes()).hexdigest())


if __name__ == "__main__":
    main()
