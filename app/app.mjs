import {
  calculate, contribute, newSession, parseCount, parseMoney, remaining, reveal,
  seasonality, validateModel, careScenarios, giftEstimate
} from './inference.mjs';

const $ = id => document.getElementById(id);
const text = (id, value) => { $(id).textContent = value; };
const species = ['Cat', 'Dog'];
const weeksAgo = [4, 3, 2, 1, 52];
const presets = document.querySelectorAll('[data-amount]');
const dollars = cents => (cents / 100).toFixed(2).replace(/\.00$/, '');
const usd = cents => '$' + dollars(cents).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const number = n => n.toLocaleString('en-US');
const day = (date, options) => date.toLocaleDateString('en-US', { timeZone: 'UTC', ...options });
const shift = (iso, n) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000);
function weekName(iso) {
  const a = shift(iso, 0), b = shift(iso, 6);
  const month = a.getUTCMonth() === b.getUTCMonth() ? undefined : 'short';
  return day(a, {month: 'short', day: 'numeric'}) + ' – ' +
    day(b, {month, day: 'numeric'}) + ', ' + b.getUTCFullYear();
}

let model, replay, result, costs, session, manual;
const originalGap = () => result.funding.gap_cents.selected;
const balance = () => remaining(originalGap(), session.gifts);
const editors = document.querySelectorAll('.editor');

function makeFields() {
  const grid = $('history-fields');
  for (const lag of weeksAgo) {
    const label = document.createElement('span');
    label.textContent = lag + (lag === 1 ? ' week ago' : ' weeks ago');
    grid.append(label);
    for (const s of species) {
      const field = document.createElement('input');
      field.id = s + lag;
      field.inputMode = 'numeric';
      field.autocomplete = 'off';
      field.setAttribute('aria-label', s + 's ' + label.textContent);
      grid.append(field);
    }
  }
}

function read(id, parse) {
  const field = $(id);
  try {
    return parse(field.value);
  } catch (err) {
    field.setAttribute('aria-invalid', 'true');
    throw new Error((field.getAttribute('aria-label') || field.labels[0].textContent.trim()) +
      ' — ' + err.message);
  }
}

function readPlan() {
  const start = $('monday').value;
  read('monday', seasonality);
  const inputs = {};
  costs = {};
  for (const s of species) {
    const counts = weeksAgo.map(lag => read(s + lag, parseCount));
    inputs[s] = {previous_4: counts.slice(0, 4), lag_52: counts[4]};
    costs[s] = read(s + '-input', v => parseMoney(v, 100000));
  }
  const commitment = manual ? read('commit-input', parseMoney) : null;
  result = calculate(model, start, inputs, costs, commitment);
  if (!manual) $('commit-input').value = dollars(result.funding.committed_cents);
  for (const s of species) {
    const f = result.forecasts[s];
    text(s + '-number', number(f.animals));
    $(s + '-number').classList.toggle('long', f.animals >= 1000);
    text(s + '-range', f.display_interval.map(number).join('–'));
    text(s + '-history', inputs[s].previous_4.join('  ·  '));
    text(s + '-rate', number(f.animals) + ' × ' + usd(costs[s]));
    text(s + '-cost', usd(f.animals * costs[s]));
  }
  text('total', usd(result.funding.cost_cents.selected));
  text('committed', usd(result.funding.committed_cents));
  text('care-span', careScenarios(result.forecasts, costs).map(usd).join(' – '));
}

function resetPlan() {
  replay = model.replays[$('week').selectedIndex];
  $('monday').value = replay.week_start;
  for (const s of species) {
    const h = replay.inputs[s];
    weeksAgo.forEach((lag, i) => { $(s + lag).value = lag === 52 ? h.lag_52 : h.previous_4[i]; });
    $(s + '-input').value = dollars(model.finance.cost_cents[s]);
  }
  manual = false;
  refresh(true);
}

