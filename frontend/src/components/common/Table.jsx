import { cn } from '../../utils/cn';
import { LoadingSpinner } from './LoadingSpinner';
import { EmptyState } from './EmptyState';

export function Table({ 
  columns, 
  data = [], 
  isLoading = false,
  emptyMessage = "Belum ada data",
  className,
  onRowClick
}) {
  return (
    <div className={cn("w-full overflow-x-auto rounded-xl border border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-900", className)}>
      <table className="w-full text-left text-sm text-surface-600 dark:text-surface-300">
        <thead className="bg-surface-50 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 font-medium border-b border-surface-200 dark:border-surface-700">
          <tr>
            {columns.map((col, idx) => (
              <th 
                key={col.key || idx} 
                className={cn("px-4 py-3 whitespace-nowrap", col.className)}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-100 dark:divide-surface-800/60">
          {isLoading ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center">
                <LoadingSpinner className="mx-auto" />
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center">
                <EmptyState title="Tidak ada data" message={emptyMessage} />
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr 
                key={row.id || rowIndex}
                onClick={() => onRowClick?.(row)}
                className={cn(
                  "transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50",
                  onRowClick && "cursor-pointer"
                )}
              >
                {columns.map((col, colIndex) => (
                  <td 
                    key={col.key || colIndex} 
                    className={cn("px-4 py-3", col.cellClassName)}
                  >
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
