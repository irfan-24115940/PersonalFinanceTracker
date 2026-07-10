import { formatCurrency } from '../../utils/formatCurrency';
import { Card } from '../common/Card';
import { cn } from '../../utils/cn';

export const StatCard = ({ 
  title, 
  amount, 
  icon: Icon, 
  trend, 
  trendValue, 
  type = 'default',
  delay = 0 
}) => {
  const types = {
    default: 'border-l-4 border-l-surface-400',
    income: 'border-l-4 border-l-primary-500',
    expense: 'border-l-4 border-l-red-500',
    balance: 'border-l-4 border-l-indigo-500',
    budget: 'border-l-4 border-l-amber-500',
    savings: 'border-l-4 border-l-blue-500',
    debt: 'border-l-4 border-l-purple-500',
  };

  const trendColors = {
    up: 'text-primary-600 bg-primary-50 dark:text-primary-400 dark:bg-primary-500/10',
    down: 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-500/10',
    neutral: 'text-surface-600 bg-surface-50 dark:text-surface-400 dark:bg-surface-500/10'
  };

  return (
    <Card
      hover
      className={cn("p-5 relative overflow-hidden group", types[type])}
      transition={{ duration: 0.3, delay }}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-semibold text-surface-500 dark:text-surface-400 tracking-wide">
            {title}
          </p>
          <h3 className="text-2xl font-bold text-surface-900 dark:text-white mt-1 group-hover:scale-105 origin-left transition-transform">
            {formatCurrency(amount)}
          </h3>
        </div>
        <div className={cn("p-3 rounded-xl shadow-sm",
          type === 'income' ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/40 dark:text-primary-400' :
          type === 'expense' ? 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400' :
          type === 'balance' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400' :
          'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-400'
        )}>
          {Icon && <Icon className="w-6 h-6" />}
        </div>
      </div>
      
      {trendValue !== undefined && (
        <div className="flex items-center mt-4">
          <span className={cn("inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium", trendColors[trend])}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '−'} {trendValue}
          </span>
          <span className="text-xs text-surface-400 ml-2 font-medium">vs bulan lalu</span>
        </div>
      )}
    </Card>
  );
};
