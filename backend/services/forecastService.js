const { generatePriceHistory, findCrop, hashSeed } = require('../data/demoData');

/**
 * Modular forecast service.
 * Currently generates deterministic SIMULATED demo forecasts.
 * Replace `computeForecastPoints()` with a real ML model / Python microservice call in production.
 */
function buildForecast({ cropId = 'wheat', state, district, mandi, days = 15 }) {
  const crop = findCrop(cropId);
  if (!crop) {
    const err = new Error(`Unsupported cropId "${cropId}". Use wheat, paddy, or mustard.`);
    err.statusCode = 404;
    throw err;
  }

  const allowedHorizons = [7, 15, 30];
  const parsedDays = Number(days);
  const horizon = allowedHorizons.includes(parsedDays) ? parsedDays : 15;

  const historical = generatePriceHistory(crop.id, state, district, mandi, 90);
  const { history, metrics, mandi: selectedMandi } = historical;

  const latestPoint = history[history.length - 1];
  const prev7Point = history[Math.max(0, history.length - 8)];
  const momentum = (latestPoint.price - prev7Point.price) / Math.max(prev7Point.price, 1);

  const seed = hashSeed(`${crop.id}:${selectedMandi.id}:${horizon}`);
  const horizonFactor = horizon === 7 ? 0.55 : horizon === 15 ? 1.0 : 1.55;
  const baseGrowthPct = crop.trendSlope * 1.35 * horizonFactor + momentum * 18;
  const clampedGrowthPct = Math.max(-6.5, Math.min(9.5, baseGrowthPct + (((seed % 5) - 2) * 0.25)));

  const forecastPoints = [];
  const lastDate = new Date(latestPoint.date);

  for (let i = 1; i <= horizon; i += 1) {
    const d = new Date(lastDate);
    d.setDate(lastDate.getDate() + i);

    const progress = i / horizon;
    const smoothCurve = clampedGrowthPct * Math.pow(progress, 0.85);
    const oscillation = Math.sin((i + (seed % 7)) * 0.7) * 0.35;
    const predicted = Math.round(latestPoint.price * (1 + (smoothCurve + oscillation) / 100));
    const projectedDemand = Math.round(
      Math.min(96, Math.max(42, latestPoint.demandIndex + Math.sin(i * 0.45) * 4 + (clampedGrowthPct > 0 ? progress * 3 : -progress * 2)))
    );

    forecastPoints.push({
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      predictedPrice: predicted,
      demandIndex: projectedDemand
    });
  }

  const endPoint = forecastPoints[forecastPoints.length - 1];
  const changePct = Number((((endPoint.predictedPrice - latestPoint.price) / latestPoint.price) * 100).toFixed(2));

  let recommendation = 'HOLD';
  let decisionWindow = `Next ${Math.min(10, horizon)} days`;
  let decisionWindowHi = `अगले ${Math.min(10, horizon)} दिन`;
  let marketAlert = 'Steady upward demo trend observed';
  let marketAlertHi = 'डेमो डेटा में स्थिर तेजी का संकेत';

  if (changePct >= 2.2) {
    recommendation = 'HOLD';
    decisionWindow = `Hold for ${Math.min(14, horizon)} days`;
    decisionWindowHi = `${Math.min(14, horizon)} दिनों तक रोककर रखें`;
    marketAlert = 'Upside momentum expected in simulated forecast';
    marketAlertHi = 'अनुमानित रुझान में भाव बढ़ने की संभावना';
  } else if (changePct <= -1.2) {
    recommendation = 'SELL NOW';
    decisionWindow = 'Next 2–3 days';
    decisionWindowHi = 'अगले 2–3 दिन';
    marketAlert = 'Downward pressure flagged in demo forecast';
    marketAlertHi = 'डेमो पूर्वानुमान में भाव गिरने का दबाव';
  } else {
    recommendation = 'SELL SOON';
    decisionWindow = `Next ${Math.min(7, horizon)} days`;
    decisionWindowHi = `अगले ${Math.min(7, horizon)} दिन`;
    marketAlert = 'Prices likely range-bound — watch net mandi returns';
    marketAlertHi = 'भाव सीमित रहने के आसार — शुद्ध लाभ देखकर बेचें';
  }

  return {
    crop,
    mandi: selectedMandi,
    horizonDays: horizon,
    currentPrice: latestPoint.price,
    predictedPrice: endPoint.predictedPrice,
    changePct,
    recommendation,
    decisionWindow,
    decisionWindowHi,
    marketAlert,
    marketAlertHi,
    confidenceNote: 'Simulated demo estimate (not verified AI accuracy)',
    confidenceNoteHi: 'सिम्युलेटेड डेमो अनुमान (प्रमाणित AI सटीकता नहीं)',
    forecastSeries: forecastPoints,
    metrics,
    isDemo: true
  };
}

module.exports = {
  buildForecast
};
