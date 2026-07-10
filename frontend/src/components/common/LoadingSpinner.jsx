import { cn } from '../../utils/cn';

export const LoadingSpinner = ({ size = 'md', className }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-[3px]',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div className={cn('flex justify-center items-center', className)}>
      <div className={cn(
        sizes[size],
        'rounded-full border-surface-200 dark:border-surface-700',
        'border-t-primary-500 animate-spin'
      )} />
    </div>
  );
};

export const FullPageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-surface-50 dark:bg-surface-950">
    <div className="flex flex-col items-center">
      <LoadingSpinner size="lg" className="mb-4" />
      <p className="text-surface-500 font-medium">Memuat data...</p>
    </div>
  </div>
);
