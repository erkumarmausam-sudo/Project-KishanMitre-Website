const { buildForecast } = require('../services/forecastService');

function getForecast(req, res, next) {
  try {
    const { cropId } = req.params;
    const { days = 15, state, district, mandi } = req.query;
    const result = buildForecast({ cropId, state, district, mandi, days });

    return res.json({
      success: true,
      data: result,
      isDemo: true
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getForecast
};
