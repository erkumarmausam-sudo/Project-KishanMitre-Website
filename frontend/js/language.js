/**
 * Centralized EN / HI bilingual dictionary and DOM translation helper.
 */
window.KishanMitreI18n = (function () {
  const dict = {
    en: {
      'brand.name': 'KishanMitre',
      'brand.subtitle': 'SIH Market Intelligence',
      'nav.dashboard': 'Dashboard',
      'nav.comparison': 'Mandi Comparison',
      'nav.transport': 'Transport',
      'nav.alerts': 'Alerts',
      'nav.modules': 'Modules',
      'nav.assistant': 'AI Assistant',
      'hero.badge': 'Farmer-first market intelligence • Demo Prototype',
      'hero.title': 'Sell at the right time. Sell at the right mandi.',
      'hero.description': 'KishanMitre brings crop-price history, AI forecasts, mandi net-return comparison, market signals and simple bilingual guidance into one farmer-friendly decision dashboard.',
      'hero.ctaPrimary': 'Explore Dashboard',
      'hero.ctaSecondary': 'Ask AI Assistant',
      'hero.connecting': 'Connecting to KishanMitre API...',
      'hero.connectedDemo': 'API online • Running in Demo Data mode',
      'hero.connectedMongo': 'API online • Connected to MongoDB',
      'hero.disconnected': 'API unreachable — start server with npm run dev',
      'stats.history': 'Historical days',
      'stats.horizons': 'Forecast horizons',
      'stats.netGain': 'Net gain vs local mandi',
      'stats.bilingual': 'Full bilingual experience',
      'dashboard.title': 'Farmer-Centric AI Dashboard',
      'dashboard.subtitle': 'Choose crop, state, district, mandi and forecast period, then generate an insight package.',
      'dashboard.demoBadge': 'Simulated Demo Data Engine',
      'controls.crop': 'Crop',
      'controls.state': 'State',
      'controls.district': 'District',
      'controls.mandi': 'Mandi',
      'controls.horizon': 'Forecast Period',
      'controls.generate': 'Generate Insight',
      'controls.generating': 'Loading...',
      'metrics.demand': 'Demand index',
      'metrics.arrivals': 'Market arrivals',
      'metrics.weather': 'Weather suitability',
      'metrics.weatherSub': 'Simulated transport window',
      'metrics.signal': 'Market signal',
      'chart.title': 'Price & Demand Trend (90 Days + Forecast)',
      'chart.subtitle': 'Graph updates dynamically when crop, location, or forecast horizon changes.',
      'chart.observed': 'Observed',
      'chart.forecast': 'Demo Forecast',
      'chart.demand': 'Demand Index',
      'forecast.title': 'AI Price Predictor',
      'forecast.demoTag': 'Demo Model',
      'forecast.subtitle': 'Short-term simulated forecast based on selected crop & location.',
      'forecast.current': 'Current demo price',
      'forecast.window': 'Decision window',
      'forecast.alert': 'Market alert',
      'comparison.title': 'Cross-Mandi Net Return Comparison',
      'comparison.subtitle': 'Net Price = Crop Price − Transportation Cost. Ranked by highest estimated net return.',
      'comparison.qtyLabel': 'Batch Qty (qtl):',
      'comparison.bestBadge': 'Best Mandi Recommendation',
      'comparison.bestNet': 'Best net / qtl',
      'comparison.totalReturn': 'Est. total return',
      'table.rank': 'Rank',
      'table.mandi': 'Mandi Name',
      'table.distance': 'Distance',
      'table.price': 'Crop Price',
      'table.transport': 'Transport Cost',
      'table.net': 'Net Price',
      'transport.title': 'Transportation Cost Optimizer',
      'transport.subtitle': 'Estimate gross value, freight and handling charges, net profit, and net return per quintal.',
      'transport.priceLabel': 'Expected Mandi Price (₹/qtl)',
      'transport.qtyLabel': 'Quantity (quintals)',
      'transport.tripLabel': 'Transport Cost per Trip (₹)',
      'transport.distanceLabel': 'Distance (km)',
      'transport.otherLabel': 'Optional Additional Charges (loading, weighing, etc. ₹)',
      'transport.calculate': 'Calculate Net Profit',
      'transport.useBest': 'Use Best Mandi Rate',
      'transport.gross': 'Gross Crop Value',
      'transport.freight': 'Transport Exp.',
      'transport.otherExp': 'Other Expenses',
      'transport.totalExp': 'Total Expenses',
      'transport.netProfit': 'Net Profit',
      'transport.netPerQtl': 'Net Return / qtl',
      'alerts.title': 'Market Anomaly Alerts',
      'alerts.subtitle': 'Simulated alerts highlighting price spikes, dips, arrival pressure, and demand shifts.',
      'alerts.demoBadge': 'Demo Alerts Only',
      'modules.title': 'System Functional Modules',
      'modules.subtitle': 'Each module is wired end-to-end in this SIH prototype via the Express REST API.',
      'modules.trendTitle': 'Trend Engine',
      'modules.trendDesc': 'Interactive 90-day price and demand history powered by Chart.js and dynamic API filters.',
      'modules.predictorTitle': 'Price Predictor',
      'modules.predictorDesc': '7, 15 and 30-day simulated forecast with HOLD / SELL SOON / SELL NOW guidance.',
      'modules.mandiTitle': 'Mandi Comparison',
      'modules.mandiDesc': 'State- and district-aware mandi ranking after deducting estimated transport cost.',
      'modules.alertsTitle': 'Anomaly Alerts',
      'modules.alertsDesc': 'Flags demo price spikes, sudden drops, high arrivals, and demand fluctuations.',
      'modules.bilingualTitle': 'Bilingual Support',
      'modules.bilingualDesc': 'Switch the entire interface, dashboard, tables, and assistant between English and Hindi.',
      'modules.transportTitle': 'Transport Optimizer',
      'modules.transportDesc': 'Calculate gross crop value, expenses, net profit, and net return per quintal.',
      'assistant.title': 'KishanMitre AI Assistant',
      'assistant.subtitle': 'Rule-based bilingual demo assistant using your currently selected crop, mandi, and forecast horizon.',
      'assistant.q1': 'Should I sell this crop now?',
      'assistant.q2': 'Which mandi gives the best net price?',
      'assistant.q3': 'Why did the recommendation change?',
      'assistant.q4': 'What is the expected price of wheat?',
      'assistant.q5': 'How can I increase my net profit?',
      'assistant.chatHeader': 'KishanMitre Assistant',
      'assistant.modeTag': 'Demo Rule-Based',
      'assistant.welcome': 'Namaste! Ask me about selling timing, best net-return mandi, expected prices, or how to increase net profit.',
      'assistant.placeholder': 'Type your question in English or Hindi...',
      'assistant.send': 'Send',
      'footer.about': 'Smart Crop Price & Mandi Intelligence — built as a Smart India Hackathon (SIH) prototype by Mausam Kumar & Team.',
      'footer.disclaimer': 'Demo prices, forecasts, alerts, and market signals are simulated for prototype presentation and are not live government data or trading advice.',
      'common.loading': 'Updating market insights...',
      'common.perQtl': '/ qtl',
      'common.disclaimerShort': 'Note: Simulated demo values for SIH prototype presentation — not live mandi trading data.',
      'common.insightUpdated': 'Dashboard updated with latest demo insights.',
      'common.bestTag': 'BEST'
    },
    hi: {
      'brand.name': 'किसानमित्र',
      'brand.subtitle': 'SIH बाज़ार इंटेलिजेंस',
      'nav.dashboard': 'डैशबोर्ड',
      'nav.comparison': 'मंडी तुलना',
      'nav.transport': 'परिवहन',
      'nav.alerts': 'अलर्ट',
      'nav.modules': 'मॉड्यूल',
      'nav.assistant': 'AI सहायक',
      'hero.badge': 'किसान-हितैषी बाज़ार इंटेलिजेंस • डेमो प्रोटोटाइप',
      'hero.title': 'सही समय पर बेचें। सही मंडी में बेचें।',
      'hero.description': 'किसानमित्र फसल के भाव का इतिहास, AI पूर्वानुमान, मंडी शुद्ध लाभ तुलना, बाज़ार संकेत और सरल द्विभाषी मार्गदर्शन एक ही किसान-अनुकूल डैशबोर्ड में लाता है।',
      'hero.ctaPrimary': 'डैशबोर्ड देखें',
      'hero.ctaSecondary': 'AI सहायक से पूछें',
      'hero.connecting': 'किसानमित्र API से जुड़ रहे हैं...',
      'hero.connectedDemo': 'API ऑनलाइन • डेमो डेटा मोड में चालू',
      'hero.connectedMongo': 'API ऑनलाइन • MongoDB से जुड़ा हुआ',
      'hero.disconnected': 'API उपलब्ध नहीं — npm run dev से सर्वर चलाएं',
      'stats.history': 'ऐतिहासिक दिन',
      'stats.horizons': 'पूर्वानुमान अवधि',
      'stats.netGain': 'स्थानीय मंडी से शुद्ध लाभ',
      'stats.bilingual': 'पूर्ण द्विभाषी अनुभव',
      'dashboard.title': 'किसान-केंद्रित AI डैशबोर्ड',
      'dashboard.subtitle': 'फसल, राज्य, ज़िला, मंडी और पूर्वानुमान अवधि चुनें, फिर जानकारी प्राप्त करें।',
      'dashboard.demoBadge': 'सिम्युलेटेड डेमो डेटा इंजन',
      'controls.crop': 'फसल',
      'controls.state': 'राज्य',
      'controls.district': 'ज़िला',
      'controls.mandi': 'मंडी',
      'controls.horizon': 'पूर्वानुमान अवधि',
      'controls.generate': 'जानकारी निकालें',
      'controls.generating': 'लोड हो रहा...',
      'metrics.demand': 'मांग सूचकांक',
      'metrics.arrivals': 'मंडी आवक',
      'metrics.weather': 'मौसम अनुकूलता',
      'metrics.weatherSub': 'अनुमानित परिवहन स्थिति',
      'metrics.signal': 'बाज़ार संकेत',
      'chart.title': 'भाव और मांग रुझान (90 दिन + पूर्वानुमान)',
      'chart.subtitle': 'फसल, स्थान या अवधि बदलने पर ग्राफ़ अपने आप अपडेट होता है।',
      'chart.observed': 'वास्तविक (डेमो)',
      'chart.forecast': 'डेमो पूर्वानुमान',
      'chart.demand': 'मांग सूचकांक',
      'forecast.title': 'AI भाव पूर्वानुमान',
      'forecast.demoTag': 'डेमो मॉडल',
      'forecast.subtitle': 'चुनी गई फसल और स्थान के आधार पर अल्पकालिक डेमो अनुमान।',
      'forecast.current': 'वर्तमान डेमो भाव',
      'forecast.window': 'निर्णय अवधि',
      'forecast.alert': 'बाज़ार चेतावनी',
      'comparison.title': 'मंडी शुद्ध लाभ तुलना',
      'comparison.subtitle': 'शुद्ध भाव = फसल भाव − परिवहन खर्च। सबसे अधिक शुद्ध लाभ के अनुसार रैंकिंग।',
      'comparison.qtyLabel': 'मात्रा (क्विंटल):',
      'comparison.bestBadge': 'सर्वश्रेष्ठ मंडी सुझाव',
      'comparison.bestNet': 'सर्वश्रेष्ठ शुद्ध / क्विंटल',
      'comparison.totalReturn': 'अनुमानित कुल आय',
      'table.rank': 'रैंक',
      'table.mandi': 'मंडी का नाम',
      'table.distance': 'दूरी',
      'table.price': 'मंडी भाव',
      'table.transport': 'परिवहन खर्च',
      'table.net': 'शुद्ध भाव',
      'transport.title': 'परिवहन लागत ऑप्टिमाइज़र',
      'transport.subtitle': 'कुल फसल मूल्य, परिवहन और अन्य खर्च, शुद्ध लाभ और प्रति क्विंटल शुद्ध आय का हिसाब लगाएं।',
      'transport.priceLabel': 'अनुमानित मंडी भाव (₹/क्विंटल)',
      'transport.qtyLabel': 'मात्रा (क्विंटल)',
      'transport.tripLabel': 'प्रति ट्रिप परिवहन खर्च (₹)',
      'transport.distanceLabel': 'दूरी (किमी)',
      'transport.otherLabel': 'अतिरिक्त खर्च (लोडिंग, तुलाई आदि ₹)',
      'transport.calculate': 'शुद्ध लाभ जोड़ें',
      'transport.useBest': 'सर्वश्रेष्ठ मंडी भाव भरें',
      'transport.gross': 'कुल फसल मूल्य',
      'transport.freight': 'परिवहन खर्च',
      'transport.otherExp': 'अन्य खर्च',
      'transport.totalExp': 'कुल खर्च',
      'transport.netProfit': 'शुद्ध लाभ',
      'transport.netPerQtl': 'शुद्ध आय / क्विंटल',
      'alerts.title': 'बाज़ार असामान्यता अलर्ट',
      'alerts.subtitle': 'भाव में अचानक तेजी, गिरावट, अधिक आवक और मांग बदलाव दिखाने वाले डेमो अलर्ट।',
      'alerts.demoBadge': 'केवल डेमो अलर्ट',
      'modules.title': 'सिस्टम के प्रमुख मॉड्यूल',
      'modules.subtitle': 'इस SIH प्रोटोटाइप में हर मॉड्यूल Express REST API से जुड़ा है।',
      'modules.trendTitle': 'ट्रेंड इंजन',
      'modules.trendDesc': 'Chart.js और API फ़िल्टर से संचालित 90 दिनों का भाव और मांग ग्राफ़।',
      'modules.predictorTitle': 'भाव पूर्वानुमान',
      'modules.predictorDesc': '7, 15 और 30 दिनों का डेमो पूर्वानुमान और HOLD / SELL SOON सुझाव।',
      'modules.mandiTitle': 'मंडी तुलना',
      'modules.mandiDesc': 'परिवहन खर्च घटाने के बाद राज्य और ज़िले की मंडियों की रैंकिंग।',
      'modules.alertsTitle': 'असामान्यता अलर्ट',
      'modules.alertsDesc': 'तेजी, गिरावट, अधिक आवक और मांग बदलाव की डेमो सूचना।',
      'modules.bilingualTitle': 'द्विभाषी समर्थन',
      'modules.bilingualDesc': 'पूरे इंटरफ़ेस, डैशबोर्ड, तालिका और सहायक को हिंदी/अंग्रेज़ी में बदलें।',
      'modules.transportTitle': 'परिवहन ऑप्टिमाइज़र',
      'modules.transportDesc': 'कुल मूल्य, खर्च, शुद्ध लाभ और प्रति क्विंटल आय का सटीक अनुमान।',
      'assistant.title': 'किसानमित्र AI सहायक',
      'assistant.subtitle': 'चुनी गई फसल, मंडी और अवधि के अनुसार सरल हिंदी/अंग्रेज़ी में उत्तर देने वाला डेमो सहायक।',
      'assistant.q1': 'क्या मुझे यह फसल अभी बेचनी चाहिए?',
      'assistant.q2': 'किस मंडी में सबसे अच्छा शुद्ध भाव मिलेगा?',
      'assistant.q3': 'सिफारिश क्यों बदली?',
      'assistant.q4': 'गेहूं का अनुमानित भाव क्या है?',
      'assistant.q5': 'मैं अपना शुद्ध मुनाफा कैसे बढ़ाऊं?',
      'assistant.chatHeader': 'किसानमित्र सहायक',
      'assistant.modeTag': 'डेमो नियम-आधारित',
      'assistant.welcome': 'नमस्ते! मुझसे फसल बेचने का सही समय, सबसे अच्छी मंडी, अनुमानित भाव या मुनाफा बढ़ाने के तरीके पूछें।',
      'assistant.placeholder': 'हिंदी या अंग्रेज़ी में अपना प्रश्न लिखें...',
      'assistant.send': 'भेजें',
      'footer.about': 'स्मार्ट फसल भाव और मंडी इंटेलिजेंस — मौसम कुमार और टीम द्वारा Smart India Hackathon (SIH) प्रोटोटाइप।',
      'footer.disclaimer': 'डेमो भाव, पूर्वानुमान, अलर्ट और संकेत केवल प्रस्तुति के लिए हैं; ये लाइव सरकारी डेटा या व्यापारिक सलाह नहीं हैं।',
      'common.loading': 'बाज़ार जानकारी अपडेट हो रही है...',
      'common.perQtl': '/ क्विंटल',
      'common.disclaimerShort': 'नोट: ये SIH प्रोटोटाइप प्रस्तुति के लिए सिम्युलेटेड डेमो मान हैं — लाइव मंडी डेटा नहीं।',
      'common.insightUpdated': 'डैशबोर्ड नवीनतम डेमो जानकारी के साथ अपडेट हो गया।',
      'common.bestTag': 'सर्वश्रेष्ठ'
    }
  };

  let currentLang = 'en';

  function t(key) {
    return (dict[currentLang] && dict[currentLang][key]) || dict.en[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'hi' ? 'hi' : 'en';
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = t(key);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.setAttribute('placeholder', t(key));
      }
    });

    const toggleLabel = document.getElementById('lang-toggle-label');
    if (toggleLabel) {
      toggleLabel.textContent = currentLang === 'en' ? 'हिन्दी / EN' : 'EN / हिन्दी';
    }

    document.dispatchEvent(new CustomEvent('km:languageChanged', { detail: { lang: currentLang } }));
  }

  function toggleLanguage() {
    applyLanguage(currentLang === 'en' ? 'hi' : 'en');
  }

  function getLanguage() {
    return currentLang;
  }

  return { t, applyLanguage, toggleLanguage, getLanguage };
})();
