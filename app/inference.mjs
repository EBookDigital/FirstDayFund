// Pure browser and Node calculations. All money beyond the parser is integer cents.
const species = ['Cat', 'Dog'];
const moneyLimit = 1_000_000_000;
const countMessage = 'Enter a whole number from 0 to 500.';

function check(valid, message) {
  if (!valid) throw new Error(message);
}

function integer(value, max = Number.MAX_SAFE_INTEGER) {
  return Number.isSafeInteger(value) && value >= 0 && value <= max;
}

export function parseCount(text) {
  check(typeof text === 'string' && /^\d+$/.test(text) && integer(Number(text), 500), countMessage);
  return Number(text);
}

export function parseMoney(text, maxCents = moneyLimit) {
  check(typeof text === 'string' && /^\d+(?:\.\d{1,2})?$/.test(text),
    'Enter a dollar amount with up to two decimal places, such as 12.50.');
  const [dollars, fraction = ''] = text.split('.');
  const cents = Number(dollars) * 100 + Number(fraction.padEnd(2, '0'));
  check(integer(maxCents, moneyLimit) && integer(cents, maxCents),
    'Amount exceeds the allowed limit.');
  return cents;
}

export function seasonality(iso) {
  const message = 'Choose a valid Monday for the forecast week.';
  check(typeof iso === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(iso), message);
  const monday = new Date(iso + 'T00:00:00Z');
  const year = iso.slice(0, 4);
  check(year !== '0000' && monday.getUTCDay() === 1 && monday.toISOString().slice(0, 10) === iso, message);
  const start = Date.parse(year + '-01-01T00:00:00Z');
  const day = (monday.getTime() - start) / 86_400_000;
  const days = (Date.parse(year + '-12-31T00:00:00Z') - start) / 86_400_000 + 1;
  const angle = 2 * Math.PI * day / days;
  return {
    annual_sin: Number(Math.sin(angle).toFixed(12)),
    annual_cos: Number(Math.cos(angle).toFixed(12))
  };
}

function forecast(model, order, season, input) {
  const counts = input?.previous_4;
  check(Array.isArray(counts) && counts.length === 4 &&
    [...counts, input.lag_52].every(n => integer(n, 500)), countMessage);
  const features = {
    ...season,
    lag_1: counts[3],
    trailing_mean_4: counts.reduce((a, b) => a + b, 0) / 4
  };
  const sum = order.reduce((total, name, i) => {
    const z = (features[name] - model.mean[i]) / model.scale[i];
    return total + model.coefficients[i] * z;
  }, 0);
  const p = Math.exp(model.intercept + sum);
  const lower = Math.max(0, p - model.q);
  const upper = p + model.q;
  check(Number.isFinite(p) && integer(Math.ceil(upper)), 'The forecast is outside the supported range.');
  return {
    selected: p, animals: Math.floor(p + 0.5), interval: [lower, upper],
    display_interval: [Math.floor(lower), Math.ceil(upper)],
    B1: features.trailing_mean_4, B2: input.lag_52
  };
}

export function remaining(gap, gifts) {
  check(integer(gap) && integer(gifts), 'Use nonnegative amounts in whole cents.');
  return Math.max(0, gap - gifts);
}

// Stress-test both displayed endpoints together. These never set the appeal.
export function careScenarios(forecasts, costs) {
  return [0, 1].map(i => {
    const cents = species.reduce((total, s) => {
      const count = forecasts[s].display_interval[i];
      check(integer(count) && integer(costs[s], 100_000), 'Invalid care assumptions.');
      return total + count * costs[s];
    }, 0);
    check(integer(cents), 'Care scenario exceeds the supported range.');
    return cents;
  });
}

// Stage 5 illustration for one gift only. Half up to a whole cent per item.
export function giftEstimate(cents) {
  check(integer(cents, moneyLimit) && cents > 0, 'Use a positive gift in whole cents.');
  const fee = Math.floor((3 * cents + 50) / 100) + 30;
  const admin = Math.floor((5 * cents + 50) / 100);
  return { fee, admin, net: remaining(cents, fee + admin) };
}

