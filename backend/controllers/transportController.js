const { calculateTransportNetReturn } = require('../services/transportService');

function calculateTransport(req, res, next) {
  try {
    const result = calculateTransportNetReturn(req.body || {});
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
  calculateTransport
};
