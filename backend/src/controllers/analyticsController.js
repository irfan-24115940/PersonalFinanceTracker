/**
 * Analytics Controller
 */

const transactionService = require('../services/transactionService');
const { sendSuccess, sendError } = require('../utils/response');
const logger = require('../utils/logger');

const getAnalytics = async (req, res) => {
  try {
    const now = new Date();
    const month = parseInt(req.query.month) || now.getMonth() + 1;
    const year = parseInt(req.query.year) || now.getFullYear();
    
    const [weeklyData, monthlyData, transactions] = await Promise.all([
      transactionService.getWeeklyData(),
      transactionService.getMonthlyData(),
      transactionService.getAll({ month, year }),
    ]);
    
    // Category breakdown for pie chart
    const categoryBreakdown = {};
    transactions
      .filter(t => t.jenis === 'Pengeluaran')
      .forEach(t => {
        if (!categoryBreakdown[t.kategori]) {
          categoryBreakdown[t.kategori] = 0;
        }
        categoryBreakdown[t.kategori] += parseFloat(t.nominal || 0);
      });
    
    const categoryData = Object.entries(categoryBreakdown)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
    
    // Daily data for current month
    const dailyData = {};
    transactions.forEach(t => {
      if (!dailyData[t.tanggal]) {
        dailyData[t.tanggal] = { income: 0, expense: 0 };
      }
      if (t.jenis === 'Pemasukan') {
        dailyData[t.tanggal].income += parseFloat(t.nominal || 0);
      } else {
        dailyData[t.tanggal].expense += parseFloat(t.nominal || 0);
      }
    });
    
    const dailyArray = Object.entries(dailyData)
      .map(([date, values]) => ({ date, ...values }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // Month-over-month comparison
    const prevMonth = month === 1 ? 12 : month - 1;
    const prevYear = month === 1 ? year - 1 : year;
    const prevTransactions = await transactionService.getAll({ month: prevMonth, year: prevYear });
    
    const currentExpense = transactions.filter(t => t.jenis === 'Pengeluaran').reduce((s, t) => s + parseFloat(t.nominal || 0), 0);
    const prevExpense = prevTransactions.filter(t => t.jenis === 'Pengeluaran').reduce((s, t) => s + parseFloat(t.nominal || 0), 0);
    const currentIncome = transactions.filter(t => t.jenis === 'Pemasukan').reduce((s, t) => s + parseFloat(t.nominal || 0), 0);
    const prevIncome = prevTransactions.filter(t => t.jenis === 'Pemasukan').reduce((s, t) => s + parseFloat(t.nominal || 0), 0);
    
    const expenseChange = prevExpense > 0 ? ((currentExpense - prevExpense) / prevExpense * 100).toFixed(1) : 0;
    const incomeChange = prevIncome > 0 ? ((currentIncome - prevIncome) / prevIncome * 100).toFixed(1) : 0;
    
    return sendSuccess(res, {
      weeklyData,
      monthlyData,
      categoryData,
      dailyData: dailyArray,
      comparison: {
        currentExpense,
        prevExpense,
        expenseChange: parseFloat(expenseChange),
        currentIncome,
        prevIncome,
        incomeChange: parseFloat(incomeChange),
      },
    }, 'Analytics data berhasil diambil');
  } catch (error) {
    logger.error('Get analytics error:', error);
    return sendError(res, error.message);
  }
};

module.exports = { getAnalytics };
