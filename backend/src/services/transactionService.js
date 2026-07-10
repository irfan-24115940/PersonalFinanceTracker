/**
 * Transaction Service
 * Business logic for transactions
 */

const gas = require('./googleSheetsService');
const { getCurrentTimestamp } = require('../utils/dateHelpers');
const { generateTransactionId } = require('../helpers/validators');

/**
 * Get all transactions with optional filters
 */
const getAll = async (filters = {}) => {
  const transactions = await gas.getTransactions(filters);
  return Array.isArray(transactions) ? transactions : [];
};

/**
 * Get transactions for current month
 */
const getCurrentMonth = async () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  return await getAll({ month, year });
};

/**
 * Create a new transaction
 */
const create = async (data) => {
  const transaction = {
    id: generateTransactionId(),
    tanggal: data.tanggal,
    nama: data.nama,
    kategori: data.kategori,
    jenis: data.jenis,
    nominal: parseFloat(data.nominal),
    status: data.status || 'Lunas',
    catatan: data.catatan || '',
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  
  const result = await gas.addTransaction(transaction);
  return { ...transaction, ...result };
};

/**
 * Update an existing transaction
 */
const update = async (id, data) => {
  const updatedData = {
    id,
    ...data,
    nominal: parseFloat(data.nominal),
    updatedAt: getCurrentTimestamp(),
  };
  
  const result = await gas.updateTransaction(updatedData);
  return result;
};

/**
 * Delete a transaction by ID
 */
const remove = async (id) => {
  return await gas.deleteTransaction(id);
};

/**
 * Get dashboard summary data
 */
const getSummary = async () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const today = now.toISOString().split('T')[0];
  
  const allTransactions = await getAll({ month, year });
  
  const income = allTransactions
    .filter(t => t.jenis === 'Pemasukan')
    .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
  
  const expense = allTransactions
    .filter(t => t.jenis === 'Pengeluaran')
    .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
  
  const todayTransactions = allTransactions.filter(t => t.tanggal === today);
  const todayIncome = todayTransactions
    .filter(t => t.jenis === 'Pemasukan')
    .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
  const todayExpense = todayTransactions
    .filter(t => t.jenis === 'Pengeluaran')
    .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
  
  // Get previous month data for comparison
  const prevMonth = month === 1 ? 12 : month - 1;
  const prevYear = month === 1 ? year - 1 : year;
  const prevTransactions = await getAll({ month: prevMonth, year: prevYear });
  const prevExpense = prevTransactions
    .filter(t => t.jenis === 'Pengeluaran')
    .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
  
  const expenseChange = prevExpense > 0 
    ? ((expense - prevExpense) / prevExpense) * 100 
    : 0;
  
  // Top 5 expenses
  const topExpenses = allTransactions
    .filter(t => t.jenis === 'Pengeluaran')
    .sort((a, b) => parseFloat(b.nominal) - parseFloat(a.nominal))
    .slice(0, 5);
  
  // Recent transactions
  const recentTransactions = allTransactions
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 10);
  
  // Category breakdown
  const categoryBreakdown = {};
  allTransactions
    .filter(t => t.jenis === 'Pengeluaran')
    .forEach(t => {
      if (!categoryBreakdown[t.kategori]) {
        categoryBreakdown[t.kategori] = 0;
      }
      categoryBreakdown[t.kategori] += parseFloat(t.nominal || 0);
    });
  
  return {
    monthlyIncome: income,
    monthlyExpense: expense,
    balance: income - expense,
    totalTransactions: allTransactions.length,
    todayIncome,
    todayExpense,
    expenseChange: expenseChange.toFixed(1),
    topExpenses,
    recentTransactions,
    categoryBreakdown,
  };
};

/**
 * Get weekly expense data for charts (last 7 days)
 */
const getWeeklyData = async () => {
  const allTransactions = await gas.getTransactions();
  const result = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const dayName = date.toLocaleDateString('id-ID', { weekday: 'short' });
    
    const dayTransactions = (Array.isArray(allTransactions) ? allTransactions : [])
      .filter(t => t.tanggal === dateStr);
    
    const expense = dayTransactions
      .filter(t => t.jenis === 'Pengeluaran')
      .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
    
    const income = dayTransactions
      .filter(t => t.jenis === 'Pemasukan')
      .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
    
    result.push({ date: dateStr, day: dayName, expense, income });
  }
  
  return result;
};

/**
 * Get monthly data for the past 12 months
 */
const getMonthlyData = async () => {
  const allTransactions = await gas.getTransactions();
  const result = [];
  const now = new Date();
  
  for (let i = 11; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const monthName = date.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
    
    const monthTransactions = (Array.isArray(allTransactions) ? allTransactions : [])
      .filter(t => {
        const tDate = new Date(t.tanggal);
        return tDate.getMonth() + 1 === month && tDate.getFullYear() === year;
      });
    
    const expense = monthTransactions
      .filter(t => t.jenis === 'Pengeluaran')
      .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
    
    const income = monthTransactions
      .filter(t => t.jenis === 'Pemasukan')
      .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
    
    result.push({ month: monthName, month_num: month, year, expense, income });
  }
  
  return result;
};

module.exports = {
  getAll,
  getCurrentMonth,
  create,
  update,
  remove,
  getSummary,
  getWeeklyData,
  getMonthlyData,
};
