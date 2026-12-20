const test = require('node:test');
const assert = require('node:assert');
const ChemCalc = require('../chemcalc.js');

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' != ' + b);

test('sq m job: 100 m2, 2 coats, 2 m2/L, 10% wastage', () => {
  const r = ChemCalc.calculate({ area: 100, areaUnit: 'sqm', coveragePerCoat: 2, coats: 2, wastagePct: 10 });
  close(r.netQuantity, 100);
  close(r.totalQuantity, 110);
  close(r.quantityPerSqm, 1.1);
});

test('sq ft is the default unit', () => {
  const r = ChemCalc.calculate({ area: 1076.39, coveragePerCoat: 1, wastagePct: 0 });
  close(r.areaSqm, 100);
});

test('packs round up and cost follows packs', () => {
  const r = ChemCalc.calculate({ area: 100, areaUnit: 'sqm', coveragePerCoat: 2, coats: 2, wastagePct: 10, packSize: 20, packPrice: 3500 });
  assert.strictEqual(r.packs, 6);
  assert.strictEqual(r.cost, 21000);
});

test('exact pack multiple does not add an extra pack', () => {
  const r = ChemCalc.calculate({ area: 40, areaUnit: 'sqm', coveragePerCoat: 2, wastagePct: 0, packSize: 20 });
  assert.strictEqual(r.packs, 1);
});

test('no pack size means no packs or cost', () => {
  const r = ChemCalc.calculate({ area: 10, areaUnit: 'sqm', coveragePerCoat: 1 });
  assert.strictEqual(r.packs, null);
  assert.strictEqual(r.cost, null);
});

test('invalid input throws', () => {
  assert.throws(() => ChemCalc.calculate({ area: 0, coveragePerCoat: 1 }));
  assert.throws(() => ChemCalc.calculate({ area: 10, coveragePerCoat: -1 }));
  assert.throws(() => ChemCalc.calculate({ area: 10, areaUnit: 'acre', coveragePerCoat: 1 }));
});

test('every preset is usable', () => {
  for (const p of ChemCalc.PRESETS) {
    const r = ChemCalc.calculate({ area: 1000, coveragePerCoat: p.coveragePerCoat, coats: p.coats, wastagePct: p.wastagePct });
    assert.ok(r.totalQuantity > 0, p.id);
    assert.strictEqual(ChemCalc.getPreset(p.id), p);
  }
});
