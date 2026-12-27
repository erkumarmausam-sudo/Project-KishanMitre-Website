/**
 * Transportation Cost Optimizer calculator wired to POST /api/transport/calculate.
 */
window.KishanMitreTransport = (function () {
  let lastResult = null;

  function render(result) {
    lastResult = result;
    const lang = window.KishanMitreI18n.getLanguage();
    const { formatINR } = window.KishanMitreDashboard;

    document.getElementById('res-gross').textContent = formatINR(result.grossValue);
    document.getElementById('res-transport').textContent = formatINR(result.transportationExpenses);
    document.getElementById('res-other').textContent = formatINR(result.otherExpenses);
    document.getElementById('res-total-exp').textContent = formatINR(result.totalExpenses);
    document.getElementById('res-net-profit').textContent = formatINR(result.netProfit);
    document.getElementById('res-net-qtl').textContent = formatINR(result.netReturnPerQuintal);
    document.getElementById('res-recommendation').textContent =
      lang === 'hi' ? result.recommendationHi : result.recommendation;
  }

  async function calculate() {
    const state = window.KishanMitreDashboard.getState();
    const pricePerQuintal = Number(document.getElementById('calc-price').value);
    const quantity = Number(document.getElementById('calc-quantity').value);
    const tripCost = Number(document.getElementById('calc-trip-cost').value);
    const distance = Number(document.getElementById('calc-distance').value);
    const otherCharges = Number(document.getElementById('calc-other').value || 0);

    try {
      const response = await window.KishanMitreAPI.calculateTransport({
        cropId: state.cropId,
        pricePerQuintal,
        quantity,
        tripCost,
        distance,
        otherCharges,
        state: state.state,
        district: state.district,
        mandi: state.mandi
      });
      render(response.data);
    } catch (err) {
      if (window.KishanMitreApp && window.KishanMitreApp.showToast) {
        window.KishanMitreApp.showToast(err.message, 'error');
      }
    }
  }

  function syncWithBestMandi() {
    const state = window.KishanMitreDashboard.getState();
    document.getElementById('calc-price').value = Math.round(state.bestMandiRate || 2450);
    document.getElementById('calc-distance').value = Math.round(state.bestMandiDistance || 34);
    document.getElementById('calc-trip-cost').value = Math.round(state.bestMandiTransportTrip || 1800);
    const qtyEl = document.getElementById('comparison-qty');
    if (qtyEl && Number(qtyEl.value) > 0) {
      document.getElementById('calc-quantity').value = qtyEl.value;
    }
    calculate();
  }

  function init() {
    const form = document.getElementById('transport-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        calculate();
      });
    }

    ['calc-price', 'calc-quantity', 'calc-trip-cost', 'calc-distance', 'calc-other'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', calculate);
      }
    });

    const syncBtn = document.getElementById('calc-sync-btn');
    if (syncBtn) {
      syncBtn.addEventListener('click', syncWithBestMandi);
    }
  }

  function rerender() {
    if (lastResult) render(lastResult);
  }

  return { init, calculate, syncWithBestMandi, rerender };
})();
