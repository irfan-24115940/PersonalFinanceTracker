/**
 * Budget Controller
 */

const budgetService = require('../services/budgetService');
const { sendSuccess, sendCreated, sendError } = require('../utils/response');
const logger = require('../utils/logger');

const getAll = async (req, res) => {
  try {
    const now = new Date();
    const month = parseInt(req.query.month) || now.getMonth() + 1;
    const year = parseInt(req.query.year) || now.getFullYear();
    const budgets = await budgetService.getBudgetsWithUsage(month, year);
    return sendSuccess(res, budgets, 'Budget berhasil diambil');
  } catch (error) {
    logger.error('Get budgets error:', error);
    return sendError(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const result = await budgetService.create(req.body);
    return sendCreated(res, result, 'Budget berhasil ditambahkan');
  } catch (error) {
    logger.error('Create budget error:', error);
    return sendError(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const result = await budgetService.update(req.params.id, req.body);
    return sendSuccess(res, result, 'Budget berhasil diperbarui');
  } catch (error) {
    logger.error('Update budget error:', error);
    return sendError(res, error.message);
  }
};

const remove = async (req, res) => {
  try {
    await budgetService.remove(req.params.id);
    return sendSuccess(res, null, 'Budget berhasil dihapus');
  } catch (error) {
    logger.error('Delete budget error:', error);
    return sendError(res, error.message);
  }
};

module.exports = { getAll, create, update, remove };
