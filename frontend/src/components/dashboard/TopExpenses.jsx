import { Card, CardHeader } from '../common/Card';
import { formatCurrency } from '../../utils/formatCurrency';

export const TopExpenses = ({ expenses = [] }) => {
  return (
    <Card className="h-full">
      <CardHeader title="Top Pengeluaran" className="mb-4" />
      
      <div className="space-y-4">
        {expenses.length > 0 ? (
          expenses.map((expense, idx) => (
            <div key={expense.id || idx} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-surface-100 dark:bg-surface-800 flex items-center justify-center font-bold text-surface-500 text-xs shrink-0">
                #{idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-surface-900 dark:text-white text-sm truncate">{expense.nama}</p>
                <p className="text-xs text-surface-500">{expense.kategori}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-red-600 dark:text-red-400 text-sm">
                  {formatCurrency(expense.nominal)}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-surface-400 text-sm py-4">
            Belum ada pengeluaran
          </div>
        )}
      </div>
    </Card>
  );
};
