/**
 * Dashboard Controller
 */

const dashboardService = require('../services/dashboardService');
const { sendSuccess, sendError } = require('../utils/response');
const logger = require('../utils/logger');

const getDashboard = async (req, res) => {
  try {
    const data = await dashboardService.getDashboardData();
    return sendSuccess(res, data, 'Dashboard data berhasil diambil');
  } catch (error) {
    logger.error('Get dashboard error:', error);
    return sendError(res, error.message);
  }
};

module.exports = { getDashboard };
