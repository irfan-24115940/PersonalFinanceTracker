import { motion } from 'framer-motion';
import { Button } from './Button';
import { FaInbox } from 'react-icons/fa';
import { cn } from '../../utils/cn';

export const EmptyState = ({ 
  title = 'Tidak ada data', 
  message = 'Belum ada data yang dapat ditampilkan.', 
  icon: Icon = FaInbox,
  action,
  actionText = 'Tambah Data',
  className
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "flex flex-col items-center justify-center p-8 text-center",
        "bg-surface-50 dark:bg-surface-800/30 rounded-2xl",
        "border border-dashed border-surface-300 dark:border-surface-700",
        className
      )}
    >
      <div className="w-16 h-16 mb-4 rounded-full bg-white dark:bg-surface-800 shadow-sm flex items-center justify-center text-surface-400 dark:text-surface-500">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-1">{title}</h3>
      <p className="text-sm text-surface-500 dark:text-surface-400 max-w-sm mb-6">{message}</p>
      
      {action && (
        <Button onClick={action} variant="primary">
          {actionText}
        </Button>
      )}
    </motion.div>
  );
};
