/**
 * Dashboard Service
 * Aggregates data from multiple services for dashboard overview
 */

const transactionService = require('./transactionService');
const budgetService = require('./budgetService');
const savingsService = require('./savingsService');
const debtService = require('./debtService');

/**
 * Get complete dashboard data
 */
const getDashboardData = async () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  // Fetch all data in parallel
  const [
    transactionSummary,
    budgetsWithUsage,
    savingsWithProgress,
    debtSummary,
    weeklyData,
    monthlyData,
  ] = await Promise.all([
    transactionService.getSummary(),
    budgetService.getBudgetsWithUsage(month, year),
    savingsService.getWithProgress(),
    debtService.getSummary(),
    transactionService.getWeeklyData(),
    transactionService.getMonthlyData(),
  ]);

  // Budget warnings
  const budgetWarnings = budgetsWithUsage.filter(b => b.status === 'kritis' || b.status === 'habis');

  // Active savings
  const activeSavings = savingsWithProgress.filter(s => s.status !== 'Tercapai');
  const totalSavingsTarget = activeSavings.reduce((sum, s) => sum + parseFloat(s.target || 0), 0);
  const totalSavingsCurrent = activeSavings.reduce((sum, s) => sum + parseFloat(s.terkumpul || 0), 0);
  const savingsProgress = totalSavingsTarget > 0 
    ? (totalSavingsCurrent / totalSavingsTarget) * 100 
    : 0;

  // Monthly summary auto-insight
  const insight = generateMonthlyInsight(
    transactionSummary,
    budgetsWithUsage,
    savingsWithProgress,
    debtSummary
  );

  return {
    // Key metrics
    balance: transactionSummary.balance,
    monthlyIncome: transactionSummary.monthlyIncome,
    monthlyExpense: transactionSummary.monthlyExpense,
    totalTransactions: transactionSummary.totalTransactions,
    todayIncome: transactionSummary.todayIncome,
    todayExpense: transactionSummary.todayExpense,
    expenseChange: transactionSummary.expenseChange,
    
    // Budget
    budgets: budgetsWithUsage,
    budgetWarnings,
    
    // Savings
    savings: savingsWithProgress,
    savingsProgress: parseFloat(savingsProgress.toFixed(1)),
    totalSavingsTarget,
    totalSavingsCurrent,
    
    // Debts
    totalHutang: debtSummary.totalHutang,
    totalPiutang: debtSummary.totalPiutang,
    overdueDebts: debtSummary.overdueDebts,
    
    // Charts
    weeklyData,
    monthlyData,
    categoryBreakdown: transactionSummary.categoryBreakdown,
    
    // Widgets
    topExpenses: transactionSummary.topExpenses,
    recentTransactions: transactionSummary.recentTransactions,
    
    // Monthly insight
    insight,
    
    month,
    year,
  };
};

/**
 * Generate auto monthly insight text
 */
const generateMonthlyInsight = (transactions, budgets, savings, debts) => {
  const insights = [];
  
  const expenseChange = parseFloat(transactions.expenseChange);
  if (expenseChange < 0) {
    insights.push(`Pengeluaran bulan ini turun ${Math.abs(expenseChange)}% dibanding bulan sebelumnya.`);
  } else if (expenseChange > 0) {
    insights.push(`Pengeluaran bulan ini naik ${expenseChange}% dibanding bulan sebelumnya.`);
  } else {
    insights.push('Pengeluaran bulan ini sama dengan bulan sebelumnya.');
  }
  
  // Biggest expense category
  const categoryBreakdown = transactions.categoryBreakdown || {};
  const topCategory = Object.entries(categoryBreakdown)
    .sort((a, b) => b[1] - a[1])[0];
  if (topCategory) {
    insights.push(`Pengeluaran terbesar berasal dari kategori ${topCategory[0]}.`);
  }
  
  // Budget status
  const criticalBudgets = budgets.filter(b => b.status === 'kritis');
  if (criticalBudgets.length > 0) {
    insights.push(`Budget ${criticalBudgets.map(b => b.kategori).join(', ')} hampir habis.`);
  }
  
  // Savings progress
  const activeSavings = savings.filter(s => s.status !== 'Tercapai');
  if (activeSavings.length > 0) {
    const avgProgress = activeSavings.reduce((sum, s) => sum + s.percentage, 0) / activeSavings.length;
    insights.push(`Target tabungan rata-rata sudah mencapai ${avgProgress.toFixed(0)}%.`);
  }
  
  // Active debts
  const activeDebts = debts.overdueDebts || [];
  if (activeDebts.length > 0) {
    insights.push(`${activeDebts.length} hutang/piutang telah melewati jatuh tempo.`);
  }
  
  return insights.join(' ');
};

module.exports = { getDashboardData };
