/**
 * Anomaly Alerts renderer.
 */
window.KishanMitreAlerts = (function () {
  let lastAlerts = [];

  function render(alerts = []) {
    lastAlerts = alerts;
    const grid = document.getElementById('alerts-grid');
    if (!grid) return;

    const lang = window.KishanMitreI18n.getLanguage();

    grid.innerHTML = alerts
      .map((alert) => {
        const cls =
          alert.severity === 'danger'
            ? 'km-alert-danger'
            : alert.severity === 'warning'
              ? 'km-alert-warning'
              : 'km-alert-info';

        const title = lang === 'hi' ? alert.titleHi : alert.title;
        const message = lang === 'hi' ? alert.messageHi : alert.message;
        const iconName = alert.icon || 'alert-triangle';

        return `
          <article class="border rounded-2xl p-5 flex flex-col gap-2 ${cls}">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 font-bold text-sm">
                <i data-lucide="${iconName}" class="w-4 h-4 shrink-0"></i>
                <span>${title}</span>
              </div>
              <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white/70 border border-current/20 shrink-0">${alert.district}</span>
            </div>
            <p class="text-xs leading-relaxed opacity-90">${message}</p>
          </article>
        `;
      })
      .join('');

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function rerender() {
    if (lastAlerts.length) render(lastAlerts);
  }

  return { render, rerender };
})();
