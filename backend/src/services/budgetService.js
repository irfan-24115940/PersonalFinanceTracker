/**
 * Budget Service
 */

const gas = require('./googleSheetsService');
const { getCurrentTimestamp } = require('../utils/dateHelpers');
const { generateBudgetId } = require('../helpers/validators');
const transactionService = require('./transactionService');

const getAll = async (params = {}) => {
  const budgets = await gas.getBudgets(params);
  return Array.isArray(budgets) ? budgets : [];
};

/**
 * Get budgets with usage data for current month
 */
const getBudgetsWithUsage = async (month, year) => {
  const budgets = await getAll({ month, year });
  const transactions = await transactionService.getAll({ month, year });
  
  return budgets.map(budget => {
    const used = transactions
      .filter(t => t.kategori === budget.kategori && t.jenis === 'Pengeluaran')
      .reduce((sum, t) => sum + parseFloat(t.nominal || 0), 0);
    
    const remaining = parseFloat(budget.budget) - used;
    const percentage = parseFloat(budget.budget) > 0 
      ? Math.min((used / parseFloat(budget.budget)) * 100, 100)
      : 0;
    
    let status = 'aman';
    if (percentage >= 100) status = 'habis';
    else if (percentage >= 80) status = 'kritis';
    else if (percentage >= 60) status = 'waspada';
    
    return {
      ...budget,
      used,
      remaining: Math.max(remaining, 0),
      percentage: parseFloat(percentage.toFixed(1)),
      status,
    };
  });
};

const create = async (data) => {
  const budget = {
    id: generateBudgetId(),
    bulan: parseInt(data.bulan),
    tahun: parseInt(data.tahun),
    kategori: data.kategori,
    budget: parseFloat(data.budget),
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };
  const result = await gas.addBudget(budget);
  return { ...budget, ...result };
};

const update = async (id, data) => {
  return await gas.updateBudget({ id, ...data, updatedAt: getCurrentTimestamp() });
};

const remove = async (id) => {
  return await gas.deleteBudget(id);
};

module.exports = { getAll, getBudgetsWithUsage, create, update, remove };
