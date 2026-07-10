import { forwardRef } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { cn } from '../../utils/cn';

export const Select = forwardRef(({
  label,
  error,
  options = [],
  icon: Icon,
  className,
  wrapperClassName,
  id,
  placeholder = 'Pilih salah satu...',
  ...props
}, ref) => {
  const selectId = id || `select-${label?.replace(/\s+/g, '-').toLowerCase()}`;
  
  return (
    <div className={cn('flex flex-col w-full', wrapperClassName)}>
      {label && (
        <label htmlFor={selectId} className="label">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-surface-400">
            <Icon className="h-4 w-4" />
          </div>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(
            'input-field appearance-none pr-10',
            Icon && 'pl-10',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
            className
          )}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-surface-400">
          <FaChevronDown className="h-3 w-3" />
        </div>
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';
