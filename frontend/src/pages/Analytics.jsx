import { useState, useEffect } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line
} from 'recharts';
import { Card, CardHeader } from '../components/common/Card';
import { Select } from '../components/common/Select';
import { FullPageLoader } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';
import { analyticsService } from '../services/analyticsService';
import { formatCurrency } from '../utils/formatCurrency';
import { CURRENT_MONTH, CURRENT_YEAR, MONTHS, getYearOptions } from '../utils/formatDate';
import { CHART_COLORS } from '../utils/constants';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 p-3 rounded-xl shadow-lg">
        <p className="font-semibold text-surface-900 dark:text-white mb-1">{payload[0].name || payload[0].payload.name}</p>
        <p className="text-primary-600 dark:text-primary-400 font-bold">
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

export const Analytics = () => {
  const [month, setMonth] = useState(CURRENT_MONTH);
  const [year, setYear] = useState(CURRENT_YEAR);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await analyticsService.getAnalyticsData(month, year);
        if (res.success) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch analytics', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [month, year]);

  if (loading) {
    return <FullPageLoader />;
  }

  const { expenseByCategory, incomeVsExpense, dailyTransactions } = data || {};

  const hasExpenseData = expenseByCategory && expenseByCategory.length > 0;
  const hasDailyData = dailyTransactions && dailyTransactions.length > 0;

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Analytics</h1>
          <p className="text-surface-500 dark:text-surface-400 mt-1">Analisis pengeluaran dan pemasukan Anda</p>
        </div>
        <div className="flex items-center gap-3">
          <Select 
            options={MONTHS}
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="w-40"
          />
          <Select 
            options={getYearOptions().map(y => ({ value: y, label: y }))}
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-32"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart - Expense by Category */}
        <Card className="h-96 flex flex-col">
          <CardHeader title="Pengeluaran per Kategori" />
          <div className="flex-1 w-full min-h-0 relative">
            {hasExpenseData ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {expenseByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend layout="vertical" verticalAlign="middle" align="right" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState title="Tidak ada data pengeluaran" className="h-full border-none" />
            )}
            
            {hasExpenseData && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none pr-[120px]">
                <div className="text-center">
                  <p className="text-xs text-surface-500">Total Pengeluaran</p>
                  <p className="font-bold text-surface-900 dark:text-white">
                    {formatCurrency(expenseByCategory.reduce((a, b) => a + b.value, 0))}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Bar Chart - Income vs Expense */}
        <Card className="h-96 flex flex-col">
          <CardHeader title="Pemasukan vs Pengeluaran" />
          <div className="flex-1 w-full min-h-0">
            {incomeVsExpense && incomeVsExpense.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={incomeVsExpense} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis hide />
                  <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
                  <Bar dataKey="Pemasukan" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={60} />
                  <Bar dataKey="Pengeluaran" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={60} />
                  <Legend />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState title="Tidak ada data" className="h-full border-none" />
            )}
          </div>
        </Card>

        {/* Line Chart - Daily Trend */}
        <Card className="lg:col-span-2 h-96 flex flex-col">
          <CardHeader title="Tren Transaksi Harian" />
          <div className="flex-1 w-full min-h-0">
            {hasDailyData ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyTransactions} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    tickFormatter={(val) => val.split('-')[2]} // just show day
                  />
                  <YAxis hide />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="Pemasukan" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="Pengeluaran" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Legend />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState title="Tidak ada data transaksi harian" className="h-full border-none" />
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
