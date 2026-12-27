/**
 * Centralized SIMULATED demo dataset for KishanMitre (SIH Prototype).
 * NOTE: All prices, forecasts, demand scores, weather suitability, and alerts
 * are synthetically generated for demonstration and are NOT live market data.
 */

const CROPS = [
  {
    id: 'wheat',
    name: 'Wheat (Gehun)',
    nameHi: 'गेहूं (Wheat)',
    shortName: 'Wheat',
    shortNameHi: 'गेहूं',
    basePrice: 2390,
    mspReference: 2275,
    season: 'Rabi',
    seasonHi: 'रबी',
    volatility: 34,
    trendSlope: 1.15,
    defaultDemand: 74,
    arrivalsBase: 420,
    isDemo: true
  },
  {
    id: 'paddy',
    name: 'Paddy (Dhan)',
    nameHi: 'धान (Paddy)',
    shortName: 'Paddy',
    shortNameHi: 'धान',
    basePrice: 2260,
    mspReference: 2183,
    season: 'Kharif',
    seasonHi: 'खरीफ',
    volatility: 46,
    trendSlope: 0.45,
    defaultDemand: 68,
    arrivalsBase: 510,
    isDemo: true
  },
  {
    id: 'mustard',
    name: 'Mustard (Sarson)',
    nameHi: 'सरसों (Mustard)',
    shortName: 'Mustard',
    shortNameHi: 'सरसों',
    basePrice: 5480,
    mspReference: 5650,
    season: 'Rabi',
    seasonHi: 'रबी',
    volatility: 82,
    trendSlope: 1.95,
    defaultDemand: 81,
    arrivalsBase: 260,
    isDemo: true
  }
];

const LOCATIONS = {
  'Uttar Pradesh': {
    nameHi: 'उत्तर प्रदेश',
    districts: {
      Ghaziabad: {
        nameHi: 'गाज़ियाबाद',
        mandis: ['Ghaziabad Mandi', 'Hapur Mandi']
      },
      Meerut: {
        nameHi: 'मेरठ',
        mandis: ['Meerut Mandi', 'Hapur Mandi']
      },
      Hapur: {
        nameHi: 'हापुड़',
        mandis: ['Hapur Mandi', 'Ghaziabad Mandi']
      }
    }
  },
  Punjab: {
    nameHi: 'पंजाब',
    districts: {
      Ludhiana: {
        nameHi: 'लुधियाना',
        mandis: ['Ludhiana Mandi', 'Amritsar Mandi']
      },
      Amritsar: {
        nameHi: 'अमृतसर',
        mandis: ['Amritsar Mandi', 'Ludhiana Mandi']
      }
    }
  },
  Haryana: {
    nameHi: 'हरियाणा',
    districts: {
      Karnal: {
        nameHi: 'करनाल',
        mandis: ['Karnal Mandi', 'Hisar Mandi']
      },
      Hisar: {
        nameHi: 'हिसार',
        mandis: ['Hisar Mandi', 'Karnal Mandi']
      }
    }
  }
};

