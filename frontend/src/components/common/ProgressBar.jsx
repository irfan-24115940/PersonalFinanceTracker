import { cn } from '../../utils/cn';

export const ProgressBar = ({ percentage, className, variant = 'auto' }) => {
  // Ensure percentage is between 0 and 100
  const safePercentage = Math.min(Math.max(percentage || 0, 0), 100);
  
  // Determine color based on variant or percentage
  let barColor = 'bg-primary-500';
  
  if (variant === 'auto') {
    if (safePercentage >= 100) {
      barColor = 'bg-red-500';
    } else if (safePercentage >= 80) {
      barColor = 'bg-amber-500';
    }
  } else if (variant === 'danger') {
    barColor = 'bg-red-500';
  } else if (variant === 'warning') {
    barColor = 'bg-amber-500';
  } else if (variant === 'success') {
    barColor = 'bg-primary-500';
  }

  return (
    <div className={cn("w-full bg-surface-200 dark:bg-surface-800 rounded-full h-2.5 overflow-hidden", className)}>
      <div 
        className={cn("h-full rounded-full transition-all duration-500", barColor)} 
        style={{ width: `${safePercentage}%` }}
      />
    </div>
  );
};
