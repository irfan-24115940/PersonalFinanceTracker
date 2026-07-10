/**
 * Savings Controller
 */

const savingsService = require('../services/savingsService');
const { sendSuccess, sendCreated, sendError } = require('../utils/response');
const logger = require('../utils/logger');

const getAll = async (req, res) => {
  try {
    const savings = await savingsService.getWithProgress();
    return sendSuccess(res, savings, 'Target tabungan berhasil diambil');
  } catch (error) {
    logger.error('Get savings error:', error);
    return sendError(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const result = await savingsService.create(req.body);
    return sendCreated(res, result, 'Target tabungan berhasil ditambahkan');
  } catch (error) {
    logger.error('Create savings error:', error);
    return sendError(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const result = await savingsService.update(req.params.id, req.body);
    return sendSuccess(res, result, 'Target tabungan berhasil diperbarui');
  } catch (error) {
    logger.error('Update savings error:', error);
    return sendError(res, error.message);
  }
};

const remove = async (req, res) => {
  try {
    await savingsService.remove(req.params.id);
    return sendSuccess(res, null, 'Target tabungan berhasil dihapus');
  } catch (error) {
    logger.error('Delete savings error:', error);
    return sendError(res, error.message);
  }
};

module.exports = { getAll, create, update, remove };
