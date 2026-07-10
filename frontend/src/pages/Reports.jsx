import { useState, useEffect } from 'react';
import { Card, CardHeader } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Select } from '../components/common/Select';
import { EmptyState } from '../components/common/EmptyState';
import { FullPageLoader } from '../components/common/LoadingSpinner';
import { reportService } from '../services/reportService';
import { exportToCSV, printReport } from '../utils/exportUtils';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDateShort, CURRENT_MONTH, CURRENT_YEAR, MONTHS, getYearOptions } from '../utils/formatDate';
import { FaFileDownload, FaPrint, FaFileAlt } from 'react-icons/fa';

export const Reports = () => {
  const [month, setMonth] = useState(CURRENT_MONTH);
  const [year, setYear] = useState(CURRENT_YEAR);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true);
      try {
        const res = await reportService.getReportData({ month, year });
        if (res.success) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch report', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [month, year]);

  const handleExportCSV = () => {
    if (data?.transactions) {
      exportToCSV(data.transactions, `laporan_keuangan_${month}_${year}`);
    }
  };

  const handlePrint = () => {
    if (data?.transactions) {
      printReport(data.transactions, { 
        month, 
        year, 
        totalIncome: data.summary.totalIncome, 
        totalExpense: data.summary.totalExpense,
        balance: data.summary.totalIncome - data.summary.totalExpense
      });
    }
  };

  if (loading) {
    return <FullPageLoader />;
  }

  const { summary, transactions } = data || {};
  const hasData = transactions && transactions.length > 0;

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Laporan Keuangan</h1>
          <p className="text-surface-500 dark:text-surface-400 mt-1">Unduh atau cetak laporan keuangan Anda</p>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary-50 dark:bg-primary-900/20 border-primary-100 dark:border-primary-800/50 shadow-sm">
          <div className="text-center">
            <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-2">Total Pemasukan</p>
            <h3 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {formatCurrency(summary?.totalIncome || 0)}
            </h3>
          </div>
        </Card>
        <Card className="bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800/50 shadow-sm">
          <div className="text-center">
            <p className="text-sm font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider mb-2">Total Pengeluaran</p>
            <h3 className="text-3xl font-bold text-red-600 dark:text-red-400">
              {formatCurrency(summary?.totalExpense || 0)}
            </h3>
          </div>
        </Card>
        <Card className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800/50 shadow-sm">
          <div className="text-center">
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">Selisih (Net)</p>
            <h3 className={`text-3xl font-bold ${(summary?.totalIncome || 0) - (summary?.totalExpense || 0) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {formatCurrency((summary?.totalIncome || 0) - (summary?.totalExpense || 0))}
            </h3>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader 
          title="Detail Transaksi" 
          action={
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                icon={FaPrint} 
                onClick={handlePrint}
                disabled={!hasData}
              >
                Print PDF
              </Button>
              <Button 
                variant="primary" 
                size="sm" 
                icon={FaFileDownload} 
                onClick={handleExportCSV}
                disabled={!hasData}
              >
                Export CSV
              </Button>
            </div>
          }
          className="mb-4"
        />

        <div className="overflow-x-auto">
          {hasData ? (
            <table className="w-full text-left text-sm text-surface-600 dark:text-surface-300">
              <thead className="bg-surface-50 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 font-medium border-b border-surface-200 dark:border-surface-700">
                <tr>
                  <th className="px-4 py-3 whitespace-nowrap">Tanggal</th>
                  <th className="px-4 py-3">Nama</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Jenis</th>
                  <th className="px-4 py-3 text-right">Nominal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800/60">
                {transactions.map(t => (
                  <tr key={t.id} className="transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                    <td className="px-4 py-3 whitespace-nowrap">{formatDateShort(t.tanggal)}</td>
                    <td className="px-4 py-3 font-medium text-surface-900 dark:text-white">{t.nama}</td>
                    <td className="px-4 py-3">{t.kategori}</td>
                    <td className={`px-4 py-3 font-medium ${t.jenis === 'Pemasukan' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                      {t.jenis}
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-surface-900 dark:text-white">
                      {formatCurrency(t.nominal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-12">
              <EmptyState 
                title="Tidak ada data laporan" 
                message="Belum ada transaksi di bulan ini untuk dibuatkan laporan."
                icon={FaFileAlt}
              />
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
