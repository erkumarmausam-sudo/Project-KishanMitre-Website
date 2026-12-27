const { generateAssistantReply } = require('../services/assistantService');

async function chatWithAssistant(req, res, next) {
  try {
    const result = await generateAssistantReply(req.body || {});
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
  chatWithAssistant
};