const MANDIS = [
  {
    id: 'ghaziabad-mandi',
    name: 'Ghaziabad Mandi',
    nameHi: 'गाज़ियाबाद मंडी',
    state: 'Uttar Pradesh',
    district: 'Ghaziabad',
    distanceKm: 18,
    baseTransportPerQuintal: 32,
    priceOffset: { wheat: 15, paddy: 20, mustard: 40 },
    demandOffset: 2,
    arrivalLevel: 'High',
    weatherSuitability: 'Optimal',
    isDemo: true
  },
  {
    id: 'hapur-mandi',
    name: 'Hapur Mandi',
    nameHi: 'हापुड़ मंडी',
    state: 'Uttar Pradesh',
    district: 'Hapur',
    distanceKm: 34,
    baseTransportPerQuintal: 48,
    priceOffset: { wheat: 78, paddy: 65, mustard: 135 },
    demandOffset: 7,
    arrivalLevel: 'Moderate',
    weatherSuitability: 'Optimal',
    isDemo: true
  },
  {
    id: 'meerut-mandi',
    name: 'Meerut Mandi',
    nameHi: 'मेरठ मंडी',
    state: 'Uttar Pradesh',
    district: 'Meerut',
    distanceKm: 52,
    baseTransportPerQuintal: 64,
    priceOffset: { wheat: 54, paddy: 92, mustard: 85 },
    demandOffset: 4,
    arrivalLevel: 'High',
    weatherSuitability: 'Good',
    isDemo: true
  },
  {
    id: 'ludhiana-mandi',
    name: 'Ludhiana Mandi',
    nameHi: 'लुधियाना मंडी',
    state: 'Punjab',
    district: 'Ludhiana',
    distanceKm: 24,
    baseTransportPerQuintal: 38,
    priceOffset: { wheat: 85, paddy: 110, mustard: 95 },
    demandOffset: 6,
    arrivalLevel: 'High',
    weatherSuitability: 'Optimal',
    isDemo: true
  },
  {
    id: 'amritsar-mandi',
    name: 'Amritsar Mandi',
    nameHi: 'अमृतसर मंडी',
    state: 'Punjab',
    district: 'Amritsar',
    distanceKm: 62,
    baseTransportPerQuintal: 70,
    priceOffset: { wheat: 62, paddy: 132, mustard: 65 },
    demandOffset: 3,
    arrivalLevel: 'Moderate',
    weatherSuitability: 'Good',
    isDemo: true
  },
  {
    id: 'karnal-mandi',
    name: 'Karnal Mandi',
    nameHi: 'करनाल मंडी',
    state: 'Haryana',
    district: 'Karnal',
    distanceKm: 28,
    baseTransportPerQuintal: 40,
    priceOffset: { wheat: 72, paddy: 120, mustard: 112 },
    demandOffset: 5,
    arrivalLevel: 'Moderate',
    weatherSuitability: 'Optimal',
    isDemo: true
  },
  {
    id: 'hisar-mandi',
    name: 'Hisar Mandi',
    nameHi: 'हिसार मंडी',
    state: 'Haryana',
    district: 'Hisar',
    distanceKm: 58,
    baseTransportPerQuintal: 66,
    priceOffset: { wheat: 38, paddy: 45, mustard: 168 },
    demandOffset: 4,
    arrivalLevel: 'Low',
    weatherSuitability: 'Good',
    isDemo: true
  }
];

const ALERTS_TEMPLATE = [
  {
    id: 'alert-wheat-spike',
    cropId: 'wheat',
    state: 'Uttar Pradesh',
    district: 'Hapur',
    type: 'price_spike',
    severity: 'warning',
    icon: 'trending-up',
    title: 'Demo Alert: Sudden Wheat Price Rise',
    titleHi: 'डेमो अलर्ट: गेहूं के भाव में अचानक तेजी',
    message: 'Simulated prices rose ~3.8% over the past 7 days in Hapur belt due to tighter local arrivals.',
    messageHi: 'स्थानीय आवक कम होने से हापुड़ क्षेत्र में गेहूं का अनुमानित भाव पिछले 7 दिनों में ~3.8% बढ़ा है।',
    isDemo: true
  },
  {
    id: 'alert-paddy-arrivals',
    cropId: 'paddy',
    state: 'Punjab',
    district: 'Ludhiana',
    type: 'high_arrivals',
    severity: 'info',
    icon: 'truck',
    title: 'Demo Alert: High Market Arrivals',
    titleHi: 'डेमो अलर्ट: मंडी में अधिक आवक',
    message: 'Elevated simulated paddy arrivals in Ludhiana & Amritsar may keep near-term prices range-bound.',
    messageHi: 'लुधियाना और अमृतसर में धान की अधिक आवक के कारण निकट अवधि में भाव सीमित रह सकते हैं।',
    isDemo: true
  },
  {
    id: 'alert-mustard-demand',
    cropId: 'mustard',
    state: 'Haryana',
    district: 'Hisar',
    type: 'price_variation',
    severity: 'warning',
    icon: 'activity',
    title: 'Demo Alert: Unusual Mustard Price Variation',
    titleHi: 'डेमो अलर्ट: सरसों के भाव में असामान्य उतार-चढ़ाव',
    message: 'Oil-mill buyer demand is elevated in simulated Hisar data, creating wider spreads across mandis.',
    messageHi: 'हिसार के डेमो डेटा में तेल मिल की मांग बढ़ने से मंडियों के बीच भाव का अंतर बढ़ा है।',
    isDemo: true
  },
  {
    id: 'alert-paddy-drop',
    cropId: 'paddy',
    state: 'Uttar Pradesh',
    district: 'Ghaziabad',
    type: 'price_drop',
    severity: 'danger',
    icon: 'trending-down',
    title: 'Demo Alert: Short-Term Price Dip',
    titleHi: 'डेमो अलर्ट: अल्पकालिक भाव गिरावट',
    message: 'Simulated moisture adjustments caused a minor 1.9% dip in sample local paddy bids.',
    messageHi: 'नमी संबंधी कटौती के कारण स्थानीय धान के डेमो भाव में लगभग 1.9% की हल्की गिरावट दिखी।',
    isDemo: true
  },
  {
    id: 'alert-wheat-demand',
    cropId: 'wheat',
    state: 'Haryana',
    district: 'Karnal',
    type: 'weak_demand',
    severity: 'info',
    icon: 'alert-circle',
    title: 'Demo Alert: Moderate Buyer Demand',
    titleHi: 'डेमो अलर्ट: मध्यम खरीदार मांग',
    message: 'Simulated buyer activity is steady but softer than last week; compare net return before dispatching.',
    messageHi: 'डेमो डेटा में मांग स्थिर लेकिन पिछले सप्ताह से थोड़ी नरम है; भेजने से पहले शुद्ध लाभ की तुलना करें।',
    isDemo: true
  }
];

