import { Card, CardHeader } from '../common/Card';
import { ProgressBar } from '../common/ProgressBar';
import { formatCurrency } from '../../utils/formatCurrency';
import { FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';

export const BudgetWarning = ({ warnings = [] }) => {
  return (
    <Card className="h-full bg-gradient-to-br from-amber-50 to-red-50 dark:from-surface-900 dark:to-surface-900 border-amber-200 dark:border-red-900/30">
      <CardHeader 
        title={
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <FaExclamationTriangle />
            <span>Peringatan Budget</span>
          </div>
        }
        className="mb-4"
      />
      
      <div className="space-y-4">
        {warnings.length > 0 ? (
          warnings.map((b, idx) => (
            <div key={b.id || idx} className="bg-white/60 dark:bg-surface-800/60 p-3 rounded-xl border border-amber-100 dark:border-amber-900/20">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-semibold text-surface-700 dark:text-surface-300">{b.kategori}</span>
                <span className={b.percentage >= 100 ? 'text-red-600 font-bold' : 'text-amber-600 font-bold'}>
                  {b.percentage}%
                </span>
              </div>
              <ProgressBar percentage={b.percentage} className="h-2 mb-2.5" />
              <div className="flex justify-between text-xs font-medium text-surface-500">
                <span>Terpakai: {formatCurrency(b.used)}</span>
                <span>Sisa: {formatCurrency(b.remaining)}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center text-primary-600 dark:text-primary-400 py-6 text-center">
            <FaCheckCircle className="w-12 h-12 mb-3 opacity-50" />
            <p className="font-medium">Semua budget aman!</p>
            <p className="text-xs mt-1 opacity-75">Pengeluaran Anda masih terkendali.</p>
          </div>
        )}
      </div>
    </Card>
  );
};