function refresh(original = false) {
  session = newSession(original);
  $('amount').value = '';
  giftChanged();
  $('reveal').disabled = !original;
  $('restore-hint').hidden = original;
  $('notice').hidden = original;
  $('week-label').textContent = original ? 'Historical week' : 'Based on historical week';
  text('mode', manual ? 'Manual' : 'Auto');
  text('editor-mode', manual ? 'Manual' : 'Automatic');
  $('auto').disabled = !manual;
  document.querySelectorAll('.editor [aria-invalid]').forEach(el => {
    el.removeAttribute('aria-invalid');
    el.removeAttribute('aria-errormessage');
  });
  let message, problem;
  try {
    readPlan();
    const { Cat, Dog } = result.forecasts;
    text('live-baselines', 'Four-week mean · ' + Cat.B1 + ' cats, ' + Dog.B1 +
      ' dogs. Seasonal baseline · ' + Cat.B2 + ' cats, ' + Dog.B2 + ' dogs.');
    message = number(Cat.animals) + ' cats · ' + number(Dog.animals) + ' dogs · ' +
      usd(balance()) + ' needed';
    text('notice-text', 'Hypothetical week · ' + weekName($('monday').value) +
      (Math.max(Cat.animals, Dog.animals) > 500 ? ' · Extreme forecast. Treat with caution.' : ''));
  } catch (error) {
    result = null;
    const invalid = document.querySelector('.editor [aria-invalid]');
    problem = invalid?.closest('dialog');
    if (problem) invalid.setAttribute('aria-errormessage', problem.id + '-status');
    message = error.message;
    text('live-baselines', '');
    text('notice-text', message);
    for (const id of ['total', 'committed', ...species.flatMap(s =>
      ['number', 'range', 'history', 'rate', 'cost'].map(k => s + '-' + k))]) text(id, '—');
  }
  for (const dialog of editors) {
    const status = dialog.querySelector('.editor-status');
    status.textContent = message;
    status.classList.toggle('invalid', !result);
    dialog.querySelector('.done').disabled = !result;
    document.querySelector('[data-open="' + dialog.id + '"]').disabled = !!problem && dialog !== problem;
  }
  $('notice').classList.toggle('invalid', !result);
  $('scenarios').hidden = !result;
  if (!result) text('care-span', '');
  text('status', message);
  renderGift();
}

function netExample(amount) {
  const { fee, admin, net } = giftEstimate(amount);
  return 'Example for this gift only. After ' + usd(fee) + ' processing (3% + $0.30) and ' +
    usd(admin) + ' administration (5%), ' + usd(net) + ' would reach care.' +
    (fee + admin > amount ? ' Costs exceed the gift.' : '') + ' The cap uses the full gift.';
}

function renderGift() {
  const need = result ? balance() : 0;
  const total = result?.funding.cost_cents.selected ?? 0;
  const percent = !result ? 0 : !need ? 100 : Math.min(99, Math.round(100 * (total - need) / total));
  text('gap', result ? usd(need) : '—');
  text('jump-balance', !result ? 'Check inputs' : need ? usd(need) + ' left' : 'Fully covered');
  $('gap').classList.toggle('long', $('gap').textContent.length > 7);
  text('need-label', result && !need ? 'Fully covered' : 'Still needed');
  text('gifts', usd(session.gifts));
  text('covered', result ? usd(total - need) + ' of ' + usd(total) + ' covered' : 'Check your inputs');
  text('percent', percent + '%');
  $('arc').style.strokeDasharray = percent + ' 100';
  $('meter').setAttribute('aria-valuenow', percent);
  $('meter').hidden = !result;

  const { pending, receipt } = session;
  $('gift-fields').disabled = !need;
  $('fill-gap').disabled = !need;
  $('gift-entry').hidden = !!(pending || receipt || (result && !need));
  $('review').hidden = !pending;
  $('confirm').disabled = !pending;
  $('receipt').hidden = !receipt;
  $('closed').hidden = !result || !!need;
  $('another').hidden = !need;
  for (const b of presets) b.disabled = Number(b.dataset.amount) * 100 > need;
  text('closed', 'Appeal closed. The gross target is covered in this simulation. Fees could still leave a care shortfall.');
  text('pending', pending ? usd(pending) : '');
  text('after', pending ? usd(need - pending) : '');
  text('review-net', pending ? netExample(pending) : '');
  text('receipt-net', receipt ? netExample(receipt) : '');
  text('confirm', pending ? 'Confirm ' + usd(pending) + ' simulated gift' : '');
  text('receipt-text', receipt ? 'Your simulated gift of ' + usd(receipt) +
    ' brings this session’s total to ' + usd(session.gifts) + '. ' + usd(need) + ' remains.' : '');
}

function giftChanged() {
  text('gift-error', '');
  $('amount').removeAttribute('aria-invalid');
  for (const b of presets) {
    b.setAttribute('aria-pressed', String(b.dataset.amount === $('amount').value));
  }
}

function giftAction(action) {
  if (!result) return;
  try {
    const amount = action === 'preview' ? parseMoney($('amount').value) : undefined;
    session = contribute(session, action, originalGap(), amount);
  } catch (error) {
    text('gift-error', error.message);
    $('amount').setAttribute('aria-invalid', 'true');
    $('amount').focus();
    return;
  }
  if (action !== 'cancel' && action !== 'preview') $('amount').value = '';
  giftChanged();
  renderGift();
  if (session.receipt) {
    text('status', $('receipt-text').textContent);
    $('receipt').querySelector('h2').focus();
  } else if (session.pending) {
    $('review').querySelector('h2').focus();
  } else {
    $('amount').focus();
  }
}

