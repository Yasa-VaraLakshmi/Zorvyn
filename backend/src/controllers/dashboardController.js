const dashboardService = require('../services/dashboardService');

const summary = async (req, res, next) => {
  try {
    const data = await dashboardService.dashboardSummary();
    res.json({ success: true, ...data });
  } catch (error) {
    next(error);
  }
};

module.exports = { summary };
