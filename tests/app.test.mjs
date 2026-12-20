import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import {
  calculate, contribute, newSession, parseCount, parseMoney,
  remaining, reveal, seasonality, validateModel, careScenarios, giftEstimate
} from '../app/inference.mjs';

const read = path => readFileSync(new URL(path, import.meta.url));
const bytes = read('../app/model.json');
const doc = JSON.parse(bytes);
const first = doc.replays[0];
const species = ['Cat', 'Dog'];
const fixtures = [...doc.replays, doc.modified_input];

test('cost scenarios pair outward bounds without changing the point appeal', () => {
  const plan = calculate(doc, first.week_start, first.inputs);
  const original = structuredClone(plan);
  assert.deepEqual(careScenarios(plan.forecasts, doc.finance.cost_cents), [244000, 609000]);
  assert.deepEqual(careScenarios(plan.forecasts, {Cat: 3305, Dog: 0}), [66100, 287535]);
  assert.deepEqual(careScenarios(plan.forecasts, {Cat: 0, Dog: 0}), [0, 0]);
  assert.throws(() => careScenarios(plan.forecasts, {Cat: -1, Dog: 1}));
  assert.equal(plan.funding.gap_cents.selected, 127000);
  assert.deepEqual(plan, original);
});

test('illustrative fees match the economic assumptions and never alter gross gifts', () => {
  const firstGift = contribute(newSession(), 'preview', 128800, 3000);
  assert.deepEqual(giftEstimate(firstGift.pending), {fee: 120, admin: 150, net: 2730});
  assert.equal(remaining(128800, contribute(firstGift, 'confirm', 128800).gifts), 125800);
  assert.equal(10 * giftEstimate(1000).net, 8900);
  assert.deepEqual(giftEstimate(50), {fee: 32, admin: 3, net: 15});
  assert.equal(giftEstimate(1).net, 0);
  for (const x of [0, -1, 3.5, NaN, Infinity, 1000000001]) assert.throws(() => giftEstimate(x));
});

test('the methodology control exposes its visible wording, including in icon-only mode', () => {
  const html = read('../app/index.html').toString();
  const method = html.match(/<button[^>]+data-open="method"[^>]*>.*?<\/button>/s)[0];
  const label = method.match(/aria-label="([^"]+)"/)[1];
  assert.equal(label, method.match(/<span>([^<]+)<\/span>/)[1]);
});

test('both editor error destinations have explicit live announcements', () => {
  const html = read('../app/index.html').toString();
  const statuses = html.match(/<div class="editor-status"[^>]*>/g);
  assert.equal(statuses.length, 2);
  for (const node of statuses) {
    assert.match(node, /aria-live="polite"/);
    assert.match(node, /aria-atomic="true"/);
  }
});

test('static model matches the frozen artifact and rejects unsupported schemas', () => {
  assert.deepEqual(bytes, read('../artifacts/model.json'));
  assert.equal(bytes.length, 4257);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    '265a3cb99fb050b1f8937d5abde3c837f8155809a6dc589b49db2dc22b281b3f');
  assert.equal(doc.schema_version, 1);
  assert.deepEqual(doc.replays.map(r => r.week_start), ['2024-02-05', '2024-05-06', '2025-01-27']);
  validateModel(doc);
  assert.throws(() => validateModel({ ...doc, schema_version: 2 }));
  const malformed = structuredClone(doc);
  malformed.models.Cat.scale[1] = 0;
  assert.throws(() => validateModel(malformed));
});

test('three replays and the edited pair match all exported reference values', t => {
  let maxDelta = 0;
  function close(value, reference) {
    const delta = Math.abs(value - reference);
    assert.ok(delta <= 1e-8, `Expected ${reference}, received ${value}`);
    maxDelta = Math.max(delta, maxDelta);
  }
  for (const { week_start, inputs, expected } of fixtures) {
    const { forecasts, funding } = calculate(doc, week_start, inputs);
    assert.deepEqual(funding, expected.funding);
    for (const s of species) {
      const actual = forecasts[s];
      const target = expected.forecasts[s];
      close(actual.selected, target.selected);
      close(actual.interval[0], target.interval[0]);
      close(actual.interval[1], target.interval[1]);
      for (const key of ['animals', 'display_interval', 'B1', 'B2']) {
        assert.deepEqual(actual[key], target[key]);
      }
    }
  }
  t.diagnostic(`Max absolute error across 8 point forecasts and 16 endpoints = ${maxDelta}`);
});

test('forecasts are independent of replay references and recorded outcomes', () => {
  const altered = structuredClone(doc);
  altered.replays[0].expected.forecasts.Cat.selected += 100;
  altered.replays[0].reveal_only.Dog += 100;
  assert.deepEqual(calculate(altered, first.week_start, first.inputs),
    calculate(doc, first.week_start, first.inputs));
});