function showOutcomes() {
  const {counts, gapCents} = reveal(model, replay, session);
  const delta = originalGap() - gapCents;
  text('gap-difference', delta === 0 ? 'The original appeal matched the recorded-count gap.' :
    'Before gifts, the model would have asked for ' + usd(Math.abs(delta)) +
    (delta < 0 ? ' too little.' : ' too much.'));
  text('actual-summary', weekName(replay.week_start) + ' · ' + counts.Cat + ' cats and ' +
    counts.Dog + ' dogs arrived. Errors use unrounded forecasts.');
  text('outcome-costs', 'Before simulated gifts, using fictional costs of ' + usd(costs.Cat) +
    ' per cat and ' + usd(costs.Dog) + ' per dog, with ' + usd(result.funding.committed_cents) + ' committed.');
  const methods = {selected: 'Poisson model', B1: '4-week mean (B1)', B2: '52-week lag (B2)'};
  $('comparisons').innerHTML = species.map(s => {
    const rows = Object.entries(methods).map(([key, name]) => {
      const p = result.forecasts[s][key];
      return '<tr><th>' + name + '</th><td>' + p.toFixed(2) + '</td><td>' +
        Math.abs(p - counts[s]).toFixed(2) + '</td></tr>';
    });
    return '<table><caption>' + s + 's · ' + counts[s] + ' recorded</caption>' +
      '<thead><tr><th>Method</th><th>Forecast</th><th>Absolute error</th></tr></thead><tbody>' +
      rows.join('') + '</tbody></table>';
  }).join('');
  const gaps = {...result.funding.gap_cents, recorded: gapCents};
  $('reveal-gaps').innerHTML = Object.entries({...methods, recorded: 'Recorded counts'})
    .map(([k, name]) => '<div><dt>' + name + '</dt><dd>' + usd(gaps[k]) + '</dd></div>').join('');
}

function setupDialogs() {
  document.querySelectorAll('svg').forEach(svg => svg.setAttribute('aria-hidden', 'true'));
  for (const dialog of document.querySelectorAll('dialog')) {
    const close = document.createElement('button');
    close.className = 'close';
    close.setAttribute('aria-label', 'Close dialog');
    close.innerHTML = '<svg class="icon"><use href="#close"/></svg>';
    close.addEventListener('click', () => dialog.close());
    (dialog.querySelector('.dialog-head') || dialog).prepend(close);
    if (dialog.id === 'outcomes') dialog.addEventListener('close', () => {
      for (const id of ['actual-summary', 'comparisons', 'reveal-gaps', 'outcome-costs', 'gap-difference']) text(id, '');
    });
  }
  for (const button of document.querySelectorAll('[data-open]')) {
    button.addEventListener('click', () => {
      const dialog = $(button.dataset.open);
      if (dialog.id === 'outcomes') showOutcomes();
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  for (const dialog of editors) {
    dialog.querySelector('.editor-status').id = dialog.id + '-status';
    dialog.addEventListener('input', e => {
      if (e.target === $('commit-input')) manual = true;
      refresh();
    });
    dialog.querySelector('.done').addEventListener('click', () => dialog.close());
  }
  for (const b of document.querySelectorAll('.reset')) {
    b.addEventListener('click', () => {
      resetPlan();
      b.closest('dialog')?.close();
      if (!b.closest('dialog')) $('week').focus();
    });
  }
}

function init(doc) {
  model = validateModel(doc);
  makeFields();
  model.replays.forEach(r => $('week').add(new Option(weekName(r.week_start), r.week_start)));
  $('week').addEventListener('change', resetPlan);
  $('auto').addEventListener('click', () => { manual = false; refresh(); });
  for (const b of [...presets, $('fill-gap')]) {
    b.addEventListener('click', () => {
      $('amount').value = b.dataset.amount ?? dollars(balance());
      giftChanged();
    });
  }
  $('amount').addEventListener('input', giftChanged);
  $('gift-form').addEventListener('submit', e => { e.preventDefault(); giftAction('preview'); });
  for (const action of ['confirm', 'cancel', 'another']) {
    $(action).addEventListener('click', () => giftAction(action));
  }
  resetPlan();
  $('loading').hidden = true;
  $('application').hidden = false;
}

setupDialogs();
$('retry').addEventListener('click', () => location.reload());
fetch('./model.json').then(response => {
  if (!response.ok) throw new Error('Model unavailable');
  return response.json();
}).then(init).catch(() => {
  $('loading').setAttribute('role', 'alert');
  text('loading', 'The forecast model could not load. Check your connection and try again. Simulated gifts are unavailable until the forecast loads.');
  $('retry').hidden = false;
});
