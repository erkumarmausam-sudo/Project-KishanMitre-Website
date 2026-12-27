/**
 * Cross-mandi net return comparison table and highlight card.
 */
window.KishanMitreMandi = (function () {
  let lastComparison = null;

  function render(data) {
    lastComparison = data;
    const lang = window.KishanMitreI18n.getLanguage();
    const { formatINR } = window.KishanMitreDashboard;
    const best = data.bestMandi;

    // Update top stats bar net gain
    const statGainEl = document.getElementById('stat-net-gain');
    if (statGainEl) {
      const gainSign = data.netGainPerQuintal > 0 ? '+' : '';
      statGainEl.textContent = `${gainSign}${formatINR(data.netGainPerQuintal)}/qtl`;
    }

    // Store best mandi values for Transport Optimizer quick sync
    window.KishanMitreDashboard.setState({
      bestMandiRate: best.cropPrice,
      bestMandiDistance: best.distanceKm,
      bestMandiTransportTrip: best.transportCost * data.quantity
    });

    document.getElementById('best-mandi-name').textContent =
      lang === 'hi' ? best.mandiNameHi : best.mandiName;

    document.getElementById('best-mandi-desc').textContent =
      lang === 'hi'
        ? `परिवहन खर्च घटाने के बाद स्थानीय मंडी की तुलना में ₹${data.netGainPerQuintal}/क्विंटल अधिक अनुमानित शुद्ध लाभ।`
        : `Highest net price after transport deduction — ₹${data.netGainPerQuintal}/qtl ahead of the local reference mandi (demo).`;

    document.getElementById('best-mandi-net').textContent = formatINR(best.netPrice);
    document.getElementById('best-mandi-total').textContent = formatINR(best.estimatedTotalReturn);

    const tbody = document.getElementById('mandi-comparison-tbody');
    const bestTag = window.KishanMitreI18n.t('common.bestTag');

    tbody.innerHTML = data.comparison
      .map((row) => {
        const name = lang === 'hi' ? row.mandiNameHi : row.mandiName;
        const badge = row.isBest
          ? `<span class="ml-2 inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white uppercase">${bestTag}</span>`
          : '';
        return `
          <tr class="${row.isBest ? 'km-best-row' : ''}">
            <td class="font-bold">#${row.rank}</td>
            <td>${name}${badge}</td>
            <td class="text-slate-600">${row.distanceKm} km</td>
            <td>${formatINR(row.cropPrice)}</td>
            <td class="text-amber-700">−${formatINR(row.transportCost)}</td>
            <td class="font-extrabold ${row.isBest ? 'text-emerald-700' : 'text-slate-900'}">${formatINR(row.netPrice)}</td>
          </tr>
        `;
      })
      .join('');
  }

  function rerender() {
    if (lastComparison) render(lastComparison);
  }

  return { render, rerender };
})();
