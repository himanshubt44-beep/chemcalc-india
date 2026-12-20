/*! chemcalc-india v0.1.0 | MIT License | https://github.com/himanshubt44-beep/chemcalc-india */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ChemCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SQFT_PER_SQM = 10.7639;

  // Typical starting points only. Always use the coverage printed on your
  // product's Technical Data Sheet (TDS). coveragePerCoat is in m2 per L or kg.
  var PRESETS = [
    { id: 'acrylic-roof', name: 'Acrylic elastomeric roof coating', unit: 'L', coveragePerCoat: 2.0, coats: 2, wastagePct: 10 },
    { id: 'pu-membrane', name: 'Polyurethane (PU) liquid membrane', unit: 'kg', coveragePerCoat: 1.33, coats: 2, wastagePct: 10 },
    { id: 'cementitious-2k', name: 'Cementitious 2-component waterproofing', unit: 'kg', coveragePerCoat: 1.0, coats: 2, wastagePct: 10 },
    { id: 'crystalline', name: 'Crystalline waterproofing slurry', unit: 'kg', coveragePerCoat: 1.25, coats: 2, wastagePct: 10 },
    { id: 'epoxy-primer', name: 'Epoxy primer', unit: 'L', coveragePerCoat: 7.0, coats: 1, wastagePct: 15 },
    { id: 'rust-primer', name: 'Anti-rust primer for steel', unit: 'L', coveragePerCoat: 8.0, coats: 1, wastagePct: 15 }
  ];

  function num(value, name, allowZero) {
    var n = Number(value);
    if (!isFinite(n) || n < 0 || (!allowZero && n === 0)) {
      throw new Error(name + ' must be a ' + (allowZero ? 'non-negative' : 'positive') + ' number');
    }
    return n;
  }

  function toSqm(area, unit) {
    var a = num(area, 'area');
    if (unit === 'sqm') return a;
    if (unit === undefined || unit === 'sqft') return a / SQFT_PER_SQM;
    throw new Error('areaUnit must be "sqft" or "sqm"');
  }

  /**
   * Estimate how much material a job needs.
   * @param {object} o
   * @param {number} o.area              Area to cover
   * @param {string} [o.areaUnit=sqft]   "sqft" or "sqm"
   * @param {number} o.coveragePerCoat   m2 covered by 1 L or 1 kg in one coat (from TDS)
   * @param {number} [o.coats=1]
   * @param {number} [o.wastagePct=10]   Extra for surface loss, mixing, spillage
   * @param {number} [o.packSize]        L or kg per pack/bucket
   * @param {number} [o.packPrice]       Price per pack (any currency, e.g. INR)
   */
  function calculate(o) {
    if (!o) throw new Error('options are required');
    var areaSqm = toSqm(o.area, o.areaUnit);
    var coverage = num(o.coveragePerCoat, 'coveragePerCoat');
    var coats = o.coats === undefined ? 1 : num(o.coats, 'coats');
    var wastagePct = o.wastagePct === undefined ? 10 : num(o.wastagePct, 'wastagePct', true);

    var netQuantity = (areaSqm * coats) / coverage;
    var totalQuantity = netQuantity * (1 + wastagePct / 100);
    var result = {
      areaSqm: areaSqm,
      areaSqft: areaSqm * SQFT_PER_SQM,
      netQuantity: netQuantity,
      totalQuantity: totalQuantity,
      quantityPerSqm: totalQuantity / areaSqm,
      packs: null,
      cost: null
    };

    if (o.packSize !== undefined && o.packSize !== null && o.packSize !== '') {
      var packSize = num(o.packSize, 'packSize');
      // Small epsilon so 20.0000001 L doesn't round up to an extra bucket.
      result.packs = Math.ceil(totalQuantity / packSize - 1e-9);
      if (o.packPrice !== undefined && o.packPrice !== null && o.packPrice !== '') {
        result.cost = result.packs * num(o.packPrice, 'packPrice', true);
      }
    }
    return result;
  }

  function getPreset(id) {
    for (var i = 0; i < PRESETS.length; i++) if (PRESETS[i].id === id) return PRESETS[i];
    return null;
  }

  return { version: '0.1.0', SQFT_PER_SQM: SQFT_PER_SQM, PRESETS: PRESETS, calculate: calculate, getPreset: getPreset };
});
