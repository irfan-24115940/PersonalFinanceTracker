/**
 * Report Controller
 * Prepares data for CSV/Excel/PDF export
 */

const transactionService = require('../services/transactionService');
const budgetService = require('../services/budgetService');
const savingsService = require('../services/savingsService');
const debtService = require('../services/debtService');
const { sendSuccess, sendError } = require('../utils/response');
const logger = require('../utils/logger');

const getReportData = async (req, res) => {
  try {
    const now = new Date();
    const month = parseInt(req.query.month) || now.getMonth() + 1;
    const year = parseInt(req.query.year) || now.getFullYear();
    const { kategori, jenis, status } = req.query;
    
    let transactions = await transactionService.getAll({ month, year });
    
    if (kategori) transactions = transactions.filter(t => t.kategori === kategori);
    if (jenis) transactions = transactions.filter(t => t.jenis === jenis);
    if (status) transactions = transactions.filter(t => t.status === status);
    
    transactions.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
    
    const totalIncome = transactions.filter(t => t.jenis === 'Pemasukan').reduce((s, t) => s + parseFloat(t.nominal || 0), 0);
    const totalExpense = transactions.filter(t => t.jenis === 'Pengeluaran').reduce((s, t) => s + parseFloat(t.nominal || 0), 0);
    
    return sendSuccess(res, {
      transactions,
      summary: {
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense,
        totalTransactions: transactions.length,
        month,
        year,
      },
    }, 'Laporan berhasil diambil');
  } catch (error) {
    logger.error('Get report error:', error);
    return sendError(res, error.message);
  }
};

module.exports = { getReportData };