test('seasonal features use zero-based UTC days, 366 or 365, rounded at 12 decimals', () => {
  for (const [day, offset, year] of [['2024-03-04', 63, 366], ['2025-03-03', 61, 365]]) {
    const theta = 2 * Math.PI * offset / year;
    const { annual_sin, annual_cos } = seasonality(day);
    assert.equal(annual_sin, Number(Math.sin(theta).toFixed(12)));
    assert.equal(annual_cos, Number(Math.cos(theta).toFixed(12)));
  }
  for (const day of ['', 'not-a-date', '2024-02-06', '2025-02-31', '2024-13-01', '2024-02-05T00:00Z']) {
    assert.throws(() => seasonality(day));
  }
});

test('invalid counts and incomplete history cannot reach the model', () => {
  assert.equal(parseCount('0'), 0);
  assert.equal(parseCount('500'), 500);
  for (const value of ['', ' ', 'NaN', 'Infinity', '-3', '0.5', '1e2', '501', '3x']) {
    assert.throws(() => parseCount(value));
  }
  for (const value of [-1, 0.1, 501, NaN, Infinity]) {
    const inputs = structuredClone(first.inputs);
    inputs.Dog.previous_4[0] = value;
    assert.throws(() => calculate(doc, first.week_start, inputs));
  }
  const inputs = structuredClone(first.inputs);
  inputs.Cat.lag_52 = 501;
  assert.throws(() => calculate(doc, first.week_start, inputs));
  inputs.Cat.lag_52 = 1;
  inputs.Cat.previous_4.pop();
  assert.throws(() => calculate(doc, first.week_start, inputs));
  assert.throws(() => calculate(doc, '2024-02-06', first.inputs));
});

test('fresh inputs use the Poisson link, and a 52-week edit affects only B2', () => {
  const inputs = {
    Cat: { previous_4: [20, 33, 18, 5], lag_52: 8 },
    Dog: { previous_4: [91, 62, 70, 80], lag_52: 32 }
  };
  const forecast = () => calculate(doc, '2024-01-01', inputs).forecasts;
  const before = forecast();
  for (const s of species) {
    const m = doc.models[s];
    const x = s === 'Cat' ? [5, 19, 0, 1] : [80, 75.75, 0, 1];
    const logP = x.reduce((a, v, i) => a + m.coefficients[i] * (v - m.mean[i]) / m.scale[i], m.intercept);
    assert.ok(Math.abs(before[s].selected - Math.exp(logP)) <= 1e-8);
    assert.equal(before[s].B1, x[1]);
  }
  inputs.Cat.lag_52 = 499;
  const after = forecast();
  assert.deepEqual(after.Dog, before.Dog);
  assert.deepEqual(after.Cat, { ...before.Cat, B2: 499 });
});

test('boundary inputs yield finite predictions and safe integer funding amounts', () => {
  for (const n of [0, 500]) {
    const inputs = Object.fromEntries(species.map(s => [s, { previous_4: Array(4).fill(n), lag_52: n }]));
    const { forecasts, funding } = calculate(doc, '2024-12-30', inputs, { Cat: 100000, Dog: 100000 });
    for (const p of Object.values(forecasts)) {
      assert.ok([p.selected, ...p.interval].every(v => Number.isFinite(v) && v >= 0));
    }
    for (const cents of [funding.committed_cents, ...Object.values(funding.cost_cents), ...Object.values(funding.gap_cents)]) {
      assert.ok(Number.isSafeInteger(cents) && cents >= 0);
    }
  }
});

test('decimal parsing is cent-exact and rejects malformed and excessive money', () => {
  for (const [text, cents] of [['0', 0], ['0.01', 1], ['0.29', 29], ['9.9', 990], ['10000000', 1000000000]]) {
    assert.equal(parseMoney(text), cents);
  }
  for (const text of ['', ' ', '-0.01', 'NaN', 'Infinity', '1e3', '0.123', '1,000', '10000000.01', '9x']) {
    assert.throws(() => parseMoney(text));
  }
  assert.throws(() => parseMoney('1000.01', 100000));
  assert.throws(() => calculate(doc, first.week_start, first.inputs, { Cat: 100001, Dog: 4000 }));
  assert.throws(() => calculate(doc, first.week_start, first.inputs, undefined, Number.MAX_SAFE_INTEGER));
});

test('automatic B1 commitments follow inputs and prices, manual amounts stay fixed across methods', () => {
  const costs = { Cat: 3029, Dog: 4001 };
  const funding = (r, manual) => calculate(doc, r.week_start, r.inputs, costs, manual).funding;
  const auto = funding(first);
  assert.equal(auto.committed_cents, Math.round((46 * 3029 + 58 * 4001) * 4 / 5));
  assert.equal(auto.cost_cents.selected, 53 * 3029 + 66 * 4001);
  assert.equal(funding(doc.modified_input).cost_cents.B1, 49 * 3029 + 58 * 4001);
  for (const replay of [first, doc.modified_input]) {
    for (const override of [0, 12345, 1000000]) {
      const f = funding(replay, override);
      assert.equal(f.committed_cents, override);
      for (const key of ['selected', 'B1', 'B2']) {
        assert.equal(f.gap_cents[key], Math.max(0, f.cost_cents[key] - override));
      }
    }
  }
  assert.equal(funding(first).committed_cents, auto.committed_cents);
});

