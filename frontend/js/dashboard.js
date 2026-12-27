/**
 * Dashboard state, cascading location selectors, KPI cards, and Chart.js Trend Engine.
 */
window.KishanMitreDashboard = (function () {
  let metadata = null;
  let trendChart = null;
  let lastHistoryData = null;
  let lastForecastData = null;

  const state = {
    cropId: 'wheat',
    state: 'Uttar Pradesh',
    district: 'Ghaziabad',
    mandi: 'Ghaziabad Mandi',
    horizon: 15,
    bestMandiRate: 2450,
    bestMandiDistance: 34,
    bestMandiTransportTrip: 1800
  };

  function getState() {
    return { ...state };
  }

  function setState(patch) {
    Object.assign(state, patch);
  }

  function formatINR(num) {
    return `₹${Number(num || 0).toLocaleString('en-IN')}`;
  }

  function populateCrops() {
    if (!metadata) return;
    const cropSelect = document.getElementById('select-crop');
    if (!cropSelect) return;
    const lang = window.KishanMitreI18n.getLanguage();
    const prev = cropSelect.value || state.cropId;

    cropSelect.innerHTML = metadata.crops
      .map((c) => `<option value="${c.id}">${lang === 'hi' ? c.nameHi : c.name}</option>`)
      .join('');
    cropSelect.value = metadata.crops.some((c) => c.id === prev) ? prev : metadata.crops[0].id;
    state.cropId = cropSelect.value;
  }

  function populateStates() {
    if (!metadata) return;
    const stateSelect = document.getElementById('select-state');
    if (!stateSelect) return;
    const lang = window.KishanMitreI18n.getLanguage();
    const keys = Object.keys(metadata.locations);

    stateSelect.innerHTML = keys
      .map((st) => {
        const label = lang === 'hi' ? metadata.locations[st].nameHi : st;
        return `<option value="${st}">${label}</option>`;
      })
      .join('');
    stateSelect.value = keys.includes(state.state) ? state.state : keys[0];
    state.state = stateSelect.value;
    populateDistricts();
  }

  function populateDistricts() {
    if (!metadata) return;
    const districtSelect = document.getElementById('select-district');
    if (!districtSelect) return;
    const lang = window.KishanMitreI18n.getLanguage();
    const stObj = metadata.locations[state.state];
    const distKeys = stObj ? Object.keys(stObj.districts) : [];

    districtSelect.innerHTML = distKeys
      .map((d) => {
        const label = lang === 'hi' ? stObj.districts[d].nameHi : d;
        return `<option value="${d}">${label}</option>`;
      })
      .join('');
    districtSelect.value = distKeys.includes(state.district) ? state.district : distKeys[0];
    state.district = districtSelect.value;
    populateMandis();
  }

  function populateMandis() {
    if (!metadata) return;
    const mandiSelect = document.getElementById('select-mandi');
    if (!mandiSelect) return;
    const lang = window.KishanMitreI18n.getLanguage();
    const stObj = metadata.locations[state.state];
    const dObj = stObj && stObj.districts[state.district];
    const mandiNames = (dObj && dObj.mandis) || [];

    mandiSelect.innerHTML = mandiNames
      .map((name) => {
        const found = metadata.mandis.find((m) => m.name === name);
        const label = lang === 'hi' && found ? found.nameHi : name;
        return `<option value="${name}">${label}</option>`;
      })
      .join('');
    mandiSelect.value = mandiNames.includes(state.mandi) ? state.mandi : mandiNames[0];
    state.mandi = mandiSelect.value;
  }

  function setMetadata(data) {
    metadata = data;
    populateCrops();
    populateStates();
  }

  function refreshDropdownLabels() {
    if (!metadata) return;
    populateCrops();
    populateStates();
    if (lastHistoryData) {
      renderMetrics(lastHistoryData);
    }
    if (lastHistoryData && lastForecastData) {
      renderChart(lastHistoryData, lastForecastData);
    }
  }

  function renderMetrics(historyData) {
    lastHistoryData = historyData;
    const { metrics, history } = historyData;
    const lang = window.KishanMitreI18n.getLanguage();

    const histDaysEl = document.getElementById('stat-history-days');
    if (histDaysEl) histDaysEl.textContent = String(history.length);

    document.getElementById('metric-demand').textContent = metrics.demandIndex;
    document.getElementById('metric-price-sub').textContent =
      lang === 'hi'
        ? `वर्तमान भाव: ${formatINR(metrics.latestPrice)} / क्विंटल`
        : `Latest demo price: ${formatINR(metrics.latestPrice)} / qtl`;

    const arrivalMapHi = { High: 'अधिक', Moderate: 'मध्यम', Low: 'कम' };
    document.getElementById('metric-arrivals').textContent =
      lang === 'hi' ? arrivalMapHi[metrics.marketArrivals] || metrics.marketArrivals : metrics.marketArrivals;
    document.getElementById('metric-arrivals-sub').textContent =
      lang === 'hi' ? `लगभग ${metrics.arrivalsTonnes} टन (डेमो)` : `~${metrics.arrivalsTonnes} tonnes (demo)`;

    const weatherMapHi = { Optimal: 'अनुकूल', Good: 'अच्छा' };
    document.getElementById('metric-weather').textContent =
      lang === 'hi' ? weatherMapHi[metrics.weatherSuitability] || metrics.weatherSuitability : metrics.weatherSuitability;

    const signalEl = document.getElementById('metric-signal');
    const signalCard = document.getElementById('metric-signal-card');
    const signalSub = document.getElementById('metric-signal-sub');

    const signalHi = { BULLISH: 'तेजी', BEARISH: 'मंदी', NEUTRAL: 'स्थिर' };
    signalEl.textContent = lang === 'hi' ? signalHi[metrics.marketSignal] || metrics.marketSignal : metrics.marketSignal;

    signalCard.classList.remove('signal-bullish', 'signal-neutral', 'signal-bearish');
    signalEl.classList.remove('text-emerald-600', 'text-amber-600', 'text-red-600');

    if (metrics.marketSignal === 'BULLISH') {
      signalCard.classList.add('signal-bullish');
      signalEl.classList.add('text-emerald-600');
    } else if (metrics.marketSignal === 'BEARISH') {
      signalCard.classList.add('signal-bearish');
      signalEl.classList.add('text-red-600');
    } else {
      signalCard.classList.add('signal-neutral');
      signalEl.classList.add('text-amber-600');
    }

    const sign = metrics.weeklyChangePct >= 0 ? '+' : '';
    signalSub.textContent =
      lang === 'hi'
        ? `7-दिन बदलाव: ${sign}${metrics.weeklyChangePct}%`
        : `7-day change: ${sign}${metrics.weeklyChangePct}%`;
  }

  function renderChart(historyData, forecastData) {
    lastHistoryData = historyData;
    lastForecastData = forecastData;

    const canvas = document.getElementById('priceTrendChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const lang = window.KishanMitreI18n.getLanguage();
    const obsPoints = historyData.history.slice(-45); // Show clean last 45 days + forecast on chart
    const fcPoints = forecastData.forecastSeries || [];

    const labels = [...obsPoints.map((p) => p.label), ...fcPoints.map((p) => p.label)];
    const observedPrices = [...obsPoints.map((p) => p.price), ...fcPoints.map(() => null)];

    // Bridge forecast line smoothly from the last observed point
    const forecastPrices = [
      ...obsPoints.slice(0, -1).map(() => null),
      obsPoints[obsPoints.length - 1].price,
      ...fcPoints.map((p) => p.predictedPrice)
    ];

    const demandSeries = [
      ...obsPoints.map((p) => p.demandIndex),
      ...fcPoints.map((p) => p.demandIndex)
    ];

    const subtitleEl = document.getElementById('chart-subtitle');
    if (subtitleEl) {
      const cropName = lang === 'hi' ? historyData.crop.shortNameHi : historyData.crop.shortName;
      const mandiName = lang === 'hi' ? historyData.mandi.nameHi : historyData.mandi.name;
      subtitleEl.textContent =
        lang === 'hi'
          ? `${cropName} • ${mandiName} (${historyData.history.length} दिन इतिहास + ${forecastData.horizonDays} दिन पूर्वानुमान)`
          : `${cropName} • ${mandiName} (${historyData.history.length}-day history + ${forecastData.horizonDays}-day demo forecast)`;
    }

    if (trendChart) {
      trendChart.destroy();
    }

    trendChart = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: lang === 'hi' ? 'देखे गए भाव (₹/क्विं)' : 'Observed Price (₹/qtl)',
            data: observedPrices,
            borderColor: '#059669',
            backgroundColor: 'rgba(5, 150, 105, 0.1)',
            borderWidth: 2.5,
            fill: true,
            tension: 0.32,
            pointRadius: 0,
            pointHoverRadius: 5,
            yAxisID: 'y'
          },
          {
            label: lang === 'hi' ? 'डेमो पूर्वानुमान (₹/क्विं)' : 'Demo Forecast (₹/qtl)',
            data: forecastPrices,
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
            borderWidth: 2.5,
            borderDash: [6, 5],
            fill: false,
            tension: 0.32,
            pointRadius: 0,
            pointHoverRadius: 5,
            yAxisID: 'y'
          },
          {
            label: lang === 'hi' ? 'मांग सूचकांक' : 'Demand Index',
            data: demandSeries,
            borderColor: '#F59E0B',
            borderWidth: 1.75,
            fill: false,
            tension: 0.35,
            pointRadius: 0,
            pointHoverRadius: 4,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: '#0F172A',
            padding: 10,
            cornerRadius: 8
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              maxTicksLimit: 9,
              font: { size: 11 },
              color: '#64748B'
            }
          },
          y: {
            position: 'left',
            grid: { color: '#F1F5F9' },
            ticks: {
              font: { size: 11 },
              color: '#064E3B',
              callback: (val) => `₹${val}`
            }
          },
          y1: {
            position: 'right',
            min: 30,
            max: 100,
            grid: { display: false },
            ticks: {
              font: { size: 10 },
              color: '#D97706'
            }
          }
        }
      }
    });
  }

  return {
    getState,
    setState,
    setMetadata,
    populateDistricts,
    populateMandis,
    refreshDropdownLabels,
    renderMetrics,
    renderChart,
    formatINR
  };
})();
