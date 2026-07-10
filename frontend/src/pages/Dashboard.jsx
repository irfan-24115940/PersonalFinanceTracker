import { useEffect } from 'react';
import { useDashboard } from '../hooks/useDashboard';
import { StatCard } from '../components/dashboard/StatCard';
import { RecentTransactions } from '../components/dashboard/RecentTransactions';
import { BudgetWarning } from '../components/dashboard/BudgetWarning';
import { MonthlySummary } from '../components/dashboard/MonthlySummary';
import { TopExpenses } from '../components/dashboard/TopExpenses';
import { FullPageLoader } from '../components/common/LoadingSpinner';
import { 
  FaWallet, FaArrowUp, FaArrowDown, FaExchangeAlt, 
  FaPiggyBank, FaBullseye, FaHandshake 
} from 'react-icons/fa';

export const Dashboard = () => {
  const { dashboardData, loading, fetchDashboardData } = useDashboard();

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading || !dashboardData) {
    return <FullPageLoader />;
  }

  const {
    balance,
    monthlyIncome,
    monthlyExpense,
    totalTransactions,
    todayIncome,
    todayExpense,
    expenseChange,
    budgets,
    budgetWarnings,
    savingsProgress,
    totalHutang,
    totalPiutang,
    recentTransactions,
    topExpenses,
    insight
  } = dashboardData;

  // Determine trend for expense
  let expenseTrend = 'neutral';
  if (parseFloat(expenseChange) > 0) expenseTrend = 'up';
  else if (parseFloat(expenseChange) < 0) expenseTrend = 'down';

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-surface-500 dark:text-surface-400 mt-1">Ringkasan keuangan Anda bulan ini</p>
        </div>
      </div>

      <MonthlySummary insight={insight} />

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard 
          title="Total Saldo" 
          amount={balance} 
          icon={FaWallet} 
          type="balance" 
          delay={0.1} 
        />
        <StatCard 
          title="Pemasukan Bulan Ini" 
          amount={monthlyIncome} 
          icon={FaArrowUp} 
          type="income" 
          delay={0.2} 
        />
        <StatCard 
          title="Pengeluaran Bulan Ini" 
          amount={monthlyExpense} 
          icon={FaArrowDown} 
          type="expense" 
          trend={expenseTrend}
          trendValue={`${Math.abs(parseFloat(expenseChange))}%`}
          delay={0.3} 
        />
        <StatCard 
          title="Jumlah Transaksi" 
          amount={totalTransactions} 
          icon={FaExchangeAlt} 
          delay={0.4} 
        />
      </div>

      {/* Secondary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Target Tabungan" 
          amount={savingsProgress} 
          icon={FaBullseye} 
          type="savings"
          trend="neutral"
          trendValue={`${savingsProgress}%`}
          delay={0.5} 
        />
        <StatCard 
          title="Total Hutang" 
          amount={totalHutang} 
          icon={FaHandshake} 
          type="debt" 
          delay={0.6} 
        />
        <StatCard 
          title="Total Piutang" 
          amount={totalPiutang} 
          icon={FaPiggyBank} 
          type="income" 
          delay={0.7} 
        />
      </div>

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <RecentTransactions transactions={recentTransactions} />
        </div>
        <div className="flex flex-col gap-6">
          <BudgetWarning warnings={budgetWarnings} />
          <TopExpenses expenses={topExpenses} />
        </div>
      </div>
    </div>
  );
};