export function calculate(doc, weekStart, inputs, costs = doc.finance.cost_cents, manualCommitment = null) {
  const season = seasonality(weekStart);
  const forecasts = {};
  for (const s of species) {
    check(integer(costs[s], 100_000), 'Enter a care cost from $0 to $1,000.');
    forecasts[s] = forecast(doc.models[s], doc.feature_order, season, inputs[s]);
  }
  const cost_cents = {};
  for (const method of ['B1', 'B2', 'selected']) {
    cost_cents[method] = species.reduce((total, s) =>
      total + Math.floor(forecasts[s][method] + 0.5) * costs[s], 0);
  }
  // Use the same commitment for every method. Round half up once on the pooled cost.
  const automatic = Math.floor((cost_cents.B1 * doc.finance.commitment_percent_of_B1 + 50) / 100);
  const committed_cents = manualCommitment === null ? automatic : manualCommitment;
  check(integer(committed_cents, moneyLimit), 'Enter commitments from $0 to $10,000,000.');
  const gap_cents = {};
  for (const [key, cents] of Object.entries(cost_cents)) {
    gap_cents[key] = remaining(cents, committed_cents);
  }
  return { forecasts, funding: { committed_cents, cost_cents, gap_cents } };
}

export function validateModel(doc) {
  const message = 'The forecast model is missing data or uses an unsupported format.';
  const finiteVector = a => Array.isArray(a) && a.length === 4 && a.every(Number.isFinite);
  check(doc?.schema_version === 1 && Array.isArray(doc.feature_order) &&
    doc.feature_order.join(',') === 'lag_1,trailing_mean_4,annual_sin,annual_cos' &&
    doc.finance?.currency === 'USD' && doc.finance.simulated === true &&
    doc.finance.commitment_percent_of_B1 === 80 && doc.interval?.nominal === 0.8 &&
    Array.isArray(doc.replays) && doc.replays.length === 3, message);
  for (const s of species) {
    const m = doc.models?.[s];
    check(m?.type === 'poisson' && finiteVector(m.mean) && finiteVector(m.scale) &&
      m.scale.every(v => v > 0) && finiteVector(m.coefficients) &&
      Number.isFinite(m.intercept) && Number.isFinite(m.q) && m.q >= 0 &&
      integer(doc.finance.cost_cents?.[s], 100_000), message);
  }
  for (const replay of doc.replays) {
    check(replay?.inputs && species.every(s => integer(replay.reveal_only?.[s])), message);
    calculate(doc, replay.week_start, replay.inputs);
  }
  return doc;
}

export function newSession(original = true) {
  return { original, gifts: 0, pending: null, receipt: null };
}

export function contribute(session, action, gap, amount) {
  const { gifts, pending, receipt } = session;
  const balance = remaining(gap, gifts);
  if (action === 'cancel') return { ...session, pending: null };
  if (action === 'another') {
    check(receipt !== null && balance > 0, 'No further simulated gift is available.');
    return { ...session, receipt: null };
  }
  check(balance > 0, 'This appeal is fully covered.');
  if (action === 'preview') {
    check(pending === null && receipt === null, 'Finish the current simulated gift first.');
    check(integer(amount, moneyLimit) && amount > 0, 'Enter a simulated gift of at least $0.01.');
    check(amount <= balance, 'The simulated gift exceeds the remaining gap.');
    return { ...session, pending: amount };
  }
  check(action === 'confirm' && integer(pending, balance) && pending > 0 &&
    (amount === undefined || amount === pending), 'Preview this simulated gift before confirming.');
  return { ...session, gifts: gifts + pending, pending: null, receipt: pending };
}

export function reveal(doc, replay, session) {
  check(session.original && replay.reveal_only, 'Restore the original week to reveal recorded admissions.');
  const { funding } = calculate(doc, replay.week_start, replay.inputs);
  const counts = { ...replay.reveal_only };
  const actualCost = species.reduce((total, s) => total + counts[s] * doc.finance.cost_cents[s], 0);
  return { counts, gapCents: remaining(actualCost, funding.committed_cents) };
}
