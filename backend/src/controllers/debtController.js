/**
 * Debt Controller
 */

const debtService = require('../services/debtService');
const { sendSuccess, sendCreated, sendError } = require('../utils/response');
const logger = require('../utils/logger');

const getAll = async (req, res) => {
  try {
    const { jenis, status } = req.query;
    let debts = await debtService.getWithStatus();
    if (jenis) debts = debts.filter(d => d.jenis === jenis);
    if (status) debts = debts.filter(d => d.status === status);
    return sendSuccess(res, debts, 'Data hutang piutang berhasil diambil');
  } catch (error) {
    logger.error('Get debts error:', error);
    return sendError(res, error.message);
  }
};

const getSummary = async (req, res) => {
  try {
    const summary = await debtService.getSummary();
    return sendSuccess(res, summary, 'Summary hutang piutang berhasil diambil');
  } catch (error) {
    logger.error('Get debt summary error:', error);
    return sendError(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const result = await debtService.create(req.body);
    return sendCreated(res, result, 'Data berhasil ditambahkan');
  } catch (error) {
    logger.error('Create debt error:', error);
    return sendError(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const result = await debtService.update(req.params.id, req.body);
    return sendSuccess(res, result, 'Data berhasil diperbarui');
  } catch (error) {
    logger.error('Update debt error:', error);
    return sendError(res, error.message);
  }
};

const remove = async (req, res) => {
  try {
    await debtService.remove(req.params.id);
    return sendSuccess(res, null, 'Data berhasil dihapus');
  } catch (error) {
    logger.error('Delete debt error:', error);
    return sendError(res, error.message);
  }
};

module.exports = { getAll, getSummary, create, update, remove };
