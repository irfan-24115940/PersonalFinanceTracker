import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { cn } from '../../utils/cn';

export const Drawer = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  position = 'right',
  className
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const variants = {
    right: {
      initial: { x: '100%' },
      animate: { x: 0 },
      exit: { x: '100%' }
    },
    left: {
      initial: { x: '-100%' },
      animate: { x: 0 },
      exit: { x: '-100%' }
    },
    bottom: {
      initial: { y: '100%' },
      animate: { y: 0 },
      exit: { y: '100%' }
    }
  };

  const positioningClasses = {
    right: 'inset-y-0 right-0 w-full max-w-md border-l',
    left: 'inset-y-0 left-0 w-full max-w-md border-r',
    bottom: 'inset-x-0 bottom-0 h-[80vh] border-t rounded-t-2xl'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-surface-900/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            variants={variants[position]}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              "fixed z-50 bg-white dark:bg-surface-900 border-surface-200 dark:border-surface-800 shadow-2xl flex flex-col",
              positioningClasses[position],
              className
            )}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-100 dark:border-surface-800 bg-white/80 dark:bg-surface-900/80 backdrop-blur-md">
              <h3 className="text-lg font-semibold text-surface-900 dark:text-white">{title}</h3>
              <button
                onClick={onClose}
                className="p-2 text-surface-400 hover:text-surface-600 dark:hover:text-surface-300 rounded-full hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              >
                <FaTimes />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 bg-surface-50/50 dark:bg-surface-900">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
