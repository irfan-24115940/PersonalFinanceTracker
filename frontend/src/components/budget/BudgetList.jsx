import { formatCurrency } from '../../utils/formatCurrency';
import { ProgressBar } from '../common/ProgressBar';
import { EmptyState } from '../common/EmptyState';
import { BUDGET_WARNING_THRESHOLD, BUDGET_CRITICAL_THRESHOLD } from '../../utils/constants';
import { FaPiggyBank, FaEdit, FaTrash, FaExclamationTriangle } from 'react-icons/fa';

export const BudgetList = ({ budgets, onEdit, onDelete, onCreate }) => {
  if (budgets.length === 0) {
    return (
      <EmptyState 
        title="Tidak ada budget" 
        message="Anda belum mengatur budget untuk bulan ini."
        action={onCreate}
        actionText="Buat Budget"
      />
    );
  }

  return (
    <div className="space-y-4 mt-4">
      {budgets.map((b) => {
        const usedPercentage = Math.min((b.used / b.nominal) * 100, 100);
        const isWarning = usedPercentage >= BUDGET_WARNING_THRESHOLD * 100 && usedPercentage < BUDGET_CRITICAL_THRESHOLD * 100;
        const isCritical = usedPercentage >= BUDGET_CRITICAL_THRESHOLD * 100;
        
        return (
          <div key={b.id} className="p-5 bg-surface-50 dark:bg-surface-800/50 rounded-2xl border border-surface-200 dark:border-surface-700 transition-all hover:shadow-md">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                  <FaPiggyBank className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-surface-900 dark:text-white">{b.kategori}</h3>
                  <p className="text-sm text-surface-500">
                    {formatCurrency(b.used)} / {formatCurrency(b.nominal)}
                  </p>
                </div>
              </div>
              <div className="flex gap-1">
                <button 
                  onClick={() => onEdit(b)}
                  className="p-2 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-lg transition-colors"
                >
                  <FaEdit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => onDelete(b.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  <FaTrash className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="flex justify-between text-sm mb-2 font-medium">
              <span className="text-surface-600 dark:text-surface-400">
                Sisa: {formatCurrency(b.remaining)}
              </span>
              <span className={isCritical ? 'text-red-500' : isWarning ? 'text-amber-500' : 'text-primary-500'}>
                {usedPercentage.toFixed(1)}%
              </span>
            </div>
            <ProgressBar percentage={usedPercentage} variant="auto" />
            
            {isCritical && (
              <p className="text-xs text-red-500 mt-3 flex items-center gap-1 font-medium bg-red-50 dark:bg-red-500/10 p-2 rounded-lg inline-flex">
                <FaExclamationTriangle /> Budget telah habis atau terlampaui!
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};
