const test = require('node:test');
const assert = require('node:assert');
const w = require('../src/index.js');
test('lists 13 tests', () => assert.strictEqual(w.listTests().length, 13));
test('hiv 4th gen dates', () => {
  const r = w.testDates('hiv_4th_gen', '2026-01-01', { today: '2026-01-10' });
  assert.strictEqual(r.earliest, '2026-01-19');
  assert.strictEqual(r.conclusive, '2026-02-15');
  assert.strictEqual(r.status, 'too_early');
});
test('status changes over time', () => {
  assert.strictEqual(w.testDates('chlamydia', '2026-01-01', { today: '2026-01-09' }).status, 'early_window');
  assert.strictEqual(w.testDates('chlamydia', '2026-01-01', { today: '2026-02-01' }).status, 'conclusive');
});
test('not date based', () => assert.strictEqual(w.testDates('hpv_cervical', '2026-01-01').status, 'not_date_based'));
test('unknown id throws', () => assert.throws(() => w.testDates('nope', '2026-01-01'), RangeError));
test('bad date throws', () => assert.throws(() => w.testDates('hiv_rna', 'x'), TypeError));
test('pep window', () => {
  const p = w.pepWindow('2026-01-01T00:00:00Z', { now: '2026-01-02T00:00:00Z' });
  assert.strictEqual(p.hoursLeft, 48); assert.strictEqual(p.withinWindow, true);
  assert.strictEqual(w.pepWindow('2026-01-01T00:00:00Z', { now: '2026-01-05T00:00:00Z' }).withinWindow, false);
});
test('allTestDates sorted', () => { const a = w.allTestDates('2026-01-01'); assert.strictEqual(a.length, 13); assert.strictEqual(a[0].test, 'gonorrhoea'); });
