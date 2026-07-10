import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export const Card = forwardRef(({ 
  children, 
  className, 
  hover = false,
  padding = 'p-6',
  noAnimation = false,
  ...props 
}, ref) => {
  const baseClasses = cn(
    'card',
    hover && 'card-hover',
    padding,
    className
  );

  if (noAnimation) {
    return (
      <div ref={ref} className={baseClasses} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={baseClasses}
      {...props}
    >
      {children}
    </motion.div>
  );
});

Card.displayName = 'Card';

export const CardHeader = ({ children, title, subtitle, action, className }) => (
  <div className={cn('flex items-center justify-between mb-6', className)}>
    <div>
      {title && <h3 className="text-lg font-semibold text-surface-900 dark:text-white">{title}</h3>}
      {subtitle && <p className="text-sm text-surface-500 mt-1">{subtitle}</p>}
      {children}
    </div>
    {action && <div className="flex-shrink-0 ml-4">{action}</div>}
  </div>
);

CardHeader.displayName = 'CardHeader';
