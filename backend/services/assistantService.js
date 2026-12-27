const { buildForecast } = require('./forecastService');
const { compareMandis } = require('./mandiService');

/**
 * Modular KishanMitre Assistant Service.
 * Currently uses a context-aware rule-based DEMO responder.
 * A live AI API can be plugged in here using process.env.AI_API_KEY (server-side only).
 */
async function generateAssistantReply({
  message = '',
  language = 'en',
  cropId = 'wheat',
  state = 'Uttar Pradesh',
  district = 'Ghaziabad',
  mandi = 'Ghaziabad Mandi',
  horizon = 15
} = {}) {
  const q = String(message || '').trim();
  if (!q) {
    const err = new Error('Please enter a question for the assistant.');
    err.statusCode = 400;
    throw err;
  }

  const lang = language === 'hi' ? 'hi' : 'en';
  const forecast = buildForecast({ cropId, state, district, mandi, days: horizon });
  const comparison = compareMandis({ cropId, state, district, quantity: 50 });
  const best = comparison.bestMandi;
  const cropLabel = lang === 'hi' ? forecast.crop.shortNameHi : forecast.crop.shortName;
  const lower = q.toLowerCase();

  let reply = '';
  let intent = 'general';

  if (
    lower.includes('sell') ||
    lower.includes('hold') ||
    lower.includes('now') ||
    lower.includes('बेच') ||
    lower.includes('रोक') ||
    lower.includes('कब')
  ) {
    intent = 'sell_decision';
    if (lang === 'hi') {
      const recHi =
        forecast.recommendation === 'HOLD'
          ? 'अभी रोककर रखें (HOLD)'
          : forecast.recommendation === 'SELL SOON'
            ? 'जल्द बेचने की तैयारी करें (SELL SOON)'
            : 'अभी बेचने पर विचार करें (SELL NOW)';
      reply = `${cropLabel} के लिए डेमो पूर्वानुमान (${forecast.horizonDays} दिन) में वर्तमान भाव ₹${forecast.currentPrice}/क्विंटल से ₹${forecast.predictedPrice}/क्विंटल (${forecast.changePct >= 0 ? '+' : ''}${forecast.changePct}%) का अनुमान है। सुझाव: ${recHi}। निर्णय अवधि: ${forecast.decisionWindowHi}। (यह केवल डेमो डेटा है।)`;
    } else {
      reply = `For ${cropLabel} at ${forecast.mandi.name}, the ${forecast.horizonDays}-day demo forecast moves from ₹${forecast.currentPrice}/qtl to ₹${forecast.predictedPrice}/qtl (${forecast.changePct >= 0 ? '+' : ''}${forecast.changePct}%). Suggested action: ${forecast.recommendation}. Decision window: ${forecast.decisionWindow}. (Note: Simulated demo data, not live market advice.)`;
    }
  } else if (
    lower.includes('mandi') ||
    lower.includes('where') ||
    lower.includes('best') ||
    lower.includes('net') ||
    lower.includes('मंडी') ||
    lower.includes('कहां') ||
    lower.includes('सबसे अच्छा')
  ) {
    intent = 'mandi_choice';
    if (lang === 'hi') {
      reply = `${cropLabel} के लिए परिवहन खर्च घटाने के बाद **${best.mandiNameHi}** सबसे अधिक अनुमानित शुद्ध भाव ₹${best.netPrice}/क्विंटल दे रही है (मंडी भाव ₹${best.cropPrice} − परिवहन ₹${best.transportCost})। स्थानीय मंडी की तुलना में शुद्ध लाभ लगभग ₹${comparison.netGainPerQuintal}/क्विंटल है।`;
    } else {
      reply = `After deducting estimated transport cost, **${best.mandiName}** ranks #1 for ${cropLabel} with a net price of ₹${best.netPrice}/qtl (gross ₹${best.cropPrice} − transport ₹${best.transportCost}). That is ₹${comparison.netGainPerQuintal}/qtl ahead of the local reference mandi in this demo comparison.`;
    }
  } else if (
    lower.includes('why') ||
    lower.includes('change') ||
    lower.includes('reason') ||
    lower.includes('signal') ||
    lower.includes('क्यों') ||
    lower.includes('बदल')
  ) {
    intent = 'recommendation_reason';
    if (lang === 'hi') {
      reply = `सिफारिश तीन डेमो संकेतों पर आधारित है: (1) डिमांड इंडेक्स ${forecast.metrics.demandIndex}/100, (2) मंडी आवक स्थिति "${forecast.metrics.marketArrivals}", और (3) साप्ताहिक भाव बदलाव (${forecast.metrics.weeklyChangePct >= 0 ? '+' : ''}${forecast.metrics.weeklyChangePct}%)। ${forecast.marketAlertHi}।`;
    } else {
      reply = `The recommendation reflects three demo indicators: (1) Demand Index at ${forecast.metrics.demandIndex}/100, (2) Market arrivals rated "${forecast.metrics.marketArrivals}", and (3) 7-day price momentum of ${forecast.metrics.weeklyChangePct >= 0 ? '+' : ''}${forecast.metrics.weeklyChangePct}%. Note: ${forecast.marketAlert}.`;
    }
  } else if (
    lower.includes('price') ||
    lower.includes('wheat') ||
    lower.includes('paddy') ||
    lower.includes('mustard') ||
    lower.includes('expected') ||
    lower.includes('भाव') ||
    lower.includes('गेहूं') ||
    lower.includes('धान') ||
    lower.includes('सरसों')
  ) {
    intent = 'price_forecast';
    if (lang === 'hi') {
      reply = `${forecast.mandi.nameHi} में ${cropLabel} का वर्तमान डेमो भाव ₹${forecast.currentPrice}/क्विंटल है। अगले ${forecast.horizonDays} दिनों का अनुमानित भाव ₹${forecast.predictedPrice}/क्विंटल (${forecast.changePct >= 0 ? '+' : ''}${forecast.changePct}%) है।`;
    } else {
      reply = `The current simulated price for ${cropLabel} at ${forecast.mandi.name} is ₹${forecast.currentPrice}/qtl. Over the next ${forecast.horizonDays} days, the demo model projects ₹${forecast.predictedPrice}/qtl (${forecast.changePct >= 0 ? '+' : ''}${forecast.changePct}%).`;
    }
  } else if (
    lower.includes('profit') ||
    lower.includes('increase') ||
    lower.includes('transport') ||
    lower.includes('cost') ||
    lower.includes('लाभ') ||
    lower.includes('मुनाफा') ||
    lower.includes('परिवहन')
  ) {
    intent = 'profit_tips';
    if (lang === 'hi') {
      reply = `शुद्ध मुनाफा बढ़ाने के 3 सरल तरीके: (1) केवल ऊंचे भाव नहीं, बल्कि **मंडी भाव − परिवहन खर्च** देखकर मंडी चुनें, (2) प्रति ट्रिप खर्च घटाने के लिए 50+ क्विंटल या साझा वाहन का उपयोग करें, और (3) बेचने से पहले नीचे दिए गए **ट्रांसपोर्ट कॉस्ट ऑप्टिमाइज़र** में अपनी सटीक मात्रा डालकर जांच लें।`;
    } else {
      reply = `Three ways to improve net profit: (1) Compare **gross price minus transport cost** rather than gross mandi rates alone, (2) Pool shipments into fuller batches (e.g., 50+ qtl) to lower per-quintal freight, and (3) Use the **Transport Cost Optimizer** section above to test your exact trip cost and other charges.`;
    }
  } else {
    if (lang === 'hi') {
      reply = `नमस्ते! मैं **${cropLabel}** (${forecast.mandi.nameHi}) के डेमो डेटा में मदद कर सकता हूं। आप पूछ सकते हैं: "क्या मुझे अभी फसल बेचनी चाहिए?", "सबसे अच्छा शुद्ध भाव किस मंडी में है?", या "मेरा मुनाफा कैसे बढ़ाएं?"`;
    } else {
      reply = `Namaste! I can help with demo insights for **${cropLabel}** at ${forecast.mandi.name}. Try asking: "Should I sell this crop now?", "Which mandi gives the best net price?", "Why did the recommendation change?", or "How can I increase my net profit?"`;
    }
  }

  return {
    reply,
    intent,
    language: lang,
    mode: 'demo-rule-based',
    context: {
      cropId: forecast.crop.id,
      mandi: forecast.mandi.name,
      horizonDays: forecast.horizonDays
    },
    isDemo: true
  };
}

module.exports = {
  generateAssistantReply
};
