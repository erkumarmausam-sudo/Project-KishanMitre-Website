const { MANDIS, findCrop, generatePriceHistory } = require('../data/demoData');

/**
 * Filter mandis by optional state and district.
 */
function listMandis({ state, district } = {}) {
  let results = [...MANDIS];

  if (state && String(state).trim()) {
    const s = String(state).toLowerCase().trim();
    const stateFiltered = results.filter((m) => m.state.toLowerCase() === s);
    if (stateFiltered.length > 0) results = stateFiltered;
  }

  if (district && String(district).trim()) {
    const d = String(district).toLowerCase().trim();
    // Prioritize district mandis first while keeping state neighbors for comparison
    results.sort((a, b) => {
      const aMatch = a.district.toLowerCase() === d ? 0 : 1;
      const bMatch = b.district.toLowerCase() === d ? 0 : 1;
      return aMatch - bMatch;
    });
  }

  return results;
}

/**
 * Compare nearby mandis for a given crop using Net Price = Crop Price - Transport Cost.
 */
function compareMandis({ cropId = 'wheat', state, district, quantity = 50 } = {}) {
  const crop = findCrop(cropId);
  if (!crop) {
    const err = new Error(`Unsupported cropId "${cropId}". Use wheat, paddy, or mustard.`);
    err.statusCode = 404;
    throw err;
  }

  const safeQty = Math.max(1, Number(quantity) || 50);
  const candidateMandis = state
    ? MANDIS.filter((m) => m.state.toLowerCase() === String(state).toLowerCase().trim())
    : MANDIS;

  // Always show at least 3 mandis by pulling neighboring mandis if the state has only 2
  let pool = [...candidateMandis];
  if (pool.length < 3) {
    for (const m of MANDIS) {
      if (!pool.some((p) => p.id === m.id)) {
        pool.push(m);
      }
      if (pool.length >= 4) break;
    }
  }

  const comparisons = pool.map((mandi) => {
    const hist = generatePriceHistory(crop.id, mandi.state, mandi.district, mandi.name, 90);
    const grossPrice = hist.metrics.latestPrice;
    const transportCost = mandi.baseTransportPerQuintal;
    const netPrice = grossPrice - transportCost;
    const estimatedTotalReturn = netPrice * safeQty;

    return {
      mandiId: mandi.id,
      mandiName: mandi.name,
      mandiNameHi: mandi.nameHi,
      state: mandi.state,
      district: mandi.district,
      distanceKm: mandi.distanceKm,
      cropPrice: grossPrice,
      transportCost,
      netPrice,
      estimatedTotalReturn,
      demandIndex: hist.metrics.demandIndex,
      arrivalLevel: mandi.arrivalLevel,
      isLocalDistrict: district ? mandi.district.toLowerCase() === String(district).toLowerCase().trim() : false,
      isDemo: true
    };
  });

  comparisons.sort((a, b) => b.netPrice - a.netPrice);

  const ranked = comparisons.map((row, idx) => ({
    ...row,
    rank: idx + 1,
    isBest: idx === 0
  }));

  const best = ranked[0];
  const localRow = ranked.find((r) => r.isLocalDistrict) || ranked[ranked.length - 1];
  const netGainPerQuintal = best.netPrice - localRow.netPrice;
  const totalNetGain = netGainPerQuintal * safeQty;

  return {
    crop,
    quantity: safeQty,
    bestMandi: best,
    localMandi: localRow,
    netGainPerQuintal,
    totalNetGain,
    comparison: ranked,
    isDemo: true,
    disclaimer: 'Demo mandi comparison using simulated prices and estimated transport rates.'
  };
}

module.exports = {
  listMandis,
  compareMandis
};
