const { listMandis, compareMandis } = require('../services/mandiService');

function getMandis(req, res, next) {
  try {
    const { state, district } = req.query;
    const mandis = listMandis({ state, district });

    return res.json({
      success: true,
      count: mandis.length,
      data: mandis,
      isDemo: true
    });
  } catch (err) {
    return next(err);
  }
}

function getMandiComparison(req, res, next) {
  try {
    const { cropId = 'wheat', state, district, quantity = 50 } = req.query;
    const result = compareMandis({ cropId, state, district, quantity });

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
  getMandis,
  getMandiComparison
};
