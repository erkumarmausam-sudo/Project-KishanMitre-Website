const { findCrop, generatePriceHistory } = require('../data/demoData');

/**
 * Calculates gross value, expenses, net profit, and net return per quintal.
 */
function calculateTransportNetReturn(payload = {}) {
  const {
    cropId = 'wheat',
    pricePerQuintal,
    quantity = 50,
    tripCost = 1800,
    distance = 35,
    otherCharges = 250,
    state,
    district,
    mandi
  } = payload;

  const qty = Number(quantity);
  const trip = Number(tripCost);
  const dist = Number(distance);
  const other = Number(otherCharges || 0);

  if (!Number.isFinite(qty) || qty <= 0) {
    const err = new Error('Quantity must be a positive number of quintals.');
    err.statusCode = 400;
    throw err;
  }
  if (!Number.isFinite(trip) || trip < 0) {
    const err = new Error('Transportation cost per trip cannot be negative.');
    err.statusCode = 400;
    throw err;
  }
  if (!Number.isFinite(dist) || dist < 0) {
    const err = new Error('Distance cannot be negative.');
    err.statusCode = 400;
    throw err;
  }
  if (!Number.isFinite(other) || other < 0) {
    const err = new Error('Additional charges cannot be negative.');
    err.statusCode = 400;
    throw err;
  }

  let unitPrice = Number(pricePerQuintal);
  const crop = findCrop(cropId) || findCrop('wheat');

  if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
    const hist = generatePriceHistory(crop.id, state, district, mandi, 90);
    unitPrice = hist.metrics.latestPrice;
  }

  const grossValue = Math.round(unitPrice * qty);
  const totalExpenses = Math.round(trip + other);
  const netProfit = Math.round(grossValue - totalExpenses);
  const netReturnPerQuintal = Number((netProfit / qty).toFixed(2));
  const transportPerQuintal = Number((trip / qty).toFixed(2));
  const costPerKm = dist > 0 ? Number((trip / dist).toFixed(2)) : 0;

  return {
    cropId: crop.id,
    cropName: crop.name,
    quantity: qty,
    pricePerQuintal: Math.round(unitPrice),
    distance: dist,
    grossValue,
    transportationExpenses: Math.round(trip),
    otherExpenses: Math.round(other),
    totalExpenses,
    netProfit,
    netReturnPerQuintal,
    transportPerQuintal,
    costPerKm,
    recommendation:
      transportPerQuintal > unitPrice * 0.08
        ? 'Transport cost is high relative to crop value. Consider pooling produce into a larger batch or choosing a closer mandi.'
        : 'Transport cost is efficient relative to crop value. Dispatching in this batch size preserves strong net returns.',
    recommendationHi:
      transportPerQuintal > unitPrice * 0.08
        ? 'फसल के मूल्य की तुलना में परिवहन लागत अधिक है। बड़े बैच में फसल भेजें या नज़दीकी मंडी चुनें।'
        : 'परिवहन लागत संतुलित है। इस मात्रा में फसल भेजने से अच्छा शुद्ध लाभ मिल सकता है।',
    isDemo: true
  };
}

module.exports = {
  calculateTransportNetReturn
};
