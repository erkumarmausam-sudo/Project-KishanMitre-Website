const { ALERTS_TEMPLATE } = require('../data/demoData');

function getAlerts(req, res) {
  const { cropId, state, district } = req.query;
  let alerts = [...ALERTS_TEMPLATE];

  // Put matching crop / state alerts first so the farmer sees relevant demo alerts right away
  if (cropId || state || district) {
    const c = cropId ? String(cropId).toLowerCase().trim() : '';
    const s = state ? String(state).toLowerCase().trim() : '';
    const d = district ? String(district).toLowerCase().trim() : '';

    alerts.sort((a, b) => {
      const score = (item) =>
        (c && item.cropId === c ? 4 : 0) +
        (s && item.state.toLowerCase() === s ? 2 : 0) +
        (d && item.district.toLowerCase() === d ? 1 : 0);
      return score(b) - score(a);
    });
  }

  return res.json({
    success: true,
    count: alerts.length,
    data: alerts,
    isDemo: true,
    disclaimer: 'Simulated demo anomaly alerts for prototype presentation.'
  });
}

module.exports = {
  getAlerts
};
