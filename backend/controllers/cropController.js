const { CROPS, LOCATIONS, MANDIS, findCrop, generatePriceHistory } = require('../data/demoData');

function getCrops(req, res) {
  res.json({
    success: true,
    data: {
      crops: CROPS,
      locations: LOCATIONS,
      mandis: MANDIS
    },
    isDemo: true
  });
}

function getCropHistory(req, res, next) {
  try {
    const { cropId } = req.params;
    const crop = findCrop(cropId);
    if (!crop) {
      return res.status(404).json({
        success: false,
        error: `Crop "${cropId}" not found. Available crops: wheat, paddy, mustard.`
      });
    }

    const { state, district, mandi, days } = req.query;
    const result = generatePriceHistory(crop.id, state, district, mandi, days || 90);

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
  getCrops,
  getCropHistory
};