test('gifts require valid integer cents, available funds and a pending preview', () => {
  const empty = newSession();
  for (const amount of [-5, 0, 2.5, NaN, Infinity, 101]) {
    assert.throws(() => contribute(empty, 'preview', 100, amount));
  }
  assert.throws(() => contribute(empty, 'preview', 0, 1));
  assert.throws(() => contribute(empty, 'confirm', 100));
  const pending = contribute(empty, 'preview', 100, 50);
  assert.equal(pending.pending, 50);
  assert.equal(pending.gifts, 0);
  assert.throws(() => contribute(pending, 'confirm', 100, 49));
  assert.throws(() => contribute(pending, 'confirm', 49));
  const cancelled = contribute(pending, 'cancel', 100);
  assert.throws(() => contribute(cancelled, 'confirm', 100));
});

test('confirmation is single-use and sequential gifts close the appeal exactly', () => {
  let session = contribute(newSession(), 'preview', 100, 29);
  session = contribute(session, 'confirm', 100);
  assert.equal(session.receipt, 29);
  assert.equal(remaining(100, session.gifts), 71);
  assert.throws(() => contribute(session, 'confirm', 100));
  session = contribute(session, 'another', 100);
  assert.equal(session.receipt, null);
  assert.throws(() => contribute(session, 'preview', 100, 72));
  session = contribute(session, 'preview', 100, 71);
  session = contribute(session, 'confirm', 100);
  assert.equal(session.receipt, 71);
  assert.equal(remaining(100, session.gifts), 0);
  assert.throws(() => contribute(session, 'preview', 100, 1));
});

test('only originals reveal recorded counts and pre-gift gaps', () => {
  for (const replay of doc.replays) {
    const { Cat, Dog } = replay.reveal_only;
    const due = Math.max(0, Cat * 3000 + Dog * 4000 - replay.expected.funding.committed_cents);
    const gap = replay.expected.funding.gap_cents.selected;
    const paid = contribute(contribute(newSession(), 'preview', gap, 25), 'confirm', gap);
    assert.deepEqual(reveal(doc, replay, paid), { counts: { Cat, Dog }, gapCents: due });
    assert.throws(() => reveal(doc, replay, newSession(false)));
    assert.equal(reveal(doc, replay, newSession()).gapCents, due);
  }
});

test('fresh sessions after forecast and budget edits clear receipt, pending and confirmed gifts', () => {
  const repriced = calculate(doc, first.week_start, first.inputs, { Cat: 3001, Dog: 4001 });
  const revised = calculate(doc, first.week_start, doc.modified_input.inputs);
  const initialGap = first.expected.funding.gap_cents.selected;
  let state = contribute(contribute(newSession(), 'preview', initialGap, 25), 'confirm', initialGap);
  for (const { funding } of [revised, repriced]) {
    const gap = funding.gap_cents.selected;
    assert.notEqual(gap, initialGap);
    assert.ok(state.gifts || state.pending);
    state = newSession(false);
    assert.deepEqual(state, { original: false, gifts: 0, pending: null, receipt: null });
    assert.equal(remaining(gap, state.gifts), gap);
    assert.throws(() => contribute(state, 'confirm', gap));
    assert.throws(() => reveal(doc, first, state));
    state = contribute(state, 'preview', gap, 50);
  }
});

test('evidence in the app matches the published backtest and counts raw events before exclusions', () => {
  const html = read('../app/index.html').toString().split('<dialog id="method"')[1];
  const events = read('../data/raw/daily_stray_intakes.csv').toString().trim().split(/\r?\n/)
    .slice(1).reduce((sum, line) => sum + Number(line.split(',').at(-1).replaceAll('"', '')), 0);
  assert.equal(events, 117484);
  assert.ok(html.includes(events.toLocaleString('en-US')));
  const report = read('../MODEL_REPORT.md').toString();
  for (const value of ['682.11', '782.29', '778.33', '12.81%', '12.36%', '40/55', '45/55',
    '24.304', '10.895', '23.305', '10.705', '22.600', '13.109']) {
    assert.ok(html.includes(value) && report.includes(value), value);
  }
  const economics = read('../ECONOMICS_REPORT.md').toString();
  for (const gain of ['6.52', '12.81', '4.02', '18.44']) {
    assert.ok(html.includes(gain) && economics.includes(gain + '%'), gain);
  }
  assert.match(html, /too little in 29 of 55 weeks/);
  assert.match(html, /Both models lost to B1/);
});
