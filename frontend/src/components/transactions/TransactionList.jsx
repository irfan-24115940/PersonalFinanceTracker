import { Badge } from '../common/Badge';
import { EmptyState } from '../common/EmptyState';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDateShort } from '../../utils/formatDate';
import { FaEdit, FaTrash, FaArrowUp, FaArrowDown } from 'react-icons/fa';

export const TransactionList = ({ transactions, onEdit, onDelete }) => {
  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-sm text-surface-600 dark:text-surface-300">
          <thead className="bg-surface-50 dark:bg-surface-800/50 text-surface-500 dark:text-surface-400 font-medium border-b border-surface-200 dark:border-surface-700">
            <tr>
              <th className="px-4 py-3 whitespace-nowrap">Tanggal</th>
              <th className="px-4 py-3">Nama Transaksi</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Jenis</th>
              <th className="px-4 py-3 text-right">Nominal</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100 dark:divide-surface-800/60">
            {transactions.length > 0 ? (
              transactions.map((t) => (
                <tr key={t.id} className="transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                  <td className="px-4 py-3 whitespace-nowrap">{formatDateShort(t.tanggal)}</td>
                  <td className="px-4 py-3 font-medium text-surface-900 dark:text-white">{t.nama}</td>
                  <td className="px-4 py-3">
                    <Badge variant="gray">{t.kategori}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge 
                      variant={t.jenis === 'Pemasukan' ? 'success' : 'danger'}
                      icon={t.jenis === 'Pemasukan' ? FaArrowUp : FaArrowDown}
                    >
                      {t.jenis}
                    </Badge>
                  </td>
                  <td className={`px-4 py-3 text-right font-bold ${t.jenis === 'Pemasukan' ? 'text-primary-600 dark:text-primary-400' : 'text-surface-900 dark:text-white'}`}>
                    {formatCurrency(t.nominal)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={t.status === 'Lunas' ? 'success' : 'warning'}>
                      {t.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => onEdit(t)}
                        className="p-2 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-lg transition-colors"
                      >
                        <FaEdit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => onDelete(t.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <FaTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="py-8">
                  <EmptyState />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile List View */}
      <div className="md:hidden space-y-4 px-2">
        {transactions.length > 0 ? (
          transactions.map((t) => (
            <div key={t.id} className="p-4 bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-surface-900 dark:text-white line-clamp-1">{t.nama}</h4>
                  <p className="text-xs text-surface-500 mt-1">{formatDateShort(t.tanggal)}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${t.jenis === 'Pemasukan' ? 'text-primary-600 dark:text-primary-400' : 'text-surface-900 dark:text-white'}`}>
                    {t.jenis === 'Pemasukan' ? '+' : '-'}{formatCurrency(t.nominal)}
                  </p>
                  <Badge variant={t.status === 'Lunas' ? 'success' : 'warning'} className="mt-1 text-[10px]">
                    {t.status}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-100 dark:border-surface-800">
                <Badge variant="gray">{t.kategori}</Badge>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onEdit(t)}
                    className="p-2 bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 rounded-lg"
                  >
                    <FaEdit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => onDelete(t.id)}
                    className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg"
                  >
                    <FaTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <EmptyState />
        )}
      </div>
    </>
  );
};
