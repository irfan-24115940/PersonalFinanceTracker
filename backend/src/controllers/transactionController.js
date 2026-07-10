/**
 * Transaction Controller
 */

const transactionService = require('../services/transactionService');
const { sendSuccess, sendCreated, sendError, sendBadRequest } = require('../utils/response');
const logger = require('../utils/logger');

const getAll = async (req, res) => {
  try {
    const { month, year, kategori, jenis, status, search, sort } = req.query;
    let transactions = await transactionService.getAll({ month, year });
    
    // Apply filters
    if (kategori) transactions = transactions.filter(t => t.kategori === kategori);
    if (jenis) transactions = transactions.filter(t => t.jenis === jenis);
    if (status) transactions = transactions.filter(t => t.status === status);
    if (search) {
      const q = search.toLowerCase();
      transactions = transactions.filter(t => 
        t.nama?.toLowerCase().includes(q) || t.catatan?.toLowerCase().includes(q)
      );
    }
    
    // Apply sorting
    if (sort === 'nominal_desc') transactions.sort((a, b) => parseFloat(b.nominal) - parseFloat(a.nominal));
    else if (sort === 'nominal_asc') transactions.sort((a, b) => parseFloat(a.nominal) - parseFloat(b.nominal));
    else if (sort === 'newest') transactions.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
    else if (sort === 'oldest') transactions.sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
    else transactions.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
    
    return sendSuccess(res, transactions, 'Data transaksi berhasil diambil');
  } catch (error) {
    logger.error('Get transactions error:', error);
    return sendError(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const result = await transactionService.create(req.body);
    return sendCreated(res, result, 'Transaksi berhasil ditambahkan');
  } catch (error) {
    logger.error('Create transaction error:', error);
    return sendError(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await transactionService.update(id, req.body);
    return sendSuccess(res, result, 'Transaksi berhasil diperbarui');
  } catch (error) {
    logger.error('Update transaction error:', error);
    return sendError(res, error.message);
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    await transactionService.remove(id);
    return sendSuccess(res, null, 'Transaksi berhasil dihapus');
  } catch (error) {
    logger.error('Delete transaction error:', error);
    return sendError(res, error.message);
  }
};

const getSummary = async (req, res) => {
  try {
    const summary = await transactionService.getSummary();
    return sendSuccess(res, summary, 'Summary berhasil diambil');
  } catch (error) {
    logger.error('Get summary error:', error);
    return sendError(res, error.message);
  }
};

const getWeeklyData = async (req, res) => {
  try {
    const data = await transactionService.getWeeklyData();
    return sendSuccess(res, data, 'Data mingguan berhasil diambil');
  } catch (error) {
    logger.error('Get weekly data error:', error);
    return sendError(res, error.message);
  }
};

const getMonthlyData = async (req, res) => {
  try {
    const data = await transactionService.getMonthlyData();
    return sendSuccess(res, data, 'Data bulanan berhasil diambil');
  } catch (error) {
    logger.error('Get monthly data error:', error);
    return sendError(res, error.message);
  }
};

module.exports = { getAll, create, update, remove, getSummary, getWeeklyData, getMonthlyData };