function hashSeed(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function findCrop(cropId = 'wheat') {
  const normalized = String(cropId || 'wheat').toLowerCase().trim();
  return CROPS.find((c) => c.id === normalized) || null;
}

function findMandiByNameOrId(mandiRef, state, district) {
  if (mandiRef) {
    const key = String(mandiRef).toLowerCase().trim();
    const match = MANDIS.find((m) => m.id === key || m.name.toLowerCase() === key);
    if (match) return match;
  }
  if (district) {
    const dKey = String(district).toLowerCase().trim();
    const match = MANDIS.find((m) => m.district.toLowerCase() === dKey);
    if (match) return match;
  }
  if (state) {
    const sKey = String(state).toLowerCase().trim();
    const match = MANDIS.find((m) => m.state.toLowerCase() === sKey);
    if (match) return match;
  }
  return MANDIS[0];
}

/**
 * Generates deterministic 90-day simulated price & demand history.
 */
function generatePriceHistory(cropId = 'wheat', state, district, mandiName, days = 90) {
  const crop = findCrop(cropId) || CROPS[0];
  const mandi = findMandiByNameOrId(mandiName, state, district);
  const seed = hashSeed(`${crop.id}:${mandi.id}`);
  const offset = (mandi.priceOffset && mandi.priceOffset[crop.id]) || 0;

  const totalDays = Math.min(Math.max(Number(days) || 90, 14), 120);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const series = [];
  const startBase = crop.basePrice + offset - crop.trendSlope * totalDays * 0.45;

  for (let i = totalDays - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);

    const t = totalDays - 1 - i;
    const wave1 = Math.sin((t + (seed % 17)) * 0.21) * crop.volatility;
    const wave2 = Math.cos((t + (seed % 11)) * 0.47) * (crop.volatility * 0.38);
    const drift = t * crop.trendSlope * 0.55;
    const micro = (((seed + t * 13) % 19) - 9) * (crop.volatility * 0.06);

    const price = Math.round(Math.max(crop.basePrice * 0.82, startBase + drift + wave1 + wave2 + micro));
    const demandIndex = Math.round(
      Math.min(96, Math.max(40, crop.defaultDemand + mandi.demandOffset + Math.sin((t + (seed % 9)) * 0.19) * 11))
    );
    const arrivalsTonnes = Math.round(
      Math.max(90, crop.arrivalsBase + Math.cos((t + (seed % 7)) * 0.24) * 85)
    );

    series.push({
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      price,
      demandIndex,
      arrivalsTonnes
    });
  }

  const latest = series[series.length - 1];
  const weekAgo = series[Math.max(0, series.length - 8)];
  const weeklyChangePct = Number((((latest.price - weekAgo.price) / weekAgo.price) * 100).toFixed(2));

  let marketSignal = 'NEUTRAL';
  if (weeklyChangePct >= 1.2 || latest.demandIndex >= 74) {
    marketSignal = 'BULLISH';
  } else if (weeklyChangePct <= -1.2 || latest.demandIndex <= 52) {
    marketSignal = 'BEARISH';
  }

  return {
    crop,
    mandi,
    history: series,
    metrics: {
      latestPrice: latest.price,
      weeklyChangePct,
      demandIndex: latest.demandIndex,
      marketArrivals: mandi.arrivalLevel,
      arrivalsTonnes: latest.arrivalsTonnes,
      weatherSuitability: mandi.weatherSuitability,
      marketSignal
    },
    isDemo: true,
    disclaimer: 'Simulated demo market history for prototype presentation — not live mandi prices.'
  };
}

module.exports = {
  CROPS,
  LOCATIONS,
  MANDIS,
  ALERTS_TEMPLATE,
  findCrop,
  findMandiByNameOrId,
  generatePriceHistory,
  hashSeed
};
