/**
 * KishanMitre Application Bootstrapper & Event Coordinator.
 */
window.KishanMitreApp = (function () {
  let healthMode = null;

  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const el = document.createElement('div');
    const colors =
      type === 'error'
        ? 'bg-red-600 text-white'
        : type === 'info'
          ? 'bg-slate-800 text-white'
          : 'bg-emerald-700 text-white';
    el.className = `km-toast ${colors}`;
    el.textContent = message;
    container.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function setError(message) {
    const box = document.getElementById('dashboard-error');
    const text = document.getElementById('dashboard-error-text');
    if (!box || !text) return;

    if (!message) {
      box.classList.add('hidden');
      text.textContent = '';
    } else {
      text.textContent = message;
      box.classList.remove('hidden');
    }
  }

  function setLoading(isLoading) {
    const chartOverlay = document.getElementById('chart-loading');
    const forecastOverlay = document.getElementById('forecast-loading');
    const genBtn = document.getElementById('generate-insight-btn');
    const genLabel = document.getElementById('generate-btn-label');

    if (chartOverlay) chartOverlay.classList.toggle('hidden', !isLoading);
    if (forecastOverlay) forecastOverlay.classList.toggle('hidden', !isLoading);
    if (genBtn) genBtn.disabled = isLoading;
    if (genLabel) {
      genLabel.textContent = isLoading
        ? window.KishanMitreI18n.t('controls.generating')
        : window.KishanMitreI18n.t('controls.generate');
    }
  }

  function updateBackendStatusLabel() {
    const dot = document.getElementById('backend-status-dot');
    const text = document.getElementById('backend-status-text');
    if (!dot || !text) return;

    if (healthMode === 'mongodb') {
      dot.className = 'w-2 h-2 rounded-full bg-emerald-500';
      text.textContent = window.KishanMitreI18n.t('hero.connectedMongo');
    } else if (healthMode === 'demo') {
      dot.className = 'w-2 h-2 rounded-full bg-emerald-500';
      text.textContent = window.KishanMitreI18n.t('hero.connectedDemo');
    } else {
      dot.className = 'w-2 h-2 rounded-full bg-red-500';
      text.textContent = window.KishanMitreI18n.t('hero.disconnected');
    }
  }

  async function loadInsights(notify = false) {
    const st = window.KishanMitreDashboard.getState();
    const qtyInput = document.getElementById('comparison-qty');
    const quantity = Math.max(1, Number(qtyInput ? qtyInput.value : 50) || 50);

    setError('');
    setLoading(true);

    try {
      const [historyRes, forecastRes, compareRes, alertsRes] = await Promise.all([
        window.KishanMitreAPI.getCropHistory(st.cropId, {
          state: st.state,
          district: st.district,
          mandi: st.mandi,
          days: 90
        }),
        window.KishanMitreAPI.getForecast(st.cropId, {
          state: st.state,
          district: st.district,
          mandi: st.mandi,
          days: st.horizon
        }),
        window.KishanMitreAPI.compareMandis({
          cropId: st.cropId,
          state: st.state,
          district: st.district,
          quantity
        }),
        window.KishanMitreAPI.getAlerts({
          cropId: st.cropId,
          state: st.state,
          district: st.district
        })
      ]);

      window.KishanMitreDashboard.renderMetrics(historyRes.data);
      window.KishanMitreDashboard.renderChart(historyRes.data, forecastRes.data);
      window.KishanMitreForecast.render(forecastRes.data);
      window.KishanMitreMandi.render(compareRes.data);
      window.KishanMitreAlerts.render(alertsRes.data);

      // Keep transport optimizer synced on initial / crop changes
      await window.KishanMitreTransport.calculate();

      if (notify) {
        showToast(window.KishanMitreI18n.t('common.insightUpdated'), 'success');
      }
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  function bindEvents() {
    // Mobile menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });
    }

    // Error banner close
    const errClose = document.getElementById('dashboard-error-close');
    if (errClose) {
      errClose.addEventListener('click', () => setError(''));
    }

    // Language toggle
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        window.KishanMitreI18n.toggleLanguage();
      });
    }

    document.addEventListener('km:languageChanged', () => {
      updateBackendStatusLabel();
      window.KishanMitreDashboard.refreshDropdownLabels();
      window.KishanMitreForecast.rerender();
      window.KishanMitreMandi.rerender();
      window.KishanMitreTransport.rerender();
      window.KishanMitreAlerts.rerender();
    });

    // Selectors
    const cropSelect = document.getElementById('select-crop');
    const stateSelect = document.getElementById('select-state');
    const districtSelect = document.getElementById('select-district');
    const mandiSelect = document.getElementById('select-mandi');

    if (cropSelect) {
      cropSelect.addEventListener('change', () => {
        window.KishanMitreDashboard.setState({ cropId: cropSelect.value });
      });
    }

    if (stateSelect) {
      stateSelect.addEventListener('change', () => {
        window.KishanMitreDashboard.setState({ state: stateSelect.value });
        window.KishanMitreDashboard.populateDistricts();
      });
    }

    if (districtSelect) {
      districtSelect.addEventListener('change', () => {
        window.KishanMitreDashboard.setState({ district: districtSelect.value });
        window.KishanMitreDashboard.populateMandis();
      });
    }

    if (mandiSelect) {
      mandiSelect.addEventListener('change', () => {
        window.KishanMitreDashboard.setState({ mandi: mandiSelect.value });
      });
    }

    // Forecast horizon buttons
    document.querySelectorAll('.km-horizon-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.km-horizon-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        window.KishanMitreDashboard.setState({ horizon: Number(btn.getAttribute('data-horizon')) || 15 });
        loadInsights(false);
      });
    });

    // Generate insight button
    const genBtn = document.getElementById('generate-insight-btn');
    if (genBtn) {
      genBtn.addEventListener('click', () => loadInsights(true));
    }

    // Comparison batch quantity
    const qtyInput = document.getElementById('comparison-qty');
    if (qtyInput) {
      qtyInput.addEventListener('change', async () => {
        const st = window.KishanMitreDashboard.getState();
        const qty = Math.max(1, Number(qtyInput.value) || 50);
        qtyInput.value = qty;
        try {
          const res = await window.KishanMitreAPI.compareMandis({
            cropId: st.cropId,
            state: st.state,
            district: st.district,
            quantity: qty
          });
          window.KishanMitreMandi.render(res.data);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    }
  }

  async function init() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    bindEvents();
    window.KishanMitreTransport.init();
    window.KishanMitreAssistant.init();

    try {
      const health = await window.KishanMitreAPI.getHealth();
      healthMode = health.mode || 'demo';
      updateBackendStatusLabel();

      const metaRes = await window.KishanMitreAPI.getCrops();
      window.KishanMitreDashboard.setMetadata(metaRes.data);

      await loadInsights(false);
      window.KishanMitreTransport.syncWithBestMandi();
    } catch (err) {
      healthMode = null;
      updateBackendStatusLabel();
      setError(`${window.KishanMitreI18n.t('hero.disconnected')} (${err.message})`);
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  return { showToast, loadInsights };
})();
